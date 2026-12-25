import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const source=path.resolve(process.argv[2]||'source'),dest=path.resolve(process.argv[3]||'site');
if(source===dest||dest.startsWith(source+path.sep)||source.startsWith(dest+path.sep))throw Error('Origen y destino deben ser independientes.');
const sha=process.env.SOURCE_SHA||'local';
const password='MineCAD-DEMO-2026!';
const remoteZone='Prueba-MCD';
const remoteDirectory=path.join(path.dirname(fileURLToPath(import.meta.url)),remoteZone);
const remoteFiles=fs.existsSync(remoteDirectory)?fs.readdirSync(remoteDirectory,{withFileTypes:true}).filter(entry=>entry.isFile()&&/\.mcd$/i.test(entry.name)).map(entry=>entry.name):[];
if(!remoteFiles.includes('geometria.mcd')&&remoteFiles.length>1)throw Error('Hay varios MCD en Prueba-MCD. Identifica el archivo activo con el nombre geometria.mcd.');
const remoteInput=path.join(remoteDirectory,remoteFiles.includes('geometria.mcd')?'geometria.mcd':remoteFiles[0]||'geometria.mcd');
const remoteAvailable=fs.existsSync(remoteInput);
fs.mkdirSync(dest,{recursive:true});
// Owner-side data publisher. Contains code only; operational data is fetched
// from the existing source in the owner's browser after MCD unlock.
const publisherDir=path.join(path.dirname(fileURLToPath(import.meta.url)),'Datos-MCD');
if(fs.existsSync(publisherDir)){
 const files=['publicador-mcd.html','publicador-mcd.mjs','minecad-core.js','minecad-auth.js','minecad-vault.js','minecad-auth.css','dashboard-snapshot-package.mjs','dashboard-snapshot-runtime.mjs','dashboard-snapshot-engine.mjs','dashboard-data.mjs'];
 fs.mkdirSync(path.join(dest,'Datos-MCD'),{recursive:true});
 for(const file of files)fs.copyFileSync(path.join(publisherDir,file),path.join(dest,'Datos-MCD',file));
}
const copy=(relative)=>{
 const from=path.join(source,relative),to=path.join(dest,relative);
 if(!fs.statSync(from).isFile())throw Error('No es archivo: '+relative);
 fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(from,to);
};
const rootFiles=[
 'index.html','logo-minecad.png','manifest.json','package.json','minecad-core.js','minecad-auth.js','minecad-vault.js','minecad-data.js','minecad-auth.css','minecad-theme.css','sw.js',
 'annual-projects.js','bl-blast-exchange.js','bl-rebaje-geometry.js','bl-section-contour.js','bl-zone-editor.css','bl-zone-editor.js','bl-zone-geometry.js','bl-zone-sections.js','bl-zone-worker.js','blast-hole.js',
 'dashboard-activity.js','dashboard-camera.js','dashboard-embed.js','orthographic-depth.js','pointer-navigation.js','production-catalog.js','project-animation.js','project-profile.js','project-schedule.js','project-sweep.js','rock-material.js','route-playback.js','section-contours.js','section-controls.js','section-dual-view.js','surface-layers.js','surface-worker.js','utility-label-layout.js','utility-layers.js','view-layout.js','viewer-print.js','viewer-update.js','weekly-plan-layer.js'
];
for(const file of rootFiles)copy(file);
const printFiles=['align-views.js','browser-bridge.js','cad-receiver.js','coordinate-grid.js','design-lines.js','elevation-filter.js','index.html','legend-editor.js','mining-geometry.js','mining-plan.js','pdf-annotations.js','pdf-preview.js','plan-file.js','plan-pdf.js','plan-tools.js','production-data.js','saved-scenario.js','silhouette-renderer.js','topography-lines.js','views.js','weekly-grayscale.js','weekly-volumes.js','work-annotations.js','work-markers.js','xlsx-reader.js'];
for(const file of printFiles)copy('print/'+file);
for(const file of ['LineMaterial.js','LineSegments2.js','LineSegmentsGeometry.js','THREE-LICENSE.txt','three.min.js','package.json'])copy('vendor/'+file);
for(const file of ['JSPDF-LICENSE.txt','THREE-LICENSE.txt','jspdf.umd.min.js','three.min.js','package.json','pdfjs/LICENSE','pdfjs/README.txt','pdfjs/pdf.mjs','pdfjs/pdf.worker.mjs'])copy('print/vendor/'+file);
// Pages projects under the same account share an origin. Namespace all known
// DEV storage keys and cache prefixes to avoid affecting production behavior.
const patch=(file,pairs)=>{
 const target=path.join(dest,file);let s=fs.readFileSync(target,'utf8').replace(/\r\n/g,'\n');
 for(const [before,after] of pairs){if(!s.includes(before))throw Error('Parche DEV no encontrado: '+file+' '+before);s=s.replaceAll(before,after);}
 fs.writeFileSync(target,s);
};
patch('minecad-vault.js',[["DB='MineCAD.DeviceVault.v1'","DB=typeof location!=='undefined'&&new URLSearchParams(location.search).get('local')==='1'?'MineCAD.Dev.Local.DeviceVault.v1':typeof location!=='undefined'&&new URLSearchParams(location.search).get('zone')==='Prueba-MCD'?'MineCAD.Dev.Remote.DeviceVault.v1':'MineCAD.Dev.DeviceVault.v1'"]]);
patch('minecad-auth.js',[
 ["const LOCK = 'minecad-mcd-locked-v1';","const localMode=typeof location!=='undefined'&&new URLSearchParams(location.search).get('local')==='1';\nconst remoteMode=typeof location!=='undefined'&&new URLSearchParams(location.search).get('zone')==='Prueba-MCD';\nconst LOCK=localMode?'minecad-dev-local-locked-v1':remoteMode?'minecad-dev-remote-locked-v1':'minecad-dev-mcd-locked-v1';"],
 ["new BroadcastChannel('minecad-mcd-v1')","new BroadcastChannel(localMode?'minecad-dev-local-v1':remoteMode?'minecad-dev-remote-v1':'minecad-dev-mcd-v1')"],
 ["f.elements.remember.checked=remembered;","f.elements.remember.checked=!localMode&&remembered;f.elements.remember.disabled=localMode;"],
 ["Solo en equipos de confianza. Si no marcas esta opción, la clave se conserva únicamente en esta página.","En modo local DEV la contraseña se conserva únicamente en esta página; no queda guardada en el dispositivo. En la demostración ficticia puedes probar el recuerdo de dispositivo."],
 ["if(locked)return;","if(locked||localMode)return;"]
]);
patch('minecad-data.js',[
 ["export async function fetchMeshDocument(url){",`let localMeshFile=null;
export const LOCAL_MESH_PATH='__local__/geometria.mcd';
export function registerLocalMesh(file){
 if(!(file instanceof File)||!file.name.toLowerCase().endsWith('.mcd'))throw Error('Selecciona un archivo .mcd de mallas.');
 if(file.size<80||file.size>512*1024*1024+80)throw Error('Tamaño MCD no compatible.');
 localMeshFile=file;
}
export async function fetchMeshDocument(url){`],
 ["  const r=await fetch(resolved);\n  if(!r.ok)throw Error('HTTP '+r.status);\n  let data=await r.arrayBuffer(),document;",`  let data,document;
  if(resolved.href===new URL(LOCAL_MESH_PATH,location.href).href){
    if(!localMeshFile)throw Error('Selecciona el MCD local.');
    data=await localMeshFile.arrayBuffer();
  }else{
    const r=await fetch(resolved);
    if(!r.ok)throw Error('HTTP '+r.status);
    data=await r.arrayBuffer();
  }`]
]);
patch('sw.js',[['visor-mina-','underground-dev-'],['v81-mcd','v81-mcd-remote4']]);
patch('viewer-update.js',[['visor-mina-','underground-dev-']]);
patch('bl-zone-editor.js',[['minecad-bl-zones-v1','minecad-dev-bl-zones-v1']]);
patch('dashboard-camera.js',[['minecad-dashboard-views-v1','minecad-dev-dashboard-views-v1']]);
patch('utility-layers.js',[['minecad-service-labels:','minecad-dev-service-labels:']]);
patch('print/legend-editor.js',[['minecad-legend:','minecad-dev-legend:']]);
patch('print/plan-tools.js',[['minecad-plan:','minecad-dev-plan:']]);
patch('print/work-annotations.js',[['minecad-annotations:','minecad-dev-annotations:']]);
// Only the generated demo catalog is used in this build: no production API lookup.
fs.writeFileSync(path.join(dest,'production-catalog.js'),"import {planFilePeriod} from './print/plan-file.js';\nexport function catalogFiles(names,declared){return [...new Set([...names,...(Array.isArray(declared)?declared:declared?[declared]:[])])].filter(f=>{try{planFilePeriod(f);return true}catch{return false}}).sort();}\nexport async function discoverPlans(zone){return {files:catalogFiles([],zone.planMensual),designs:new Set(),notice:'Datos ficticios de prueba; catálogo de producción deshabilitado.'};}\n");
patch('index.html',[
 ['import { fetchMineData, fetchMeshDocument, meshCategory, meshGeometry, extension }', 'import { fetchMineData, fetchMeshDocument, meshCategory, meshGeometry, extension, registerLocalMesh, LOCAL_MESH_PATH }'],
 ['    const params = new URLSearchParams(location.search);\n\n    let zoneNames = [];',`    const params = new URLSearchParams(location.search);
    if(params.get('local')==='1'){
      showLoading('Archivo MCD local','Pulsa Seleccionar MCD. El archivo no se sube a internet.');
      document.querySelector('.spinner').style.display='none';
      const opener=document.getElementById('dev-local-open'),picker=document.getElementById('dev-local-file');
      opener.textContent='Seleccionar MCD';
      opener.onclick=()=>picker.click();
      picker.onchange=async()=>{
        const file=picker.files[0];picker.value='';if(!file)return;
        try{
          registerLocalMesh(file);
          // Restart the current geometry in memory. No network fetch or file name in URL.
          clearScene();zones.length=0;activeZoneIdx=-1;
          zones.push({name:'Archivo local',path:'__local__/',local:true,expanded:{topografia:true,geologia:true,proyectos:true},models:[
             {name:'Geometría local',displayName:'Geometría local',category:'topografia',path:LOCAL_MESH_PATH,color:CATEGORY_COLORS.topografia,mesh:null,visible:true,opacity:1,status:'pending'}
          ]});
          // Prevent concurrent reloads while a large file or credential is being read.
          opener.disabled=true;
          await loadZone(0);
          const loaded=zones[0].models.filter(m=>m.mesh);
          if(!loaded.length){showError(zones[0].models[0]?.errorMsg||'No se cargó geometría local.');return;}
          const visible=loaded.reduce((n,m)=>n+m.triCount,0),vertices=loaded.reduce((n,m)=>n+m.mesh.geometry.attributes.position.count,0);
          const summary=loaded.length+' objetos · '+vertices.toLocaleString('es-MX')+' vértices · '+visible.toLocaleString('es-MX')+' triángulos · '+(file.size/1e6).toFixed(2)+' MB';
          document.getElementById('dev-info').title=summary;
          document.getElementById('dev-info').onclick=()=>alert(summary+'\\nEl archivo permanece en memoria de esta página.');
        }catch(e){showError(e.message);}
        finally{opener.disabled=false;}
      };
      document.getElementById('dev-info').textContent='DEV · Local';
      document.getElementById('dev-info').onclick=()=>alert('Selecciona tu MCD desde el equipo. No se sube a GitHub. La contraseña solo se conserva durante esta página.');
      document.getElementById('dev-demo-return').hidden=false;
      return;
    }

    if(params.get('zone')==='Prueba-MCD'){
      document.getElementById('dev-info').textContent='DEV · MCD remoto';
      document.getElementById('dev-info').onclick=()=>alert('Archivo cifrado alojado en GitHub Pages. Usa la contraseña propia del archivo, no la de la demo.');
      document.getElementById('dev-demo-return').hidden=false;
      if(!${remoteAvailable}){showError('No se ha publicado Prueba-MCD/geometria.mcd. Sube el MCD cifrado y espera la publicación.');return;}
    }
    let zoneNames = [];`],
 ['    weeklyPlan?.setZone(zone, origin);\n    annualProjects?.setZone(zone,origin);\n    if (origin) utilityLayers.setZone(zone, origin);\n    if(!dashboardBridge?.embedded)surfaceLayers.setZone(zone, origin);',`    if(!zone.local){
      weeklyPlan?.setZone(zone, origin);
      annualProjects?.setZone(zone,origin);
      if (origin) utilityLayers.setZone(zone, origin);
      if(!dashboardBridge?.embedded)surfaceLayers.setZone(zone, origin);
    }`],
 ['    if (!zoneNames.length) {','    zoneNames=params.get("zone")==="Prueba-MCD" ? ["Prueba-MCD"] : zoneNames.filter(name=>["Demo-MCD","Demo-Mixto"].includes(name));\n    if (!zoneNames.length) {'],
 ['<title>Visor Mina 3D</title>','<title>MineCAD Underground DEV · '+sha.slice(0,8)+' · Local/Remoto 4</title>'],
 ['Underground · Visor Mina 3D','Underground DEV · '+sha.slice(0,8)+' · Local/Remoto 4'],
 ['https://minecad-apps.github.io/reporte-operativo-mina/','./'],
 ['href="icon-192.png"','href="logo-minecad.png"'],
 ['<div id="zone-label">—</div>','<div id="zone-label">—</div><button id="dev-info" type="button" style="color:#ffda80;background:#563b0d;border:1px solid #f9c15e;border-radius:5px;padding:4px 8px;white-space:nowrap" title="Entorno de pruebas">DEV · Clave demo</button><button id="dev-local-open" type="button" style="padding:4px 8px;border:1px solid #607f94;border-radius:5px;white-space:nowrap;background:#16364b;color:white">Abrir MCD local</button><input id="dev-local-file" type="file" accept=".mcd" hidden><a id="dev-demo-return" href="./" hidden>Demo</a>'],
 ['<script src="./vendor/three.min.js"></script>','<script>document.getElementById("dev-local-open").onclick=()=>{location.href="?local=1"};document.getElementById("dev-info").onclick=()=>alert("ENTORNO DEV · Datos completamente ficticios.\nContraseña de prueba: '+password+'\nNo introduzcas la contraseña de producción.\nVersión: '+sha.slice(0,12)+'");</script><script src="./vendor/three.min.js"></script>']
]);
// Escape embedded newlines inside the inline JS string literal.
let index=fs.readFileSync(path.join(dest,'index.html'),'utf8');
index=index.replace(/alert\("ENTORNO DEV[^"]*"\)/,match=>match.replaceAll('\n','\\n'));
fs.writeFileSync(path.join(dest,'index.html'),index);
fs.appendFileSync(path.join(dest,'minecad-auth.css'),'\n#btn-mcd-credentials{width:auto!important;min-width:70px;max-width:145px!important;flex-shrink:0;padding:4px 6px!important} #dev-local-open,#dev-info{flex-shrink:0} @media(max-width:650px){#topbar{overflow-x:auto}#dev-local-open,#dev-info{font-size:11px}#btn-mcd-credentials{min-width:45px;max-width:82px!important}}\n');
const webManifest=JSON.parse(fs.readFileSync(path.join(dest,'manifest.json'),'utf8'));
Object.assign(webManifest,{name:'MineCAD Underground DEV',short_name:'MineCAD DEV',description:'Entorno de pruebas con geometría sintética o archivos MCD cifrados autorizados',icons:[{src:'logo-minecad.png',sizes:'any',type:'image/png'}]});
fs.writeFileSync(path.join(dest,'manifest.json'),JSON.stringify(webManifest,null,2));
const write=(relative,data)=>{
 const target=path.join(dest,relative);fs.mkdirSync(path.dirname(target),{recursive:true});
 fs.writeFileSync(target,typeof data==='string'||ArrayBuffer.isView(data)?data:Buffer.from(data));
};
const json=(relative,value)=>write(relative,JSON.stringify(value,null,2));
json('zones.json',{zones:['Demo-MCD','Demo-Mixto']});
json('dashboard-views.json',{version:1,mines:{}});
json('version.json',{environment:'DEV',source:'MineCAD-Apps/Underground',branch:'minecad-mcd-integration',commit:sha,synthetic:!remoteAvailable,localFileMode:true,previewRevision:4,remoteFileMode:true,remoteAvailable});
// All numerical coordinates below are deliberately arbitrary, not mine survey data.
const {MineCADCore:C,MineCADBinary:B}=await import(pathToFileURL(path.join(dest,'minecad-core.js')).href);
const enc=new TextEncoder();
const cube=(id,layer,origin,x,y,z)=>({id,layer,origin,color:'#70aa60',vertices:[0,0,0,x,0,0,x,y,0,0,y,0,0,0,z,x,0,z,x,y,z,0,y,z],indices:[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7]});
const doc=objects=>({format:'MineCAD.Mesh',version:1,coordinateSystem:'WCS',vertexEncoding:'relativeXYZ',insunits:6,objects});
const original=doc([cube('A1','Nivel ficticio 100',[1000,2000,100],85,5,4),cube('A2','Rampa ficticia',[1078,2000,100],6,45,4),cube('A3','Geo_Veta ficticia',[1018,2009,95],32,2,22),cube('A4','Proy_Frente ficticio',[1084,2040,100],22,5,4)]);
const binary=doc([cube('B1','Nivel binario ficticio',[1010,2020,112],55,6,4)]);
const pack=async(relative,value,representation='auto')=>{const data=enc.encode(JSON.stringify(value)),p=await C.pack(data,{password,representation});write(relative,p.data);const check=await C.unpack(p.data,password);if(check.kind!==p.kind)throw Error('Autenticación de fixture fallida');};
for(const zone of ['Demo-MCD','Demo-Mixto']){
 const catalog={models:['geometria.mcd'],planMensual:[],proyectosDiseno:'diseno.mcd',planDiseno:'diseno.mcd',archivosMcd:{'bombeo.json':'bombeo.mcd'}};
 // An empty design list is valid, distinct from absent data. No production plans.
 await pack(zone+'/diseno.mcd',{lineas:[]},'json');
 await pack(zone+'/bombeo.mcd',{obras:[{vertices:[[1003,2002,102],[1038,2002,102],[1079,2002,102]]}],etiquetas:[]},'json');
 await pack(zone+'/geometria.mcd',original);
 if(zone==='Demo-MCD'){
  await pack(zone+'/models.mcd',catalog,'json');json(zone+'/models.json',{mcd:'models.mcd'});
 }else{
  catalog.models.push('binario.mcdb','malla.json','legacy.stl');json(zone+'/models.json',catalog);
  write(zone+'/binario.mcdb',B.encode(binary));
  json(zone+'/malla.json',doc([cube('C1','Nivel JSON ficticio',[1000,2035,90],30,5,4)]));
  // A trivial single triangle in old ASCII STL format for backward compatibility.
  write(zone+'/legacy.stl','solid legacy\n facet normal 0 0 1\n  outer loop\n   vertex 1000 2000 88\n   vertex 1010 2000 88\n   vertex 1000 2010 88\n  endloop\n endfacet\nendsolid legacy\n');
 }
}
// An explicitly uploaded remote test file is copied only from DEV, never
// from the production checkout. Validate the envelope without decrypting.
if(remoteAvailable){
 const stat=fs.lstatSync(remoteInput);
 if(!stat.isFile()||stat.size>512*1024*1024+80)throw Error('Archivo remoto MCD no válido.');
 const bytes=fs.readFileSync(remoteInput);
 const info=C.inspect(bytes);
 if(info.kind!==C.KIND.mesh)throw Error('geometria.mcd debe contener mallas MCDB cifradas.');
 write(remoteZone+'/geometria.mcd',bytes);
 json(remoteZone+'/models.json',{models:['geometria.mcd'],planMensual:[]});
}
// Verify every service worker asset exists, except the root URL.
const sw=fs.readFileSync(path.join(dest,'sw.js'),'utf8').split('const PRECACHE = [')[1].split('];')[0];
for(const match of sw.matchAll(/'\.\/([^']*)'/g)){
 const name=match[1].split('?')[0];if(name&&!fs.existsSync(path.join(dest,name)))throw Error('Precache incompleto: '+name);
}
for(const name of ['Santa-María','Unificacion'])if(fs.existsSync(path.join(dest,name)))throw Error('Datos de producción detectados.');
console.log('DEV listo: '+sha+' · 2 minas ficticias · MCD/MCDB/JSON/STL · precache completo · carga local MCD.');
