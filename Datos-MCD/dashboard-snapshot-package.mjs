import {MineCADCore} from './minecad-core.js';
import {validateSnapshot} from './dashboard-snapshot-runtime.mjs';
import {createDashboardEngine} from './dashboard-snapshot-engine.mjs';
import {dashboardQueries,dashboardPeriod} from './dashboard-data.mjs';

export function prepareDashboardData(input,now=new Date()){
 const snapshot=validateSnapshot(structuredClone(input));
 const topo=snapshot.tables.MEDICION_TOPOGRAFICA_SEMANAL,active=topo.values[0].indexOf('ACTIVO');
 if(active<0)throw Error('Falta ACTIVO en topografía.');
 const isActive=v=>['si','true','1','x','vigente'].includes(String(v||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''));
 topo.values=[topo.values[0],...topo.values.slice(1).filter(r=>isActive(r[active]))];
 for(const row of snapshot.tables.REPORTES_DIARIOS?.values||[])if(row[0]||row[1]||row.length>4)throw Error('Los reportes contienen campos ajenos al dashboard.');
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:snapshot.timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(p=>[p.type,p.value]));
 const today=`${parts.year}-${parts.month}-${parts.day}`;
 const engine=createDashboardEngine(snapshot),queries=dashboardQueries(dashboardPeriod(today.slice(0,7)+'-01',today,today));
 for(const q of queries){const result=engine.query(q.action,q.params);if(!result.ok)throw Error(q.action+': '+result.mensaje)}
 return snapshot;
}
export function validateDashboardManifest(manifest){
 const ext=manifest?.schemaVersion===1?'json':manifest?.schemaVersion===2?'mcd':null;
 if(!ext||!/^[a-f0-9]{64}$/.test(manifest.sha256)||manifest.file!==`snapshot-${manifest.sha256}.${ext}`||!Number.isFinite(Date.parse(manifest.generatedAt))||!Number.isSafeInteger(manifest.bytes)||manifest.bytes<1||manifest.bytes>64*1024*1024)throw Error('La versión publicada del dashboard es inválida.');
 return manifest;
}
export async function readDashboardBytes(manifest,bytes,{unlock,crypto=globalThis.crypto}={}){
 validateDashboardManifest(manifest);
 bytes=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);
 if(bytes.byteLength!==manifest.bytes)throw Error('Tamaño de publicación inconsistente.');
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 if(digest!==manifest.sha256)throw Error('El archivo recibido no coincide con la versión publicada.');
 if(manifest.schemaVersion===2){
  if(!unlock)throw Error('Falta el desbloqueo MCD.');
  const result=await unlock(bytes);
  if(result.kind!==MineCADCore.KIND.json)throw Error('Se esperaba un MCD de datos del dashboard, no de geometría.');
  bytes=result.data;
 }
 const snapshot=validateSnapshot(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));
 if(snapshot.generatedAt!==manifest.generatedAt)throw Error('Fecha de versión inconsistente.');
 return snapshot;
}
export async function packageDashboard(input,credential,{crypto=globalThis.crypto}={}){
 const snapshot=prepareDashboardData(input);
 const packed=await MineCADCore.pack(new TextEncoder().encode(JSON.stringify(snapshot)),{password:credential});
 if(packed.kind!==MineCADCore.KIND.json)throw Error('El paquete debe contener datos JSON.');
 const bytes=packed.data,sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 const manifest={schemaVersion:2,generatedAt:snapshot.generatedAt,dataThrough:snapshot.dataThrough,sha256,file:`snapshot-${sha256}.mcd`,bytes:bytes.byteLength};
 // Authenticate and compare before offering any file for publication.
 const verified=await readDashboardBytes(manifest,bytes,{unlock:buffer=>MineCADCore.unpack(buffer,credential),crypto});
 if(JSON.stringify(verified)!==JSON.stringify(snapshot))throw Error('No se pudo verificar la copia protegida.');
 return {manifest,bytes};
}
