export const DASHBOARD_MINES = [
  {key:'santa-maria',name:'Santa María',value:'Santa Maria'},
  {key:'unificacion',name:'Unificación / Hallazgo',value:'Unificación/Hallazgo'}
];

export function dashboardPeriod(from,to,today){
  const month=to.slice(0,7),[year,number]=month.split('-').map(Number);
  const totalDays=new Date(year,number,0).getDate();
  return {from,to,month,monthStart:month+'-01',monthEnd:month+'-'+String(totalDays).padStart(2,'0'),cutoff:to<today?to:today};
}

// One authenticated batch; each operational query is scoped to its own mine.
// Safety, people and catalogues are global and are requested only once.
export function dashboardQueries(period){
  const {from,to,month,monthStart,cutoff}=period;
  const queries=[{id:'safety',action:'seguridad',params:{}},{id:'people',action:'personal',params:{}},{id:'catalogs',action:'catalogos',params:{}}];
  for(const mine of DASHBOARD_MINES){
    const range={mina:mine.value,desde:from,hasta:to},monthly={mina:mine.value,desde:monthStart,hasta:cutoff};
    const specs=[['production','avance_topografico',range],['equipment','equipos',range],['movements','movimiento_material',range],['mp','maquinas_pierna',range],['shipments','acarreo_planta',range],['stope','stopemate',range],['exploration','barrenacion_exploracion',range],['plan','plan_produccion_mensual',{mina:mine.value,mes:month}],['stock','stock_patio',{mina:mine.value,hasta:cutoff}],['reported','barrenacion',range]];
    if(cutoff>=monthStart)specs.push(['inputs','consumo_insumos',monthly],['monthDrilling','perforacion_disparos',monthly],['days','dias_reportados',monthly],['monthShipments','acarreo_planta',monthly],['monthProduction','avance_topografico',monthly]);
    for(const [key,action,params] of specs)queries.push({id:mine.key+':'+key,action,params});
  }
  return queries;
}

export function dashboardResults(queries,responses){
  if(!Array.isArray(responses))throw Error('El servicio devolvió una respuesta incompleta.');
  const byId=new Map(responses.map(response=>[response.id,response]));
  const results=new Map(),errors=new Map();
  for(const query of queries){
    const response=byId.get(query.id);
    if(!response?.ok||!response.result?.ok)errors.set(query.id,response?.error||response?.result?.mensaje||'Sin respuesta');
    else results.set(query.id,response.result);
  }
  return {results,errors};
}
