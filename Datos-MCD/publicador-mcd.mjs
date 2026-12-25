import {unlockMcd,sealMcdJson,bindMcdCredentials} from './minecad-auth.js';
import {prepareDashboardData,readDashboardBytes} from './dashboard-snapshot-package.mjs';
const status=document.getElementById('publisher-status'),button=document.getElementById('publisher-generate'),downloads=document.getElementById('publisher-downloads');
bindMcdCredentials(document.getElementById('btn-mcd-credentials'));
const origin=location.origin,production=new URL('/reporte-operativo-mina/',origin),reference=new URL('/Underground/Unificacion/geometria.mcd',origin);
let links=[];
function download(name,bytes){const url=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}));links.push(url);const a=document.createElement('a');a.className='download';a.href=url;a.download=name;a.textContent=name;downloads.append(a);}
button.addEventListener('click',async()=>{
 button.disabled=true;downloads.hidden=true;downloads.replaceChildren();for(const url of links)URL.revokeObjectURL(url);links=[];
 try{
  status.textContent='Comprobando la credencial del visor…';
  const response=await fetch(reference,{cache:'no-store'});if(!response.ok)throw Error('No se pudo consultar el MCD validado de Unificación.');
  await unlockMcd(await response.arrayBuffer());
  status.textContent='Leyendo la fuente del dashboard…';
  const file=document.getElementById('publisher-file').files[0];let snapshot;
  if(file){if(file.size>64*1024*1024)throw Error('El JSON supera el límite de 64 MB.');snapshot=JSON.parse((await file.text()).replace(/^\uFEFF/,''));}
  else{
   const mr=await fetch(new URL('data/dashboard/latest.json',production),{cache:'no-store'});if(!mr.ok)throw Error('No se pudo leer la versión publicada.');const manifest=await mr.json();
   if(!/^snapshot-[a-f0-9]{64}\.(json|mcd)$/.test(manifest.file||''))throw Error('Publicación no válida.');
   const r=await fetch(new URL('data/dashboard/'+manifest.file,production),{cache:'no-store'});if(!r.ok)throw Error('No se pudo leer la fuente publicada.');
   snapshot=await readDashboardBytes(manifest,await r.arrayBuffer(),{unlock:unlockMcd});
  }
  snapshot=prepareDashboardData(snapshot);status.textContent='Generando y verificando los archivos MCD…';
  const packed=await sealMcdJson(snapshot),bytes=packed.data,sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
  const manifest={schemaVersion:2,generatedAt:snapshot.generatedAt,dataThrough:snapshot.dataThrough,sha256,file:`snapshot-${sha256}.mcd`,bytes:bytes.length};
  const verified=await readDashboardBytes(manifest,bytes,{unlock:unlockMcd});if(JSON.stringify(verified)!==JSON.stringify(snapshot))throw Error('No se verificó el contenido del dashboard.');
  const access=await sealMcdJson({format:'MineCAD.Access',version:1});await unlockMcd(access.data);
  download(manifest.file,bytes);download('latest.json',JSON.stringify(manifest));download('acceso.mcd',access.data);
  downloads.hidden=false;status.textContent='Archivos verificados.\nFecha de la fuente: '+snapshot.generatedAt+'\nDescarga los tres archivos. Se publicarán juntos después de verificar el acceso.';
 }catch(error){status.textContent=error.message;}finally{button.disabled=false;}
});
