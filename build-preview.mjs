import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const source=path.resolve(process.argv[2]||'source'),dest=path.resolve(process.argv[3]||'site');
if(source===dest||dest.startsWith(source+path.sep)||source.startsWith(dest+path.sep))throw Error('Origen y destino deben ser independientes.');
const sha=process.env.SOURCE_SHA||'local';
const password='MineCAD-DEMO-2026!';
fs.mkdirSync(dest,{recursive:true});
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
 const target=path.join(dest,file);let s=fs.readFileSync(target,'utf8');
 for(const [before,after] of pairs){if(!s.includes(before))throw Error('Parche DEV no encontrado: '+file+' '+before);s=s.replaceAll(before,after);}
 fs.writeFileSync(target,s);
};
patch('minecad-vault.js',[['MineCAD.DeviceVault.v1','MineCAD.Dev.DeviceVault.v1']]);
patch('minecad-auth.js',[['minecad-mcd-locked-v1','minecad-dev-mcd-locked-v1'],['minecad-mcd-v1','minecad-dev-mcd-v1']]);
patch('sw.js',[['visor-mina-','underground-dev-']]);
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
 ['    if (!zoneNames.length) {','    zoneNames=zoneNames.filter(name=>["Demo-MCD","Demo-Mixto"].includes(name));\n    if (!zoneNames.length) {'],
 ['<title>Visor Mina 3D</title>','<title>MineCAD Underground DEV · '+sha.slice(0,8)+'</title>'],
 ['Underground · Visor Mina 3D','Underground DEV · '+sha.slice(0,8)],
 ['https://minecad-apps.github.io/reporte-operativo-mina/','./'],
 ['href="icon-192.png"','href="logo-minecad.png"'],
 ['<div id="zone-label">—</div>','<div id="zone-label">—</div><button id="dev-info" type="button" style="color:#ffda80;background:#563b0d;border:1px solid #f9c15e;border-radius:5px;padding:4px 8px;white-space:nowrap" title="Entorno de pruebas">DEV · Clave demo</button>'],
 ['<script src="./vendor/three.min.js"></script>','<script>document.getElementById("dev-info").onclick=()=>alert("ENTORNO DEV · Datos completamente ficticios.\nContraseña de prueba: '+password+'\nNo introduzcas la contraseña de producción.\nVersión: '+sha.slice(0,12)+'");</script><script src="./vendor/three.min.js"></script>']
]);
// Escape embedded newlines inside the inline JS string literal.
let index=fs.readFileSync(path.join(dest,'index.html'),'utf8');
index=index.replace(/alert\("ENTORNO DEV[^"]*"\)/,match=>match.replaceAll('\n','\\n'));
fs.writeFileSync(path.join(dest,'index.html'),index);
const webManifest=JSON.parse(fs.readFileSync(path.join(dest,'manifest.json'),'utf8'));
Object.assign(webManifest,{name:'MineCAD Underground DEV',short_name:'MineCAD DEV',description:'Entorno de pruebas con geometría sintética',icons:[{src:'logo-minecad.png',sizes:'any',type:'image/png'}]});
fs.writeFileSync(path.join(dest,'manifest.json'),JSON.stringify(webManifest,null,2));
const write=(relative,data)=>{
 const target=path.join(dest,relative);fs.mkdirSync(path.dirname(target),{recursive:true});
 fs.writeFileSync(target,typeof data==='string'||ArrayBuffer.isView(data)?data:Buffer.from(data));
};
const json=(relative,value)=>write(relative,JSON.stringify(value,null,2));
json('zones.json',{zones:['Demo-MCD','Demo-Mixto']});
json('dashboard-views.json',{version:1,mines:{}});
json('version.json',{environment:'DEV',source:'MineCAD-Apps/Underground',branch:'minecad-mcd-integration',commit:sha,synthetic:true});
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
// Verify every service worker asset exists, except the root URL.
const sw=fs.readFileSync(path.join(dest,'sw.js'),'utf8').split('const PRECACHE = [')[1].split('];')[0];
for(const match of sw.matchAll(/'\.\/([^']*)'/g)){
 const name=match[1].split('?')[0];if(name&&!fs.existsSync(path.join(dest,name)))throw Error('Precache incompleto: '+name);
}
for(const name of ['Santa-María','Unificacion'])if(fs.existsSync(path.join(dest,name)))throw Error('Datos de producción detectados.');
console.log('DEV listo: '+sha+' · 2 minas ficticias · MCD/MCDB/JSON/STL · precache completo.');
