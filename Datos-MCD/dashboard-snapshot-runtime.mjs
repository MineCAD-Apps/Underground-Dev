export const SNAPSHOT_ACTIONS=new Set(['seguridad','personal','catalogos','avance_topografico','equipos','movimiento_material','maquinas_pierna','acarreo_planta','stopemate','barrenacion_exploracion','plan_produccion_mensual','stock_patio','dias_reportados','consumo_insumos','barrenacion','perforacion_disparos']);
export const SNAPSHOT_TABLES=new Set(['SEGURIDAD','PERSONAL','REPORTES_DIARIOS','BARRENACION','PERFORACION_DISPAROS','ESTADO_EQUIPOS','MOVIMIENTO_MATERIAL','MAQUINAS_PIERNA','ACARREO_PLANTA','STOPEMATE','BARRENACION_EXPLORACION','PLAN_PRODUCCION_MENSUAL','GEOLOGIA_STOCK_PATIO','CONSUMO_DE_INSUMOS','MEDICION_TOPOGRAFICA_SEMANAL','CATALOGOS']);
export function validateSnapshot(snapshot){
 if(snapshot?.schemaVersion!==1||!Number.isFinite(Date.parse(snapshot.generatedAt))||snapshot.timeZone!=='America/Mexico_City'||!snapshot.tables)throw Error('Archivo del dashboard incompatible o incompleto.');
 if(Object.keys(snapshot.tables).some(n=>!SNAPSHOT_TABLES.has(n)))throw Error('El archivo contiene hojas ajenas al dashboard.');
 for(const name of ['SEGURIDAD','PERSONAL','CATALOGOS','MEDICION_TOPOGRAFICA_SEMANAL'])if(!Array.isArray(snapshot.tables[name]?.values))throw Error('Falta '+name+' en el archivo del dashboard.');
 return snapshot;
}
export function snapshotRuntime(snapshot){
 validateSnapshot(snapshot);
 const sheets=new Map(),decode=v=>v&&typeof v==='object'&&typeof v.$date==='string'?new Date(v.$date):v??'';
 const clone=v=>v instanceof Date?new Date(v.getTime()):v;
 const formatDate=(date,timeZone,pattern)=>{
  if(!(date instanceof Date)||!Number.isFinite(date.getTime()))throw Error('Fecha inválida en el dashboard.');
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date).map(p=>[p.type,p.value]));
  if(pattern!=='yyyy-MM-dd')throw Error('Formato de fecha no admitido: '+pattern);
  return `${parts.year}-${parts.month}-${parts.day}`;
 };
 const book={getSheetByName(name){
  if(sheets.has(name))return sheets.get(name);
  const table=snapshot.tables[name];if(!table){sheets.set(name,null);return null}
  const values=table.values.map(r=>r.map(decode)),display=table.display;
  const height=values.length,width=Math.max(1,...values.map(r=>r.length),...(display||[]).map(r=>r.length));
  function range(row,column,rows=1,columns=1){
   if(typeof row==='string'){
    const m=/^([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?$/i.exec(row);if(!m)throw Error('Rango no admitido');
    const col=s=>s.toUpperCase().split('').reduce((n,c)=>n*26+c.charCodeAt(0)-64,0);
    column=col(m[1]);row=+m[2];rows=m[4]?+m[4]-row+1:1;columns=m[3]?col(m[3])-column+1:1;
   }
   if(row<1||column<1||rows<1||columns<1)throw Error('Rango inválido');
   const copy=formatted=>Array.from({length:rows},(_,i)=>Array.from({length:columns},(_,j)=>{
    const r=row-1+i,c=column-1+j,v=values[r]?.[c]??'';
    return formatted?display?.[r]?.[c]??String(v):clone(v);
   }));
   return {getValues:()=>copy(false),getDisplayValues:()=>copy(true),getValue:()=>copy(false)[0][0],getDisplayValue:()=>copy(true)[0][0]};
  }
  const sheet={getLastRow:()=>height,getLastColumn:()=>width,getRange:range,getDataRange:()=>range(1,1,Math.max(1,height),width)};
  sheets.set(name,sheet);return sheet;
 }};
 return {operationalSpreadsheet_:()=>book,Session:{getScriptTimeZone:()=>snapshot.timeZone},Utilities:{formatDate},PropertiesService:{getScriptProperties:()=>({getProperty:()=>null})},ContentService:{MimeType:{JSON:'application/json'},createTextOutput:text=>({setMimeType(){return this},getContent:()=>text})}};
}
