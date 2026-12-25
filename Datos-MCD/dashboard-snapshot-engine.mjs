// Generated from the authorized read logic in Code.gs. Do not edit by hand.
// Source SHA256: 380ea166eceb5fef0316e2bae2d5e497c506e7e812720ef3fdf733c2b9ffc32f
import {snapshotRuntime} from './dashboard-snapshot-runtime.mjs';
export function createDashboardEngine(snapshot){
const {operationalSpreadsheet_,Session,Utilities,ContentService,PropertiesService}=snapshotRuntime(snapshot);

const HOJAS = {
  REPORTES: "REPORTES_DIARIOS",
  BARRENACION: "BARRENACION",
  PERFORACION_DISPAROS: "PERFORACION_DISPAROS",
  EQUIPOS: "ESTADO_EQUIPOS",
  STOPEMATE: "STOPEMATE",
  BARRENO_SERVICIO: "BARRENO_SERVICIO",
  ACARREO_PLANTA: "ACARREO_PLANTA",
  MOVIMIENTO_MATERIAL: "MOVIMIENTO_MATERIAL",
  MAQUINAS_PIERNA: "MAQUINAS_PIERNA",
  MOTIVOS_MP: "MOTIVOS_NO_OPERACION_MP",
  BARRENACION_EXPLORACION: "BARRENACION_EXPLORACION",
  CATALOGOS: "CATALOGOS",
  PLAN_SEMANAL: "PLAN_SEMANAL",
  CUMPLIMIENTO_PUEBLES: "CUMPLIMIENTO_PUEBLES",
  CAUSAS_PUEBLES: "CAUSAS_INCUMPLIMIENTO_PUEBLES",
  SEGURIDAD: "SEGURIDAD",
  PERSONAL: "PERSONAL",
  DOCUMENTOS: "DOCUMENTOS",
  PROYECTOS: "PROYECTOS",
  CONFIRMACIONES: "CONFIRMACIONES_ENVIO",
  PLAN_PRODUCCION: "PLAN_PRODUCCION_MENSUAL",
  STOCK_PATIO: "GEOLOGIA_STOCK_PATIO",
  CONSUMO_INSUMOS: "CONSUMO_DE_INSUMOS",
  MEDICION_TOPOGRAFICA: "MEDICION_TOPOGRAFICA_SEMANAL",
  CONTROL_INGESTA: "00_CONTROL_INGESTA",
  INGESTA_REPORTES: "01_INGESTA_REPORTES",
  ALIAS_LUGARES: "02_ALIAS_LUGARES",
  PENDIENTES_INGESTA: "03_PENDIENTES_INGESTA",
  DICCIONARIO_DATOS: "04_DICCIONARIO_DATOS"
};

const PROPIEDADES_SCRIPT = {
  ID_BD_PROYECTOS: "ID_BD_PROYECTOS"
};

const VERSION_BACKEND = "2026.10.14-topografia-v26.1";

const ENCABEZADOS = {
  REPORTES_DIARIOS: [
    "ID_REPORTE",
    "FECHA_HORA_REGISTRO",
    "FECHA",
    "MINA",
    "PERIODO",
    "RESPONSABLE",
    "COMENTARIOS_GENERALES",
    "REGISTROS_BARRENACION",
    "REGISTROS_MOVIMIENTO_MATERIAL",
    "REGISTROS_EQUIPOS",
    "REGISTROS_MAQUINAS_PIERNA",
    "REGISTROS_STOPEMATE",
    "TONELADAS_ACARREO_PLANTA"
  ],

  BARRENACION: [
    "ID_REPORTE",
    "FECHA",
    "MINA",
    "PERIODO",
    "RESPONSABLE",
    "OBRA",
    "TIPO_TRABAJO",
    "DETALLE_TRABAJO",
    "CLASIFICACION_AVANCE",
    "METROS_LINEALES",
    "M3",
    "MATERIAL"
  ],

  PERFORACION_DISPAROS: [
    "ID_REPORTE", "FECHA", "MINA", "PERIODO", "RESPONSABLE",
    "PERFORISTA", "LUGAR", "TIPO_OBRA", "DETALLE_TRABAJO", "CLASIFICACION_AVANCE", "MATERIAL",
    "BARRENOS_DADOS", "BARRENOS_PEGADOS", "BOMBILLOS_PZA", "NONEL_PZA",
    "ANFO_KG", "CORDON_M", "CANUELA_PZA", "METROS_LINEALES_RESULTADO", "M3_RESULTADO"
  ],

  ESTADO_EQUIPOS: [
    "ID_REPORTE",
    "FECHA",
    "MINA",
    "PERIODO",
    "RESPONSABLE",
    "EQUIPO",
    "FAMILIA_EQUIPO",
    "ESTADO_TECNICO",
    "HORAS_OPERADAS",
    "MOTIVO_NO_OPERACION",
    "TIPO_FALLA",
    "COMENTARIOS"
  ],

  STOPEMATE: [
    "ID_REPORTE",
    "FECHA",
    "MINA",
    "PERIODO",
    "RESPONSABLE",
    "EQUIPO",
    "LUGAR",
    "METROS_DIA"
  ],

  BARRENO_SERVICIO: [
    "ID_REPORTE",
    "FECHA",
    "MINA",
    "PERIODO",
    "RESPONSABLE",
    "METROS_DIA"
  ],

  ACARREO_PLANTA: [
    "ID_REPORTE",
    "FECHA",
    "MINA",
    "PERIODO",
    "RESPONSABLE",
    "TONELAJE",
    "PROCEDENCIA"
  ],

  MOVIMIENTO_MATERIAL: [
    "ID_REPORTE", "FECHA", "MINA", "PERIODO", "RESPONSABLE",
    "EQUIPO", "FAMILIA_EQUIPO", "TIPO_CONTEO", "CANTIDAD",
    "PROCEDENCIA", "DESTINO", "MATERIAL", "CAPACIDAD_YD3",
    "DENSIDAD_T_M3", "FACTOR_LLENADO", "VOLUMEN_M3", "TONELAJE_ESTIMADO"
  ],

  MAQUINAS_PIERNA: [
    "ID_REPORTE", "FECHA", "MINA", "PERIODO", "RESPONSABLE",
    "TOTAL_MAQUINAS", "DISPONIBLES_TECNICAMENTE", "PROGRAMADAS", "POBLADAS", "COMENTARIOS"
  ],

  MOTIVOS_NO_OPERACION_MP: [
    "ID_REPORTE", "FECHA", "MINA", "MOTIVO", "CANTIDAD_AFECTADA", "COMENTARIOS"
  ],

  BARRENACION_EXPLORACION: [
    "ID_REPORTE", "FECHA_HORA_REGISTRO", "FECHA", "MINA", "RESPONSABLE",
    "EQUIPO", "NOMBRE_BARRENO", "METROS_BARRENADOS", "UBICACION", "OBJETIVO", "COMENTARIOS"
  ],

  PLAN_SEMANAL: [
    "ID_PLAN", "SEMANA_INICIO", "FECHA", "MINA", "ID_PROYECTO", "ID_ACTIVIDAD",
    "LUGAR", "CUADRILLA", "PUEBLES_PROGRAMADOS", "TIPO_TRABAJO", "DETALLE_TRABAJO",
    "MATERIAL", "CANTIDAD_PROGRAMADA", "UNIDAD", "COMENTARIOS", "PRIORIDAD", "ACTIVO"
  ],

  CUMPLIMIENTO_PUEBLES: [
    "ID_REPORTE", "ID_PLAN", "FECHA", "MINA", "PUEBLES_PROGRAMADOS", "PUEBLES_REALIZADOS",
    "DISPAROS_PROGRAMADOS", "DISPAROS_REALIZADOS", "COMENTARIOS", "RESPONSABLE", "FECHA_HORA_REGISTRO",
    "LUGAR", "ID_REPORTE_OPERATIVO", "METROS_LINEALES_REPORTADOS", "M3_REPORTADOS",
    "TIPOS_TRABAJO_REPORTADOS", "MATERIALES_REPORTADOS", "TIPO_TRABAJO_PROGRAMADO",
    "DETALLE_TRABAJO_PROGRAMADO", "MATERIAL_PROGRAMADO", "CANTIDAD_PROGRAMADA",
    "UNIDAD_PROGRAMADA", "CANTIDAD_REAL"
  ],

  CAUSAS_INCUMPLIMIENTO_PUEBLES: [
    "ID_REPORTE", "ID_PLAN", "FECHA", "MINA", "MOTIVO", "CANTIDAD_NO_CUMPLIDA", "COMENTARIOS", "RESPONSABLE"
  ],

  CONFIRMACIONES_ENVIO: [
    "ID_ENVIO", "TIPO_REPORTE", "ESTADO", "MENSAJE", "ID_REPORTE", "FECHA_HORA"
  ],

  PLAN_PRODUCCION_MENSUAL: [
    "MES", "MINA", "TON_PLANTA_PLAN", "METROS_LINEALES_PLAN", "TON_TUMBE_PLAN"
  ],

  GEOLOGIA_STOCK_PATIO: [
    "ID_REPORTE", "FECHA_HORA_REGISTRO", "FECHA", "MINA", "STOCK_PATIO_TON", "RESPONSABLE", "OBSERVACIONES"
  ],

  CONSUMO_DE_INSUMOS: [
    "FECHA", "MINA", "INSUMO", "CANTIDAD", "UNIDAD", "APLICACION", "LUGAR", "RESPONSABLE", "OBSERVACIONES"
  ],

  "01_INGESTA_REPORTES": [
    "ID_REPORTE", "FECHA_HORA_REGISTRO", "FECHA", "MINA", "PERIODO", "RESPONSABLE",
    "COMENTARIOS_GENERALES", "REGISTROS_BARRENACION", "REGISTROS_MOVIMIENTO_MATERIAL",
    "REGISTROS_EQUIPOS", "REGISTROS_MAQUINAS_PIERNA", "REGISTROS_STOPEMATE",
    "TONELADAS_ACARREO_PLANTA", "CANAL_ORIGEN", "ARCHIVO_OPERACION", "ARCHIVO_AUXILIAR",
    "ESTADO_INGESTA", "CONFIANZA_FUENTE", "OBSERVACION_TRAZABILIDAD"
  ],

  "02_ALIAS_LUGARES": [
    "MINA", "ALIAS_ORIGEN", "LUGAR_CANONICO", "SECCION_FUENTE", "CONFIANZA", "ACTIVO", "NOTA"
  ],

  "03_PENDIENTES_INGESTA": [
    "ID_PENDIENTE", "FECHA", "MINA", "HOJA_DESTINO", "LUGAR_REFERENCIA",
    "TIPO_PENDIENTE", "CAMPOS", "CONFIANZA", "ESTADO", "NOTA"
  ],

  "04_DICCIONARIO_DATOS": [
    "HOJA", "CAPA", "ROL", "CLAVE_PRINCIPAL", "FUENTE_PRINCIPAL", "POLITICA_ESCRITURA", "OBSERVACIONES"
  ],

  MEDICION_TOPOGRAFICA_SEMANAL: [
    "ID_MEDICION", "FECHA_INICIO", "FECHA_FIN", "FECHA_MEDICION", "TIPO_CIERRE",
    "MINA", "LUGAR", "TIPO_TRABAJO", "DETALLE_TRABAJO", "MATERIAL",
    "METROS_LINEALES", "M3", "RESPONSABLE", "OBSERVACIONES", "ACTIVO"
  ]
};

function doGet(e) {
  try {
    const params = e && e.parameter ? e.parameter : {};
    const accion = String(params.accion || "").trim().toLowerCase();

    if (!accion) {
      return respuestaJSON({
        ok: true,
        servicio: "Backend Reporte Operativo Mina",
        versionBackend: VERSION_BACKEND,
        estado: "activo",
        fechaHora: new Date()
      });
    }

    if (accion === "diagnostico") {
      return respuestaJSON({
        ok: true,
        accion: "diagnostico",
        versionBackend: VERSION_BACKEND,
        baseProyectosConfigurada: Boolean(
          PropertiesService.getScriptProperties().getProperty(
            PROPIEDADES_SCRIPT.ID_BD_PROYECTOS
          )
        ),
        ingestaConfigurada: verificarCapasIngesta_()
      });
    }

    if (accion === "barrenacion") {
      return consultarBarrenacion(params);
    }

    if (accion === "perforacion_disparos") {
      return consultarPerforacionDisparos(params);
    }

    if (accion === "avance_topografico") {
      return consultarAvanceTopografico(params);
    }

    if (accion === "equipos") {
      return consultarEquipos(params);
    }

    if (accion === "movimiento_material") {
      return consultarMovimientoMaterial(params);
    }

    if (accion === "maquinas_pierna") {
      return consultarMaquinasPierna(params);
    }

    if (accion === "barrenacion_exploracion") {
      return consultarBarrenacionExploracion(params);
    }

    if (accion === "catalogos") {
      return consultarCatalogos();
    }

    if (accion === "plan_semanal") {
      return consultarPlanSemanal(params);
    }

    if (accion === "programacion_semanal") {
      return consultarProgramacionSemanal(params);
    }

    if (accion === "confirmar_envio") {
      return consultarConfirmacionEnvio(params);
    }

    if (accion === "plan_produccion_mensual") {
      return consultarPlanProduccionMensual(params);
    }

    if (accion === "stock_patio") {
      return consultarStockPatio(params);
    }

    if (accion === "dias_reportados") {
      return consultarDiasReportados(params);
    }

    if (accion === "estado_ingesta") {
      return consultarEstadoIngesta(params);
    }

    if (accion === "pendientes_ingesta") {
      return consultarPendientesIngesta(params);
    }

    if (accion === "alias_lugares") {
      return consultarAliasLugares(params);
    }

    if (accion === "consumo_insumos") {
      return consultarConsumoInsumos(params);
    }

    if (accion === "acarreo_planta") {
      return consultarAcarreoPlanta(params);
    }

    if (accion === "stopemate") {
      return consultarStopeMate(params);
    }

    if (accion === "barreno_servicio") {
      return consultarBarrenoServicio(params);
    }

    if (accion === "seguridad") {
      return consultarSeguridad();
    }

    if (accion === "personal") {
      return consultarPersonal();
    }

    if (accion === "documentos") {
      return consultarDocumentos(params);
    }

    if (accion === "proyectos") {
      return consultarProyectos(params);
    }

    if (accion === "actividades_proyecto") {
      return consultarActividadesProyecto(params);
    }

    return respuestaJSON({
      ok: false,
      versionBackend: VERSION_BACKEND,
      mensaje: "Acción no reconocida."
    });

  } catch (error) {
    console.error(error);

    return respuestaJSON({
      ok: false,
      mensaje: error.message || String(error)
    });
  }
}

function consultarProyectos(params) {
  const ss = obtenerBaseProyectos_();
  const hoja = ss.getSheetByName(HOJAS.PROYECTOS);

  if (!hoja) {
    throw new Error('No existe la hoja "PROYECTOS".');
  }

  if (hoja.getLastRow() < 2) {
    return respuestaJSON({
      ok: true,
      accion: "proyectos",
      totalRegistros: 0,
      datos: []
    });
  }

  const rango = hoja.getDataRange();
  const valores = rango.getValues();
  const valoresMostrados = rango.getDisplayValues();
  const encabezados = valores.shift().map(normalizarEncabezadoDocumento);
  valoresMostrados.shift();
  const columnas = {};

  encabezados.forEach((encabezado, indice) => {
    columnas[encabezado] = indice;
  });

  const requeridos = [
    "ID_PROYECTO",
    "MINA",
    "NOMBRE_PROYECTO",
    "TIPO",
    "DESCRIPCION",
    "RESPONSABLE",
    "PRIORIDAD",
    "ESTADO",
    "FECHA_INICIO",
    "FECHA_FIN_PLAN",
    "AVANCE_PORCENTAJE",
    "CARPETA_DRIVE_ID",
    "ACTIVO"
  ];

  const faltantes = requeridos.filter(nombre => columnas[nombre] === undefined);

  if (faltantes.length) {
    throw new Error(
      "Faltan encabezados en PROYECTOS: " + faltantes.join(", ") + "."
    );
  }

  const filtroMina = String(params.mina || "").trim();
  const filtroEstado = String(params.estado || "").trim();
  const filtroPrioridad = String(params.prioridad || "").trim();
  const incluirInactivos =
    String(params.incluir_inactivos || "").trim().toLowerCase() === "si";

  const datos = [];

  valores.forEach((fila, indiceFila) => {
    const idProyecto = valorDocumento(fila, columnas, "ID_PROYECTO");
    const nombreProyecto = valorDocumento(
      fila,
      columnas,
      "NOMBRE_PROYECTO"
    );
    const mina = valorDocumento(fila, columnas, "MINA");
    const estado = valorDocumento(fila, columnas, "ESTADO");
    const prioridad = valorDocumento(fila, columnas, "PRIORIDAD");
    const activo = esValorVigente(
      valorDocumento(fila, columnas, "ACTIVO")
    );

    if (!idProyecto && !nombreProyecto) return;
    if (!incluirInactivos && !activo) return;
    if (filtroMina && !textosDocumentoIguales(mina, filtroMina)) return;
    if (
      filtroEstado &&
      !textosDocumentoIguales(estado, filtroEstado)
    ) return;
    if (
      filtroPrioridad &&
      !textosDocumentoIguales(prioridad, filtroPrioridad)
    ) return;

    const carpetaDriveId = extraerIdDrive(
      valorDocumento(fila, columnas, "CARPETA_DRIVE_ID")
    );

    datos.push({
      idProyecto: idProyecto,
      mina: mina,
      nombreProyecto: nombreProyecto || idProyecto,
      tipo: valorDocumento(fila, columnas, "TIPO"),
      descripcion: valorDocumento(fila, columnas, "DESCRIPCION"),
      responsable: valorDocumento(fila, columnas, "RESPONSABLE"),
      prioridad: prioridad,
      estado: estado,
      fechaInicio: formatearFechaDocumento(fila[columnas.FECHA_INICIO]),
      fechaFinPlan: formatearFechaDocumento(fila[columnas.FECHA_FIN_PLAN]),
      avancePorcentaje: normalizarAvanceProyecto(
        fila[columnas.AVANCE_PORCENTAJE],
        valoresMostrados[indiceFila][columnas.AVANCE_PORCENTAJE]
      ),
      carpetaDriveId: carpetaDriveId,
      urlCarpetaDrive: carpetaDriveId
        ? "https://drive.google.com/drive/folders/" + carpetaDriveId
        : "",
      activo: activo
    });
  });

  datos.sort((a, b) => {
    const prioridadA = ordenPrioridadProyecto(a.prioridad);
    const prioridadB = ordenPrioridadProyecto(b.prioridad);

    if (prioridadA !== prioridadB) return prioridadA - prioridadB;

    return String(a.nombreProyecto).localeCompare(
      String(b.nombreProyecto),
      "es",
      { sensitivity: "base" }
    );
  });

  return respuestaJSON({
    ok: true,
    accion: "proyectos",
    totalRegistros: datos.length,
    datos: datos
  });
}

function normalizarAvanceProyecto(valor, valorMostrado) {
  const mostrado = String(valorMostrado || "").trim();
  let numero;

  if (mostrado.includes("%")) {
    numero = Number(
      mostrado
        .replace("%", "")
        .replace(/\s/g, "")
        .replace(",", ".")
    );
  } else {
    numero = Number(valor);
  }

  if (!Number.isFinite(numero)) return 0;

  return Math.min(100, Math.max(0, Math.round(numero * 100) / 100));
}

function ordenPrioridadProyecto(prioridad) {
  const texto = String(prioridad || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const orden = {
    critica: 1,
    alta: 2,
    media: 3,
    baja: 4
  };

  return orden[texto] || 99;
}

function consultarDocumentos(params) {
  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.DOCUMENTOS);

  if (!hoja) {
    throw new Error('No existe la hoja "DOCUMENTOS".');
  }

  if (hoja.getLastRow() < 2) {
    return respuestaJSON({
      ok: true,
      accion: "documentos",
      totalRegistros: 0,
      datos: []
    });
  }

  const valores = hoja.getDataRange().getValues();
  const encabezados = valores.shift().map(normalizarEncabezadoDocumento);
  const columnas = {};

  encabezados.forEach((encabezado, indice) => {
    columnas[encabezado] = indice;
  });

  const requeridos = [
    "ID_DOCUMENTO",
    "MINA",
    "SECCION",
    "CATEGORIA",
    "TITULO",
    "FILE_ID_DRIVE",
    "TIPO_ARCHIVO",
    "VERSION",
    "FECHA_ACTUALIZACION",
    "VIGENTE",
    "ORDEN"
  ];

  const faltantes = requeridos.filter(nombre => columnas[nombre] === undefined);

  if (faltantes.length) {
    throw new Error(
      "Faltan encabezados en DOCUMENTOS: " + faltantes.join(", ") + "."
    );
  }

  const filtroMina = String(params.mina || "").trim();
  const filtroSeccion = String(params.seccion || "").trim();
  const filtroCategoria = String(params.categoria || "").trim();
  const incluirNoVigentes =
    String(params.incluir_no_vigentes || "").trim().toLowerCase() === "si";

  const datos = [];

  valores.forEach(fila => {
    const idDocumento = valorDocumento(fila, columnas, "ID_DOCUMENTO");
    const mina = valorDocumento(fila, columnas, "MINA");
    const seccion = valorDocumento(fila, columnas, "SECCION");
    const categoria = valorDocumento(fila, columnas, "CATEGORIA");
    const titulo = valorDocumento(fila, columnas, "TITULO");
    const fileId = extraerIdDrive(
      valorDocumento(fila, columnas, "FILE_ID_DRIVE")
    );
    const tipoArchivo = valorDocumento(
      fila,
      columnas,
      "TIPO_ARCHIVO"
    ).toUpperCase();
    const vigente = esValorVigente(
      valorDocumento(fila, columnas, "VIGENTE")
    );

    if (!idDocumento && !titulo && !fileId) return;
    if (!fileId) return;
    if (!incluirNoVigentes && !vigente) return;
    if (filtroMina && !textosDocumentoIguales(mina, filtroMina)) return;
    if (
      filtroSeccion &&
      !textosDocumentoIguales(seccion, filtroSeccion)
    ) return;
    if (
      filtroCategoria &&
      !textosDocumentoIguales(categoria, filtroCategoria)
    ) return;

    datos.push({
      idDocumento: idDocumento,
      mina: mina,
      seccion: seccion,
      categoria: categoria,
      titulo: titulo || idDocumento,
      fileIdDrive: fileId,
      tipoArchivo: tipoArchivo,
      version: valorDocumento(fila, columnas, "VERSION"),
      fechaActualizacion: formatearFechaDocumento(
        fila[columnas.FECHA_ACTUALIZACION]
      ),
      vigente: vigente,
      orden: Number(valorDocumento(fila, columnas, "ORDEN")) || 0,
      urlVista: "https://drive.google.com/file/d/" + fileId + "/view",
      urlPreview: "https://drive.google.com/file/d/" + fileId + "/preview",
      urlMiniatura:
        "https://drive.google.com/thumbnail?id=" +
        encodeURIComponent(fileId) +
        "&sz=w1200"
    });
  });

  datos.sort((a, b) => {
    if (a.orden !== b.orden) return a.orden - b.orden;
    return String(a.titulo).localeCompare(String(b.titulo), "es", {
      sensitivity: "base"
    });
  });

  return respuestaJSON({
    ok: true,
    accion: "documentos",
    totalRegistros: datos.length,
    datos: datos
  });
}

function normalizarEncabezadoDocumento(valor) {
  return String(valor || "")
    .trim()
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "_");
}

function valorDocumento(fila, columnas, nombre) {
  const indice = columnas[nombre];
  if (indice === undefined) return "";
  return String(fila[indice] ?? "").trim();
}

function extraerIdDrive(valor) {
  const texto = String(valor || "").trim();
  if (!texto) return "";

  const coincidenciaRuta = texto.match(/\/d\/([^/?#]+)/i);
  if (coincidenciaRuta) return coincidenciaRuta[1];

  const coincidenciaCarpeta = texto.match(/\/folders\/([^/?#]+)/i);
  if (coincidenciaCarpeta) return coincidenciaCarpeta[1];

  const coincidenciaParametro = texto.match(/[?&]id=([^&#]+)/i);
  if (coincidenciaParametro) return coincidenciaParametro[1];

  return texto;
}

function esValorVigente(valor) {
  const texto = String(valor || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return ["si", "true", "1", "x", "vigente"].includes(texto);
}

function textosDocumentoIguales(valorA, valorB) {
  const normalizar = valor => String(valor || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return normalizar(valorA) === normalizar(valorB);
}

function formatearFechaDocumento(valor) {
  if (valor instanceof Date && !isNaN(valor.getTime())) {
    return Utilities.formatDate(
      valor,
      Session.getScriptTimeZone(),
      "yyyy-MM-dd"
    );
  }

  return String(valor ?? "").trim();
}

function consultarBarrenacion(params) {
  const filtros = validarFiltrosConsulta(params);

  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.BARRENACION);

  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaConsultaVacia(
      "barrenacion",
      filtros.mina,
      filtros.desdeTexto,
      filtros.hastaTexto
    );
  }

  const valores = hoja
    .getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn())
    .getValues();

  const datos = [];

  valores.forEach(fila => {
    const fechaFila = normalizarFechaHoja(fila[1]);
    const minaFila = String(fila[2] || "").trim();

    if (!fechaFila) return;
    if (minaFila !== filtros.mina) return;
    if (fechaFila < filtros.desde || fechaFila > filtros.hasta) return;

    datos.push({
      idReporte: fila[0] || "",
      fecha: formatearFecha(fechaFila),
      mina: minaFila,
      turno: fila[3] || "",
      responsable: fila[4] || "",
      obra: fila[5] || "",
      tipoTrabajo: fila[6] || "",
      tipoObra: fila[6] || "",
      detalleTrabajo: fila[7] || "",
      clasificacionAvance: fila[8] || "",
      metrosLineales: numeroSeguro(fila[9]),
      m3: numeroSeguro(fila[10]),
      material: fila[11] || ""
    });
  });

  ordenarPorFecha(datos);

  return respuestaJSON({
    ok: true,
    accion: "barrenacion",
    mina: filtros.mina,
    desde: filtros.desdeTexto,
    hasta: filtros.hastaTexto,
    totalRegistros: datos.length,
    datos: datos
  });
}

function consultarPerforacionDisparos(params) {
  const filtros = validarFiltrosConsulta(params);
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.PERFORACION_DISPAROS);
  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaConsultaVacia("perforacion_disparos", filtros.mina, filtros.desdeTexto, filtros.hastaTexto);
  }

  const valores = hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues();
  const datos = [];
  valores.forEach(fila => {
    const fechaFila = normalizarFechaHoja(fila[1]);
    const minaFila = String(fila[2] || "").trim();
    if (!fechaFila || minaFila !== filtros.mina || fechaFila < filtros.desde || fechaFila > filtros.hasta) return;
    datos.push({
      idReporte: fila[0] || "", fecha: formatearFecha(fechaFila), mina: minaFila, periodo: fila[3] || "",
      responsable: fila[4] || "", perforista: fila[5] || "", lugar: fila[6] || "", tipoObra: fila[7] || "",
      detalleTrabajo: fila[8] || "", clasificacionAvance: fila[9] || "", material: fila[10] || "",
      barrenosDados: numeroSeguro(fila[11]), barrenosPegados: numeroSeguro(fila[12]),
      bombillosPza: numeroSeguro(fila[13]), nonelPza: numeroSeguro(fila[14]),
      anfoKg: numeroSeguro(fila[15]), cordonM: numeroSeguro(fila[16]), canuelaPza: numeroSeguro(fila[17]),
      metrosLineales: numeroSeguro(fila[18]), m3: numeroSeguro(fila[19])
    });
  });
  ordenarPorFecha(datos);
  return respuestaJSON({
    ok: true, accion: "perforacion_disparos", mina: filtros.mina,
    desde: filtros.desdeTexto, hasta: filtros.hastaTexto, totalRegistros: datos.length, datos: datos
  });
}

function consultarAvanceTopografico(params) {
  const filtros = validarFiltrosConsulta(params);
  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hojaTopografia = ss.getSheetByName(HOJAS.MEDICION_TOPOGRAFICA);

  if (!hojaTopografia) {
    throw new Error('No existe la hoja "' + HOJAS.MEDICION_TOPOGRAFICA + '".');
  }

  const columnas = obtenerColumnasTopografia_(hojaTopografia);
  const oficiales = [];
  const periodosOficiales = {};
  const advertencias = [];

  if (hojaTopografia.getLastRow() >= 2) {
    const valores = hojaTopografia
      .getRange(2, 1, hojaTopografia.getLastRow() - 1, hojaTopografia.getLastColumn())
      .getValues();

    valores.forEach((fila, indiceFila) => {
      if (!esValorVigente(fila[columnas.ACTIVO])) return;

      const mina = String(fila[columnas.MINA] || "").trim();
      if (!textosDocumentoIguales(mina, filtros.mina)) return;

      const fechaInicio = normalizarFechaHoja(fila[columnas.FECHA_INICIO]);
      const fechaFin = normalizarFechaHoja(fila[columnas.FECHA_FIN]);
      const fechaMedicion = normalizarFechaHoja(fila[columnas.FECHA_MEDICION]);

      if (!fechaInicio || !fechaFin || fechaInicio > fechaFin) {
        advertencias.push("Fila " + (indiceFila + 2) + ": periodo topográfico inválido.");
        return;
      }

      const clavePeriodo = clavePeriodoTopografico_(fechaInicio, fechaFin);
      periodosOficiales[clavePeriodo] = true;

      // La medición completa se reconoce en su fecha de cierre. Así no se divide
      // una cifra oficial semanal entre filtros parciales ni entre dos meses.
      if (fechaFin < filtros.desde || fechaFin > filtros.hasta) return;

      const tipoTrabajo = String(fila[columnas.TIPO_TRABAJO] || "").trim();
      const detalleTrabajo = String(fila[columnas.DETALLE_TRABAJO] || "").trim();
      const material = String(fila[columnas.MATERIAL] || "").trim();

      oficiales.push({
        idReporte: String(fila[columnas.ID_MEDICION] || "").trim(),
        idMedicion: String(fila[columnas.ID_MEDICION] || "").trim(),
        fecha: formatearFecha(fechaFin),
        fechaInicio: formatearFecha(fechaInicio),
        fechaFin: formatearFecha(fechaFin),
        fechaMedicion: fechaMedicion ? formatearFecha(fechaMedicion) : "",
        periodoInicio: formatearFecha(fechaInicio),
        periodoFin: formatearFecha(fechaFin),
        periodoEtiqueta: etiquetaPeriodoTopografico_(fechaInicio, fechaFin),
        tipoCierre: String(fila[columnas.TIPO_CIERRE] || "").trim(),
        fuente: "TOPOGRAFIA",
        mina: mina,
        turno: "",
        responsable: String(fila[columnas.RESPONSABLE] || "").trim(),
        obra: String(fila[columnas.LUGAR] || "").trim(),
        tipoTrabajo: tipoTrabajo,
        tipoObra: tipoTrabajo,
        detalleTrabajo: detalleTrabajo,
        clasificacionAvance: clasificacionTopografica_(tipoTrabajo, detalleTrabajo, material),
        metrosLineales: numeroSeguro(fila[columnas.METROS_LINEALES]),
        m3: numeroSeguro(fila[columnas.M3]),
        material: material,
        observaciones: String(fila[columnas.OBSERVACIONES] || "").trim()
      });
    });
  }

  const hoy = normalizarFechaHoja(new Date());
  const periodoAbierto = obtenerPeriodoTopograficoAbierto_(filtros.mina, hoy);
  const provisionales = consultarBarrenacionProvisional_(
    ss,
    filtros,
    periodoAbierto,
    periodosOficiales
  );
  const periodosPendientes = listarPeriodosTopograficosPendientes_(
    filtros,
    hoy,
    periodosOficiales
  );
  const datos = oficiales.concat(provisionales);

  ordenarPorFecha(datos);

  return respuestaJSON({
    ok: true,
    accion: "avance_topografico",
    mina: filtros.mina,
    desde: filtros.desdeTexto,
    hasta: filtros.hastaTexto,
    totalRegistros: datos.length,
    totalOficiales: oficiales.length,
    totalProvisionales: provisionales.length,
    periodoAbierto: {
      inicio: formatearFecha(periodoAbierto.inicio),
      finProgramado: formatearFecha(periodoAbierto.fin),
      tipoCierre: periodoAbierto.tipoCierre
    },
    periodosPendientes: periodosPendientes,
    advertencias: advertencias,
    datos: datos
  });
}

function obtenerColumnasTopografia_(hoja) {
  const encabezados = hoja
    .getRange(1, 1, 1, hoja.getLastColumn())
    .getValues()[0]
    .map(normalizarEncabezadoDocumento);
  const columnas = {};

  encabezados.forEach((encabezado, indice) => {
    columnas[encabezado] = indice;
  });

  ENCABEZADOS.MEDICION_TOPOGRAFICA_SEMANAL.forEach(encabezado => {
    if (columnas[encabezado] === undefined) {
      throw new Error(
        'Falta la columna "' + encabezado + '" en la hoja "' +
        HOJAS.MEDICION_TOPOGRAFICA + '".'
      );
    }
  });

  return columnas;
}

function consultarBarrenacionProvisional_(ss, filtros, periodoAbierto, periodosOficiales) {
  const hoja = ss.getSheetByName(HOJAS.BARRENACION);
  if (!hoja || hoja.getLastRow() < 2) return [];

  const hoy = normalizarFechaHoja(new Date());
  const hastaConsulta = filtros.hasta < hoy ? filtros.hasta : hoy;
  if (filtros.desde > hastaConsulta) return [];

  const valores = hoja
    .getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn())
    .getValues();
  const datos = [];

  valores.forEach(fila => {
    const fechaFila = normalizarFechaHoja(fila[1]);
    const minaFila = String(fila[2] || "").trim();

    if (!fechaFila || !textosDocumentoIguales(minaFila, filtros.mina)) return;
    if (fechaFila < filtros.desde || fechaFila > hastaConsulta) return;

    // Cada avance diario pertenece a su periodo topográfico real.
    // Si ese periodo ya tiene cierre oficial, no se duplica. Si todavía
    // está pendiente (aunque ya haya cerrado), se conserva como provisional.
    let finPeriodo = normalizarFechaHoja(fechaFila);
    while (!esFechaCorteTopografico_(finPeriodo, filtros.mina)) {
      finPeriodo = sumarDiasTopografia_(finPeriodo, 1);
    }

    const inicioPeriodo = obtenerInicioPeriodoTopografico_(finPeriodo, filtros.mina);
    const clavePeriodo = clavePeriodoTopografico_(inicioPeriodo, finPeriodo);
    if (periodosOficiales[clavePeriodo]) return;

    datos.push({
      idReporte: fila[0] || "",
      fecha: formatearFecha(fechaFila),
      fechaInicio: formatearFecha(inicioPeriodo),
      fechaFin: formatearFecha(finPeriodo),
      fechaMedicion: "",
      periodoInicio: formatearFecha(inicioPeriodo),
      periodoFin: formatearFecha(finPeriodo),
      periodoEtiqueta: etiquetaPeriodoTopografico_(inicioPeriodo, finPeriodo),
      tipoCierre: esFinDeMesTopografico_(finPeriodo) ? "MENSUAL" : "SEMANAL",
      fuente: "REPORTE_MINA",
      mina: minaFila,
      turno: fila[3] || "",
      responsable: fila[4] || "",
      obra: fila[5] || "",
      tipoTrabajo: fila[6] || "",
      tipoObra: fila[6] || "",
      detalleTrabajo: fila[7] || "",
      clasificacionAvance: fila[8] || "",
      metrosLineales: numeroSeguro(fila[9]),
      m3: numeroSeguro(fila[10]),
      material: fila[11] || "",
      observaciones: "Provisional hasta cierre topográfico oficial."
    });
  });

  return datos;
}

function listarPeriodosTopograficosPendientes_(filtros, hoy, periodosOficiales) {
  const pendientes = [];
  const ultimoDiaCerrado = sumarDiasTopografia_(hoy, -1);
  const limite = filtros.hasta < ultimoDiaCerrado ? filtros.hasta : ultimoDiaCerrado;

  if (limite < filtros.desde) return pendientes;

  let fecha = normalizarFechaHoja(filtros.desde);
  while (fecha <= limite) {
    if (esFechaCorteTopografico_(fecha, filtros.mina)) {
      const inicio = obtenerInicioPeriodoTopografico_(fecha, filtros.mina);
      const clave = clavePeriodoTopografico_(inicio, fecha);

      if (!periodosOficiales[clave]) {
        pendientes.push({
          inicio: formatearFecha(inicio),
          fin: formatearFecha(fecha),
          tipoCierre: esFinDeMesTopografico_(fecha) ? "MENSUAL" : "SEMANAL"
        });
      }
    }
    fecha = sumarDiasTopografia_(fecha, 1);
  }

  return pendientes;
}

function obtenerPeriodoTopograficoAbierto_(mina, hoy) {
  let corteAnterior = sumarDiasTopografia_(hoy, -1);
  while (!esFechaCorteTopografico_(corteAnterior, mina)) {
    corteAnterior = sumarDiasTopografia_(corteAnterior, -1);
  }

  const inicio = sumarDiasTopografia_(corteAnterior, 1);
  let fin = normalizarFechaHoja(hoy);
  while (!esFechaCorteTopografico_(fin, mina)) {
    fin = sumarDiasTopografia_(fin, 1);
  }

  return {
    inicio: inicio,
    fin: fin,
    tipoCierre: esFinDeMesTopografico_(fin) ? "MENSUAL" : "SEMANAL"
  };
}

function obtenerInicioPeriodoTopografico_(fechaFin, mina) {
  let corteAnterior = sumarDiasTopografia_(fechaFin, -1);
  while (!esFechaCorteTopografico_(corteAnterior, mina)) {
    corteAnterior = sumarDiasTopografia_(corteAnterior, -1);
  }
  return sumarDiasTopografia_(corteAnterior, 1);
}

function esFechaCorteTopografico_(fecha, mina) {
  if (esFinDeMesTopografico_(fecha)) return true;

  const minaNormalizada = normalizarEncabezadoDocumento(mina);
  const diaCierre = minaNormalizada === "SANTA_MARIA" ? 2 :
    minaNormalizada === "UNIFICACION/HALLAZGO" ? 1 : null;

  if (diaCierre === null) {
    throw new Error("No hay calendario topográfico configurado para la mina " + mina + ".");
  }

  return fecha.getDay() === diaCierre;
}

function esFinDeMesTopografico_(fecha) {
  const siguiente = sumarDiasTopografia_(fecha, 1);
  return siguiente.getMonth() !== fecha.getMonth();
}

function sumarDiasTopografia_(fecha, dias) {
  return new Date(
    fecha.getFullYear(),
    fecha.getMonth(),
    fecha.getDate() + dias,
    0,
    0,
    0,
    0
  );
}

function clavePeriodoTopografico_(inicio, fin) {
  return formatearFecha(inicio) + "|" + formatearFecha(fin);
}

function etiquetaPeriodoTopografico_(inicio, fin) {
  return formatearFecha(inicio) + " a " + formatearFecha(fin);
}

function clasificacionTopografica_(tipoTrabajo, detalleTrabajo, material) {
  const tipo = normalizarEncabezadoDocumento(tipoTrabajo);
  const detalle = normalizarEncabezadoDocumento(detalleTrabajo);
  const materialNormalizado = normalizarEncabezadoDocumento(material);

  if (tipo === "CUELE" && ["CONTRA-POZO", "CONTRAPOZO"].includes(detalle)) {
    if (materialNormalizado === "MINERAL") return "Exploración";
    if (materialNormalizado === "TEPETATE") return "Preparación";
  }

  return String(detalleTrabajo || "").trim();
}

function consultarEquipos(params) {
  const filtros = validarFiltrosConsulta(params);

  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.EQUIPOS);

  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaConsultaVacia(
      "equipos",
      filtros.mina,
      filtros.desdeTexto,
      filtros.hastaTexto
    );
  }

  const valores = hoja
    .getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn())
    .getValues();

  const datos = [];

  valores.forEach(fila => {
    /*
      A ID_REPORTE
      B FECHA
      C MINA
      D TURNO
      E RESPONSABLE
      F EQUIPO
      G ESTADO
      H MOTIVO
      I COMENTARIOS
    */

    const fechaFila = normalizarFechaHoja(fila[1]);
    const minaFila = String(fila[2] || "").trim();

    if (!fechaFila) return;
    if (minaFila !== filtros.mina) return;
    if (fechaFila < filtros.desde || fechaFila > filtros.hasta) return;

    datos.push({
      idReporte: fila[0] || "",
      fecha: formatearFecha(fechaFila),
      mina: minaFila,
      turno: fila[3] || "",
      responsable: fila[4] || "",
      equipo: fila[5] || "",
      familiaEquipo: fila[6] || "",
      estadoTecnico: fila[7] || "",
      estado: fila[7] || "",
      horasOperadas: numeroSeguro(fila[8]),
      motivoNoOperacion: fila[9] || "",
      motivo: fila[9] || "",
      tipoFalla: fila[10] || "",
      comentarios: fila[11] || ""
    });
  });

  ordenarPorFecha(datos);

  return respuestaJSON({
    ok: true,
    accion: "equipos",
    mina: filtros.mina,
    desde: filtros.desdeTexto,
    hasta: filtros.hastaTexto,
    totalRegistros: datos.length,
    datos: datos
  });
}


function consultarAcarreoPlanta(params) {
  const filtros = validarFiltrosConsulta(params);

  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.ACARREO_PLANTA);

  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaConsultaVacia(
      "acarreo_planta",
      filtros.mina,
      filtros.desdeTexto,
      filtros.hastaTexto
    );
  }

  const valores = hoja
    .getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn())
    .getValues();

  const datos = [];

  valores.forEach(fila => {
    const fechaFila = normalizarFechaHoja(fila[1]);
    const minaFila = String(fila[2] || "").trim();

    if (!fechaFila) return;
    if (minaFila !== filtros.mina) return;
    if (fechaFila < filtros.desde || fechaFila > filtros.hasta) return;

    datos.push({
      idReporte: fila[0] || "",
      fecha: formatearFecha(fechaFila),
      mina: minaFila,
      turno: fila[3] || "",
      responsable: fila[4] || "",
      tonelaje: numeroSeguro(fila[5]),
      procedencia: fila[6] || ""
    });
  });

  ordenarPorFecha(datos);

  return respuestaJSON({
    ok: true,
    accion: "acarreo_planta",
    mina: filtros.mina,
    desde: filtros.desdeTexto,
    hasta: filtros.hastaTexto,
    totalRegistros: datos.length,
    datos: datos
  });
}

function consultarStopeMate(params) {
  const filtros = validarFiltrosConsulta(params);

  if (filtros.mina !== "Santa Maria") {
    return respuestaConsultaVacia(
      "stopemate",
      filtros.mina,
      filtros.desdeTexto,
      filtros.hastaTexto
    );
  }

  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.STOPEMATE);

  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaConsultaVacia(
      "stopemate",
      filtros.mina,
      filtros.desdeTexto,
      filtros.hastaTexto
    );
  }

  const valores = hoja
    .getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn())
    .getValues();

  const datos = [];

  valores.forEach(fila => {
    const fechaFila = normalizarFechaHoja(fila[1]);
    const minaFila = String(fila[2] || "").trim();

    if (!fechaFila) return;
    if (minaFila !== filtros.mina) return;
    if (fechaFila < filtros.desde || fechaFila > filtros.hasta) return;

    datos.push({
      idReporte: fila[0] || "",
      fecha: formatearFecha(fechaFila),
      mina: minaFila,
      turno: fila[3] || "",
      responsable: fila[4] || "",
      equipo: fila[5] || "",
      lugar: fila[6] || "",
      metrosTurno: numeroSeguro(fila[7]),
      metrosDia: numeroSeguro(fila[7])
    });
  });

  ordenarPorFecha(datos);

  return respuestaJSON({
    ok: true,
    accion: "stopemate",
    mina: filtros.mina,
    desde: filtros.desdeTexto,
    hasta: filtros.hastaTexto,
    totalRegistros: datos.length,
    datos: datos
  });
}

function consultarBarrenoServicio(params) {
  const filtros = validarFiltrosConsulta(params);

  if (filtros.mina !== "Santa Maria") {
    return respuestaConsultaVacia(
      "barreno_servicio",
      filtros.mina,
      filtros.desdeTexto,
      filtros.hastaTexto
    );
  }

  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.BARRENO_SERVICIO);

  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaConsultaVacia(
      "barreno_servicio",
      filtros.mina,
      filtros.desdeTexto,
      filtros.hastaTexto
    );
  }

  const valores = hoja
    .getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn())
    .getValues();

  const datos = [];

  valores.forEach(fila => {
    const fechaFila = normalizarFechaHoja(fila[1]);
    const minaFila = String(fila[2] || "").trim();

    if (!fechaFila) return;
    if (minaFila !== filtros.mina) return;
    if (fechaFila < filtros.desde || fechaFila > filtros.hasta) return;

    datos.push({
      idReporte: fila[0] || "",
      fecha: formatearFecha(fechaFila),
      mina: minaFila,
      turno: fila[3] || "",
      responsable: fila[4] || "",
      metrosTurno: numeroSeguro(fila[5])
    });
  });

  ordenarPorFecha(datos);

  return respuestaJSON({
    ok: true,
    accion: "barreno_servicio",
    mina: filtros.mina,
    desde: filtros.desdeTexto,
    hasta: filtros.hastaTexto,
    totalRegistros: datos.length,
    datos: datos
  });
}



function consultarCatalogos() {
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.CATALOGOS);
  if (!hoja) throw new Error('No existe la hoja "CATALOGOS".');
  if (hoja.getLastRow() < 2) return respuestaJSON({ ok: true, accion: "catalogos", totalRegistros: 0, datos: [] });
  const valores = hoja.getDataRange().getDisplayValues();
  const encabezados = valores.shift().map(normalizarEncabezadoDocumento);
  const indice = {};
  encabezados.forEach((nombre, i) => indice[nombre] = i);
  const datos = valores.map(fila => ({
    tipoCatalogo: fila[indice.TIPO_CATALOGO] || "",
    mina: fila[indice.MINA] || "",
    nombre: fila[indice.NOMBRE] || "",
    grupo: fila[indice.GRUPO] || "",
    valor: fila[indice.VALOR] || "",
    unidad: fila[indice.UNIDAD] || "",
    activo: esValorVigente(fila[indice.ACTIVO])
  })).filter(item => item.activo && item.tipoCatalogo && item.nombre);
  return respuestaJSON({ ok: true, accion: "catalogos", totalRegistros: datos.length, datos: datos });
}

function consultarMovimientoMaterial(params) {
  const filtros = validarFiltrosConsulta(params);
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.MOVIMIENTO_MATERIAL);
  if (!hoja || hoja.getLastRow() < 2) return respuestaConsultaVacia("movimiento_material", filtros.mina, filtros.desdeTexto, filtros.hastaTexto);
  const datos = [];
  hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues().forEach(fila => {
    const fecha = normalizarFechaHoja(fila[1]);
    if (!fecha || String(fila[2]).trim() !== filtros.mina || fecha < filtros.desde || fecha > filtros.hasta) return;
    datos.push({ idReporte: fila[0] || "", fecha: formatearFecha(fecha), mina: fila[2] || "", turno: fila[3] || "", responsable: fila[4] || "", equipo: fila[5] || "", familiaEquipo: fila[6] || "", tipoConteo: fila[7] || "", cantidad: numeroSeguro(fila[8]), procedencia: fila[9] || "", destino: fila[10] || "", material: fila[11] || "", capacidadYd3: numeroSeguro(fila[12]), densidadTM3: numeroSeguro(fila[13]), factorLlenado: numeroSeguro(fila[14]), volumenM3: numeroSeguro(fila[15]), tonelajeEstimado: numeroSeguro(fila[16]) });
  });
  ordenarPorFecha(datos);
  return respuestaJSON({ ok: true, accion: "movimiento_material", mina: filtros.mina, desde: filtros.desdeTexto, hasta: filtros.hastaTexto, totalRegistros: datos.length, datos: datos });
}

function consultarPlanSemanal(params) {
  const mina = String(params.mina || "").trim();
  const fechaTexto = String(params.fecha || "").trim();
  if (!mina || !fechaTexto) throw new Error("Para consultar el plan se requieren mina y fecha.");
  const fechaObjetivo = fechaDesdeTexto(fechaTexto);
  if (!fechaObjetivo) throw new Error("La fecha del plan no es válida.");
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.PLAN_SEMANAL);
  if (!hoja || hoja.getLastRow() < 2) return respuestaJSON({ ok: true, accion: "plan_semanal", mina: mina, fecha: fechaTexto, totalRegistros: 0, datos: [] });
  const datos = obtenerPlanesSemanales(hoja, mina, fechaTexto);
  return respuestaJSON({ ok: true, accion: "plan_semanal", mina: mina, fecha: fechaTexto, totalRegistros: datos.length, datos: datos });
}

function consultarProgramacionSemanal(params) {
  const mina = String(params.mina || "").trim();
  const semanaTexto = String(params.semana_inicio || "").trim();
  const semanaInicio = fechaDesdeTexto(semanaTexto);
  if (!semanaInicio || semanaInicio.getDay() !== 1) {
    throw new Error("SEMANA_INICIO debe ser una fecha válida correspondiente a un lunes.");
  }

  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.PLAN_SEMANAL);
  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaJSON({
      ok: true,
      accion: "programacion_semanal",
      mina: mina,
      semanaInicio: semanaTexto,
      totalRegistros: 0,
      datos: []
    });
  }

  const datos = [];
  for (let desplazamiento = 0; desplazamiento < 7; desplazamiento += 1) {
    const fecha = new Date(semanaInicio.getFullYear(), semanaInicio.getMonth(), semanaInicio.getDate() + desplazamiento);
    if (mina) {
      obtenerPlanesSemanales(hoja, mina, formatearFecha(fecha)).forEach(item => datos.push(item));
      continue;
    }

    ["Santa Maria", "Unificación/Hallazgo"].forEach(nombreMina => {
      obtenerPlanesSemanales(hoja, nombreMina, formatearFecha(fecha)).forEach(item => datos.push(item));
    });
  }

  datos.sort((a, b) => {
    const fechaA = String(a.fecha || "");
    const fechaB = String(b.fecha || "");
    if (fechaA !== fechaB) return fechaA.localeCompare(fechaB);
    const prioridad = { CRITICA: 0, ALTA: 1, MEDIA: 2, BAJA: 3 };
    const prioridadA = prioridad[normalizarEncabezadoDocumento(a.prioridad)] ?? 9;
    const prioridadB = prioridad[normalizarEncabezadoDocumento(b.prioridad)] ?? 9;
    if (prioridadA !== prioridadB) return prioridadA - prioridadB;
    return String(a.lugar || "").localeCompare(String(b.lugar || ""), "es");
  });

  const semanaFin = new Date(semanaInicio.getFullYear(), semanaInicio.getMonth(), semanaInicio.getDate() + 6);
  enriquecerProgramacionConResultados(ss, datos, semanaInicio, semanaFin, mina);

  return respuestaJSON({
    ok: true,
    accion: "programacion_semanal",
    mina: mina,
    semanaInicio: semanaTexto,
    totalRegistros: datos.length,
    datos: datos
  });
}

function obtenerBaseProyectos_() {
  const valorConfigurado = String(
    PropertiesService.getScriptProperties().getProperty(
      PROPIEDADES_SCRIPT.ID_BD_PROYECTOS
    ) || ""
  ).trim();

  if (!valorConfigurado) {
    throw new Error(
      'Falta configurar la propiedad de secuencia de comandos "ID_BD_PROYECTOS".'
    );
  }

  const id = extraerIdDrive(valorConfigurado);

  try {
    return operationalSpreadsheet_(id);
  } catch (error) {
    throw new Error(
      "No fue posible abrir la base de proyectos. Verifica el ID y los permisos del archivo."
    );
  }
}

function consultarActividadesProyecto(params) {
  const idProyecto = String(params.id_proyecto || "").trim();

  if (!idProyecto) {
    throw new Error("Se requiere ID_PROYECTO para consultar el cronograma.");
  }

  if (!/^[A-Za-z0-9_-]{1,100}$/.test(idProyecto)) {
    throw new Error("ID_PROYECTO contiene caracteres no permitidos.");
  }

  const ss = obtenerBaseProyectos_();
  const proyecto = obtenerProyectoActivoPorId_(ss, idProyecto);

  if (!proyecto) {
    throw new Error("El proyecto solicitado no existe o está inactivo.");
  }

  const hoja = ss.getSheetByName(idProyecto);

  if (!hoja) {
    throw new Error(
      'No existe la pestaña de actividades "' + idProyecto + '".'
    );
  }

  if (hoja.getLastRow() < 2) {
    return respuestaJSON({
      ok: true,
      accion: "actividades_proyecto",
      proyecto: proyecto,
      totalRegistros: 0,
      datos: []
    });
  }

  const rango = hoja.getDataRange();
  const valores = rango.getValues();
  const valoresMostrados = rango.getDisplayValues();
  const encabezados = valores.shift().map(normalizarEncabezadoDocumento);
  valoresMostrados.shift();
  const columnas = {};

  encabezados.forEach((encabezado, indice) => {
    columnas[encabezado] = indice;
  });

  const requeridos = [
    "ID_ACTIVIDAD",
    "NOMBRE_ACTIVIDAD",
    "TIPO_ACTIVIDAD",
    "RESPONSABLE",
    "FECHA_INICIO",
    "FECHA_FIN_PLAN",
    "INICIO_REAL",
    "FECHA_FIN_REAL",
    "UNIDAD",
    "CANTIDAD_PLAN",
    "CANTIDAD_REAL",
    "PORCENTAJE",
    "ESTADO",
    "PREDECESORA_ID",
    "RESTRICCION",
    "ORDEN",
    "ACTIVO"
  ];

  const faltantes = requeridos.filter(nombre => columnas[nombre] === undefined);

  if (faltantes.length) {
    throw new Error(
      "Faltan encabezados en " + idProyecto + ": " + faltantes.join(", ") + "."
    );
  }

  const datos = [];

  valores.forEach((fila, indiceFila) => {
    const filaMostrada = valoresMostrados[indiceFila] || [];
    const idActividad = formatearIdActividadProyecto_(
      fila[columnas.ID_ACTIVIDAD],
      filaMostrada[columnas.ID_ACTIVIDAD]
    );
    const nombreActividad = valorDocumento(fila, columnas, "NOMBRE_ACTIVIDAD");
    const activo = esValorVigente(valorDocumento(fila, columnas, "ACTIVO"));

    if ((!idActividad && !nombreActividad) || !activo) return;

    datos.push({
      idProyecto: idProyecto,
      idActividad: idActividad,
      claveActividad: idProyecto + "::" + idActividad,
      nombreActividad: nombreActividad || idActividad,
      tipoActividad: valorDocumento(fila, columnas, "TIPO_ACTIVIDAD"),
      responsable: valorDocumento(fila, columnas, "RESPONSABLE"),
      fechaInicio: formatearFechaProyecto_(fila[columnas.FECHA_INICIO]),
      fechaFinPlan: formatearFechaProyecto_(fila[columnas.FECHA_FIN_PLAN]),
      inicioReal: formatearFechaProyecto_(fila[columnas.INICIO_REAL]),
      fechaFinReal: formatearFechaProyecto_(fila[columnas.FECHA_FIN_REAL]),
      unidad: valorDocumento(fila, columnas, "UNIDAD"),
      cantidadPlan: numeroSeguro(fila[columnas.CANTIDAD_PLAN]),
      cantidadReal: numeroSeguro(fila[columnas.CANTIDAD_REAL]),
      porcentaje: normalizarAvanceProyecto(
        fila[columnas.PORCENTAJE],
        valoresMostrados[indiceFila][columnas.PORCENTAJE]
      ),
      estado: valorDocumento(fila, columnas, "ESTADO"),
      predecesoraId: formatearIdActividadProyecto_(
        fila[columnas.PREDECESORA_ID],
        filaMostrada[columnas.PREDECESORA_ID]
      ),
      restriccion: valorDocumento(fila, columnas, "RESTRICCION"),
      orden: Number(fila[columnas.ORDEN]) || 0,
      activo: activo
    });
  });

  datos.sort((a, b) => {
    if (a.orden !== b.orden) return a.orden - b.orden;
    if (a.fechaInicio !== b.fechaInicio) {
      return String(a.fechaInicio || "9999").localeCompare(
        String(b.fechaInicio || "9999")
      );
    }
    return String(a.nombreActividad).localeCompare(
      String(b.nombreActividad),
      "es",
      { sensitivity: "base" }
    );
  });

  return respuestaJSON({
    ok: true,
    accion: "actividades_proyecto",
    proyecto: proyecto,
    totalRegistros: datos.length,
    datos: datos
  });
}

function obtenerProyectoActivoPorId_(ss, idProyecto) {
  const hoja = ss.getSheetByName(HOJAS.PROYECTOS);

  if (!hoja || hoja.getLastRow() < 2) return null;

  const rango = hoja.getDataRange();
  const valores = rango.getValues();
  const encabezados = valores.shift().map(normalizarEncabezadoDocumento);
  const columnas = {};

  encabezados.forEach((encabezado, indice) => {
    columnas[encabezado] = indice;
  });

  const requeridos = [
    "ID_PROYECTO",
    "MINA",
    "NOMBRE_PROYECTO",
    "TIPO",
    "RESPONSABLE",
    "PRIORIDAD",
    "ESTADO",
    "FECHA_INICIO",
    "FECHA_FIN_PLAN",
    "AVANCE_PORCENTAJE",
    "ACTIVO"
  ];

  if (requeridos.some(nombre => columnas[nombre] === undefined)) return null;

  for (let indice = 0; indice < valores.length; indice += 1) {
    const fila = valores[indice];
    const id = valorDocumento(fila, columnas, "ID_PROYECTO");

    if (!textosDocumentoIguales(id, idProyecto)) continue;
    if (!esValorVigente(valorDocumento(fila, columnas, "ACTIVO"))) return null;

    return {
      idProyecto: id,
      mina: valorDocumento(fila, columnas, "MINA"),
      nombreProyecto:
        valorDocumento(fila, columnas, "NOMBRE_PROYECTO") || id,
      tipo: valorDocumento(fila, columnas, "TIPO"),
      responsable: valorDocumento(fila, columnas, "RESPONSABLE"),
      prioridad: valorDocumento(fila, columnas, "PRIORIDAD"),
      estado: valorDocumento(fila, columnas, "ESTADO"),
      fechaInicio: formatearFechaProyecto_(fila[columnas.FECHA_INICIO]),
      fechaFinPlan: formatearFechaProyecto_(fila[columnas.FECHA_FIN_PLAN]),
      avancePorcentaje: normalizarAvanceProyecto(
        fila[columnas.AVANCE_PORCENTAJE],
        rango.getDisplayValues()[indice + 1][columnas.AVANCE_PORCENTAJE]
      )
    };
  }

  return null;
}

function formatearFechaProyecto_(valor) {
  if (valor instanceof Date && !isNaN(valor.getTime())) {
    return Utilities.formatDate(
      valor,
      Session.getScriptTimeZone(),
      "yyyy-MM-dd"
    );
  }

  const texto = String(valor ?? "").trim();
  let coincidencia = texto.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (coincidencia) return texto;

  coincidencia = texto.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!coincidencia) return texto;

  return coincidencia[3] + "-" +
    String(coincidencia[2]).padStart(2, "0") + "-" +
    String(coincidencia[1]).padStart(2, "0");
}

function formatearIdActividadProyecto_(valor, valorMostrado) {
  const textoMostrado = String(valorMostrado ?? "").trim();
  const texto = textoMostrado || String(valor ?? "").trim();

  if (!texto) return "";
  if (/^\d+$/.test(texto)) return texto.padStart(3, "0");

  return texto;
}

function enriquecerProgramacionConResultados(ss, planes, desde, hasta, filtroMina) {
  const registros = obtenerRegistrosOperacionPeriodo(ss, desde, hasta, filtroMina);
  const reportesMina = obtenerReportesMinaPeriodo(ss, desde, hasta, filtroMina);
  const cumplimientos = obtenerCumplimientosPlanPeriodo(ss, desde, hasta, filtroMina);

  planes.forEach(plan => {
    const registrosDia = registros.filter(registro =>
      registro.fecha === plan.fecha && textosDocumentoIguales(registro.mina, plan.mina)
    );
    const operacion = resumirOperacionParaPlan(registrosDia, plan);
    const cantidadReal = operacion ? (plan.unidad === "m" ? operacion.metrosLineales : operacion.m3) : 0;
    const cumplimiento = cumplimientos[String(plan.idPlan || "").trim()] || null;
    const claveReporte = plan.fecha + "|" + normalizarEncabezadoDocumento(plan.mina);

    plan.cantidadReal = Math.round(cantidadReal * 1000) / 1000;
    plan.desviacionCantidad = Math.round((cantidadReal - plan.cantidadProgramada) * 1000) / 1000;
    plan.cumplimientoFisico = plan.cantidadProgramada > 0
      ? Math.round((cantidadReal / plan.cantidadProgramada) * 1000) / 10
      : null;
    plan.tieneReporteMina = Boolean(reportesMina[claveReporte]);
    plan.tieneRegistroCoincidente = Boolean(operacion);
    plan.idsReporteOperativo = operacion ? operacion.idsReporte : [];
    plan.tieneReportePlaneacion = Boolean(cumplimiento);
    plan.pueblesRealizados = cumplimiento ? cumplimiento.pueblesRealizados : null;
    plan.disparosRealizados = cumplimiento ? cumplimiento.disparosRealizados : null;
    plan.comentariosCumplimiento = cumplimiento ? cumplimiento.comentarios : "";
  });
}

function obtenerRegistrosOperacionPeriodo(ss, desde, hasta, filtroMina) {
  const hoja = ss.getSheetByName(HOJAS.BARRENACION);
  const registros = [];
  if (!hoja || hoja.getLastRow() < 2) return registros;

  hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues().forEach(fila => {
    const fecha = normalizarFechaHoja(fila[1]);
    const mina = String(fila[2] || "").trim();
    const lugar = String(fila[5] || "").trim();
    if (!fecha || !lugar || fecha < desde || fecha > hasta) return;
    if (filtroMina && !textosDocumentoIguales(mina, filtroMina)) return;
    registros.push({
      idReporte: String(fila[0] || "").trim(), fecha: formatearFecha(fecha), mina: mina,
      lugar: lugar, tipoTrabajo: String(fila[6] || "").trim(),
      detalleTrabajo: String(fila[7] || "").trim(), clasificacionAvance: String(fila[8] || "").trim(),
      metrosLineales: numeroSeguro(fila[9]) || 0, m3: numeroSeguro(fila[10]) || 0,
      material: String(fila[11] || "").trim()
    });
  });
  return registros;
}

function obtenerReportesMinaPeriodo(ss, desde, hasta, filtroMina) {
  const hoja = ss.getSheetByName(HOJAS.REPORTES);
  const reportes = {};
  if (!hoja || hoja.getLastRow() < 2) return reportes;
  hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues().forEach(fila => {
    const fecha = normalizarFechaHoja(fila[2]);
    const mina = String(fila[3] || "").trim();
    if (!fecha || fecha < desde || fecha > hasta) return;
    if (filtroMina && !textosDocumentoIguales(mina, filtroMina)) return;
    reportes[formatearFecha(fecha) + "|" + normalizarEncabezadoDocumento(mina)] = true;
  });
  return reportes;
}

function obtenerCumplimientosPlanPeriodo(ss, desde, hasta, filtroMina) {
  const hoja = ss.getSheetByName(HOJAS.CUMPLIMIENTO_PUEBLES);
  const cumplimientos = {};
  if (!hoja || hoja.getLastRow() < 2) return cumplimientos;
  const [encabezados, ...filas] = hoja.getDataRange().getValues();
  const columnas = {};
  encabezados.forEach((titulo, indice) => columnas[normalizarEncabezadoDocumento(titulo)] = indice);
  ["ID_PLAN", "FECHA", "MINA", "PUEBLES_REALIZADOS", "DISPAROS_REALIZADOS"].forEach(titulo => {
    if (columnas[titulo] === undefined) throw new Error("Falta la columna " + titulo + " en CUMPLIMIENTO_PUEBLES.");
  });
  filas.forEach(fila => {
    const idPlan = String(fila[columnas.ID_PLAN] || "").trim();
    const fecha = normalizarFechaHoja(fila[columnas.FECHA]);
    const mina = String(fila[columnas.MINA] || "").trim();
    if (!idPlan || !fecha || fecha < desde || fecha > hasta) return;
    if (filtroMina && !textosDocumentoIguales(mina, filtroMina)) return;
    cumplimientos[idPlan] = {
      pueblesRealizados: numeroSeguro(fila[columnas.PUEBLES_REALIZADOS]),
      disparosRealizados: numeroSeguro(fila[columnas.DISPAROS_REALIZADOS]),
      comentarios: columnas.COMENTARIOS === undefined ? "" : String(fila[columnas.COMENTARIOS] || "").trim()
    };
  });
  return cumplimientos;
}

function obtenerPlanesSemanales(hoja, mina, fechaTexto) {
  const [encabezados, ...filas] = hoja.getDataRange().getValues();
  const columnas = {};
  encabezados.forEach((titulo, indice) => columnas[normalizarEncabezadoDocumento(titulo)] = indice);
  ENCABEZADOS.PLAN_SEMANAL.forEach(titulo => {
    if (columnas[titulo] === undefined) throw new Error("Falta la columna " + titulo + " en PLAN_SEMANAL.");
  });
  const ids = {};
  filas.forEach((fila, indice) => {
    const idPlan = String(fila[columnas.ID_PLAN] || "").trim();
    if (!idPlan) return;
    if (ids[idPlan]) throw new Error("ID_PLAN duplicado en PLAN_SEMANAL, filas " + ids[idPlan] + " y " + (indice + 2) + ".");
    ids[idPlan] = indice + 2;
  });
  const claves = {};
  const datos = [];
  filas.forEach((fila, indice) => {
    const fecha = normalizarFechaHoja(fila[columnas.FECHA]);
    const minaFila = String(fila[columnas.MINA] || "").trim();
    if (!fecha || !textosDocumentoIguales(minaFila, mina) || formatearFecha(fecha) !== fechaTexto || !esValorVigente(fila[columnas.ACTIVO])) return;
    const numeroFila = indice + 2;
    const idPlan = String(fila[columnas.ID_PLAN] || "").trim();
    const semanaInicio = normalizarFechaHoja(fila[columnas.SEMANA_INICIO]);
    const lugar = String(fila[columnas.LUGAR] || "").trim();
    const tipoTrabajo = normalizarEncabezadoDocumento(fila[columnas.TIPO_TRABAJO]).replace(/_/g, " ");
    const detalleTrabajo = normalizarEncabezadoDocumento(fila[columnas.DETALLE_TRABAJO]).replace(/_/g, " ");
    const material = normalizarEncabezadoDocumento(fila[columnas.MATERIAL]);
    const cantidadProgramada = numeroSeguro(fila[columnas.CANTIDAD_PROGRAMADA]);
    const pueblesProgramados = numeroSeguro(fila[columnas.PUEBLES_PROGRAMADOS]);
    const unidadTexto = String(fila[columnas.UNIDAD] || "").trim().toLowerCase().replace("³", "3");
    const unidad = unidadTexto === "m" ? "m" : unidadTexto === "m3" ? "m3" : "";
    if (!idPlan) throw new Error("ID_PLAN vacío en PLAN_SEMANAL, fila " + numeroFila + ".");
    if (!semanaInicio || semanaInicio.getDay() !== 1 || fecha < semanaInicio || (fecha - semanaInicio) / 86400000 > 6) {
      throw new Error("SEMANA_INICIO debe ser el lunes correspondiente a FECHA en PLAN_SEMANAL, fila " + numeroFila + ".");
    }
    if (!lugar || !["CUELE", "TUMBE", "DESBORDE"].includes(tipoTrabajo) || !["MINERAL", "TEPETATE"].includes(material)) {
      throw new Error("Revisa LUGAR, TIPO_TRABAJO y MATERIAL en PLAN_SEMANAL, fila " + numeroFila + ".");
    }
    if (tipoTrabajo === "CUELE" && !["EXPLORACION", "DESARROLLO", "PREPARACION", "CONTRA-POZO"].includes(detalleTrabajo)) {
      throw new Error("El cuele requiere un DETALLE_TRABAJO válido en PLAN_SEMANAL, fila " + numeroFila + ".");
    }
    if (tipoTrabajo !== "CUELE" && detalleTrabajo) {
      throw new Error("DETALLE_TRABAJO debe quedar vacío para tumbe o desborde en PLAN_SEMANAL, fila " + numeroFila + ".");
    }
    if ((tipoTrabajo === "CUELE" && unidad !== "m") || (tipoTrabajo !== "CUELE" && unidad !== "m3")) {
      throw new Error("La UNIDAD no corresponde al TIPO_TRABAJO en PLAN_SEMANAL, fila " + numeroFila + ".");
    }
    if (cantidadProgramada === null || cantidadProgramada <= 0 || pueblesProgramados === null || pueblesProgramados < 0 || !Number.isInteger(pueblesProgramados)) {
      throw new Error("CANTIDAD_PROGRAMADA debe ser positiva y PUEBLES_PROGRAMADOS un entero no negativo en PLAN_SEMANAL, fila " + numeroFila + ".");
    }
    const clavePrograma = [claveLugarOperacion(lugar), tipoTrabajo, detalleTrabajo, material].join("|");
    if (claves[clavePrograma]) {
      throw new Error("Hay programación duplicada para el mismo lugar, trabajo, detalle y material en PLAN_SEMANAL, filas " + claves[clavePrograma] + " y " + numeroFila + ". Consolida las cantidades.");
    }
    claves[clavePrograma] = numeroFila;
    datos.push({
      idPlan: idPlan, semanaInicio: formatearFecha(semanaInicio), fecha: formatearFecha(fecha),
      mina: minaFila, idProyecto: fila[columnas.ID_PROYECTO] || "", idActividad: fila[columnas.ID_ACTIVIDAD] || "",
      lugar: lugar, cuadrilla: fila[columnas.CUADRILLA] || "", pueblesProgramados: pueblesProgramados,
      tipoTrabajo: tipoTrabajo, detalleTrabajo: detalleTrabajo, material: material,
      cantidadProgramada: cantidadProgramada, unidad: unidad,
      comentarios: fila[columnas.COMENTARIOS] || "", prioridad: fila[columnas.PRIORIDAD] || ""
    });
  });
  return datos;
}

function consultarPlanProduccionMensual(params) {
  const mina = String(params.mina || "").trim();
  const mes = String(params.mes || "").trim();
  if (!mina || !/^\d{4}-(0[1-9]|1[0-2])$/.test(mes)) throw new Error("Se requieren mina y mes YYYY-MM válidos.");
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.PLAN_PRODUCCION);
  if (!hoja || hoja.getLastRow() < 2) return respuestaJSON({ ok: true, accion: "plan_produccion_mensual", datos: null });
  const [encabezados, ...filas] = hoja.getDataRange().getValues();
  const indices = {};
  encabezados.forEach((titulo, i) => indices[normalizarEncabezadoDocumento(titulo)] = i);
  ENCABEZADOS.PLAN_PRODUCCION_MENSUAL.forEach(titulo => {
    if (indices[titulo] === undefined) throw new Error("Falta la columna " + titulo + " en PLAN_PRODUCCION_MENSUAL.");
  });
  const coincidencias = filas.filter(fila => {
    const valor = fila[indices.MES];
    const mesFila = valor instanceof Date ? formatearFechaDocumento(valor).slice(0, 7) : String(valor || "").trim().slice(0, 7);
    return mesFila === mes && textosDocumentoIguales(fila[indices.MINA], mina);
  });
  if (coincidencias.length > 1) throw new Error("Hay más de un plan para " + mina + " / " + mes + ".");
  const fila = coincidencias[0];
  if (fila && ["TON_PLANTA_PLAN", "METROS_LINEALES_PLAN", "TON_TUMBE_PLAN"].some(campo => {
    const valor = fila[indices[campo]];
    return valor === "" || valor === null || !Number.isFinite(Number(valor)) || Number(valor) < 0;
  })) throw new Error("El plan de " + mina + " / " + mes + " tiene metas incompletas o inválidas.");
  return respuestaJSON({
    ok: true, accion: "plan_produccion_mensual",
    datos: fila ? {
      mes: mes, mina: mina,
      tonPlantaPlan: numeroSeguro(fila[indices.TON_PLANTA_PLAN]),
      metrosLinealesPlan: numeroSeguro(fila[indices.METROS_LINEALES_PLAN]),
      tonTumbePlan: numeroSeguro(fila[indices.TON_TUMBE_PLAN])
    } : null
  });
}

function consultarStockPatio(params) {
  const mina = String(params.mina || "").trim();
  const fechaHasta = fechaDesdeTexto(String(params.hasta || ""));
  if (!mina || !fechaHasta) throw new Error("Se requieren mina y fecha hasta para consultar el stock.");
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.STOCK_PATIO);
  if (!hoja || hoja.getLastRow() < 2) return respuestaJSON({ ok: true, accion: "stock_patio", datos: null });
  let ultimo = null;
  hoja.getRange(2, 1, hoja.getLastRow() - 1, 7).getValues().forEach(fila => {
    const fecha = normalizarFechaHoja(fila[2]);
    if (!fecha || fecha > fechaHasta || !textosDocumentoIguales(fila[3], mina)) return;
    if (!ultimo || fecha >= ultimo.fechaObjeto) ultimo = {
      fechaObjeto: fecha, fecha: formatearFecha(fecha), mina: mina,
      stockPatioTon: numeroSeguro(fila[4]), responsable: fila[5] || "", observaciones: fila[6] || ""
    };
  });
  if (ultimo) delete ultimo.fechaObjeto;
  return respuestaJSON({ ok: true, accion: "stock_patio", datos: ultimo });
}

function consultarDiasReportados(params) {
  const filtros = validarFiltrosConsulta(params);
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.REPORTES);
  const fechas = [];
  if (hoja && hoja.getLastRow() > 1) {
    hoja.getRange(2, 3, hoja.getLastRow() - 1, 2).getValues().forEach(fila => {
      const fecha = normalizarFechaHoja(fila[0]);
      if (fecha && fecha >= filtros.desde && fecha <= filtros.hasta && textosDocumentoIguales(fila[1], filtros.mina)) fechas.push(formatearFecha(fecha));
    });
  }
  return respuestaJSON({ ok: true, accion: "dias_reportados", datos: [...new Set(fechas)].sort() });
}

function verificarCapasIngesta_() {
  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  return [
    HOJAS.INGESTA_REPORTES,
    HOJAS.ALIAS_LUGARES,
    HOJAS.PENDIENTES_INGESTA,
    HOJAS.DICCIONARIO_DATOS
  ].every(nombre => Boolean(ss.getSheetByName(nombre)));
}

function obtenerColumnasHoja_(hoja, requeridos) {
  if (!hoja) throw new Error("La hoja solicitada no existe.");
  const ultimaColumna = Math.max(hoja.getLastColumn(), 1);
  const encabezados = hoja
    .getRange(1, 1, 1, ultimaColumna)
    .getValues()[0]
    .map(normalizarEncabezadoDocumento);
  const columnas = {};
  encabezados.forEach((nombre, indice) => {
    if (nombre) columnas[nombre] = indice;
  });
  (requeridos || []).forEach(nombre => {
    const clave = normalizarEncabezadoDocumento(nombre);
    if (columnas[clave] === undefined) {
      throw new Error('Falta la columna "' + nombre + '" en la hoja "' + hoja.getName() + '".');
    }
  });
  return columnas;
}

function consultarEstadoIngesta(params) {
  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hojaReportes = ss.getSheetByName(HOJAS.REPORTES);
  const hojaIngesta = ss.getSheetByName(HOJAS.INGESTA_REPORTES);
  const hojaPendientes = ss.getSheetByName(HOJAS.PENDIENTES_INGESTA);

  const resumen = {
    totalReportes: 0,
    totalIngesta: hojaIngesta && hojaIngesta.getLastRow() > 1 ? hojaIngesta.getLastRow() - 1 : 0,
    fechaInicial: "",
    fechaFinal: "",
    ultimaFechaPorMina: {
      "Santa Maria": "",
      "Unificación/Hallazgo": ""
    },
    pendientesPorEstado: {},
    pendientesAbiertos: 0
  };

  if (hojaReportes && hojaReportes.getLastRow() > 1) {
    const columnas = obtenerColumnasHoja_(hojaReportes, ["ID_REPORTE", "FECHA", "MINA"]);
    const valores = hojaReportes.getRange(2, 1, hojaReportes.getLastRow() - 1, hojaReportes.getLastColumn()).getValues();
    let fechaInicial = null;
    let fechaFinal = null;
    const ultimas = {};

    valores.forEach(fila => {
      const id = String(fila[columnas.ID_REPORTE] || "").trim();
      const fecha = normalizarFechaHoja(fila[columnas.FECHA]);
      const mina = String(fila[columnas.MINA] || "").trim();
      if (!id || !fecha) return;
      resumen.totalReportes += 1;
      if (!fechaInicial || fecha < fechaInicial) fechaInicial = fecha;
      if (!fechaFinal || fecha > fechaFinal) fechaFinal = fecha;
      if (mina && (!ultimas[mina] || fecha > ultimas[mina])) ultimas[mina] = fecha;
    });

    resumen.fechaInicial = fechaInicial ? formatearFecha(fechaInicial) : "";
    resumen.fechaFinal = fechaFinal ? formatearFecha(fechaFinal) : "";
    Object.keys(resumen.ultimaFechaPorMina).forEach(mina => {
      resumen.ultimaFechaPorMina[mina] = ultimas[mina] ? formatearFecha(ultimas[mina]) : "";
    });
  }

  if (hojaPendientes && hojaPendientes.getLastRow() > 1) {
    const columnas = obtenerColumnasHoja_(hojaPendientes, ["ID_PENDIENTE", "ESTADO"]);
    const valores = hojaPendientes.getRange(2, 1, hojaPendientes.getLastRow() - 1, hojaPendientes.getLastColumn()).getValues();
    valores.forEach(fila => {
      const id = String(fila[columnas.ID_PENDIENTE] || "").trim();
      if (!id) return;
      const estado = String(fila[columnas.ESTADO] || "Pendiente").trim() || "Pendiente";
      resumen.pendientesPorEstado[estado] = (resumen.pendientesPorEstado[estado] || 0) + 1;
      const estadoNormalizado = normalizarEncabezadoDocumento(estado);
      if (["PENDIENTE", "REVISAR"].includes(estadoNormalizado)) resumen.pendientesAbiertos += 1;
    });
  }

  return respuestaJSON({
    ok: true,
    accion: "estado_ingesta",
    versionBackend: VERSION_BACKEND,
    ingestaConfigurada: verificarCapasIngesta_(),
    datos: resumen
  });
}

function consultarPendientesIngesta(params) {
  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.PENDIENTES_INGESTA);
  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaJSON({ ok: true, accion: "pendientes_ingesta", totalRegistros: 0, datos: [] });
  }

  const requeridos = ENCABEZADOS[HOJAS.PENDIENTES_INGESTA];
  const columnas = obtenerColumnasHoja_(hoja, requeridos);
  const minaFiltro = String(params.mina || "").trim();
  const estadoFiltro = String(params.estado || "").trim();
  const confianzaFiltro = String(params.confianza || "").trim();
  const incluirCerrados = String(params.incluir_cerrados || params.incluirCerrados || "").trim().toLowerCase() === "si";
  const desdeTexto = String(params.desde || "").trim();
  const hastaTexto = String(params.hasta || "").trim();
  const desde = desdeTexto ? fechaDesdeTexto(desdeTexto) : null;
  const hasta = hastaTexto ? fechaDesdeTexto(hastaTexto) : null;
  if (desdeTexto && !desde) throw new Error("La fecha DESDE no es válida.");
  if (hastaTexto && !hasta) throw new Error("La fecha HASTA no es válida.");

  const datos = [];
  hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues().forEach(fila => {
    const idPendiente = String(fila[columnas.ID_PENDIENTE] || "").trim();
    if (!idPendiente) return;
    const fecha = normalizarFechaHoja(fila[columnas.FECHA]);
    const mina = String(fila[columnas.MINA] || "").trim();
    const estado = String(fila[columnas.ESTADO] || "Pendiente").trim() || "Pendiente";
    const confianza = String(fila[columnas.CONFIANZA] || "").trim();
    const estadoNormalizado = normalizarEncabezadoDocumento(estado);

    if (minaFiltro && !textosDocumentoIguales(mina, minaFiltro)) return;
    if (estadoFiltro && !textosDocumentoIguales(estado, estadoFiltro)) return;
    if (confianzaFiltro && !textosDocumentoIguales(confianza, confianzaFiltro)) return;
    if (!estadoFiltro && !incluirCerrados && ["RESUELTO", "IGNORADO"].includes(estadoNormalizado)) return;
    if (desde && (!fecha || fecha < desde)) return;
    if (hasta && (!fecha || fecha > hasta)) return;

    datos.push({
      idPendiente: idPendiente,
      fecha: fecha ? formatearFecha(fecha) : "",
      mina: mina,
      hojaDestino: String(fila[columnas.HOJA_DESTINO] || "").trim(),
      lugarReferencia: String(fila[columnas.LUGAR_REFERENCIA] || "").trim(),
      tipoPendiente: String(fila[columnas.TIPO_PENDIENTE] || "").trim(),
      campos: String(fila[columnas.CAMPOS] || "").trim(),
      confianza: confianza,
      estado: estado,
      nota: String(fila[columnas.NOTA] || "").trim()
    });
  });

  datos.sort((a, b) => {
    if (a.fecha !== b.fecha) return b.fecha.localeCompare(a.fecha);
    return a.idPendiente.localeCompare(b.idPendiente, "es");
  });

  return respuestaJSON({
    ok: true,
    accion: "pendientes_ingesta",
    totalRegistros: datos.length,
    datos: datos
  });
}

function consultarAliasLugares(params) {
  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.ALIAS_LUGARES);
  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaJSON({ ok: true, accion: "alias_lugares", totalRegistros: 0, datos: [] });
  }

  const requeridos = ENCABEZADOS[HOJAS.ALIAS_LUGARES];
  const columnas = obtenerColumnasHoja_(hoja, requeridos);
  const minaFiltro = String(params.mina || "").trim();
  const confianzaFiltro = String(params.confianza || "").trim();
  const textoFiltro = normalizarEncabezadoDocumento(params.q || params.texto || "");
  const incluirInactivos = String(params.incluir_inactivos || params.incluirInactivos || "").trim().toLowerCase() === "si";
  const datos = [];

  hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues().forEach(fila => {
    const mina = String(fila[columnas.MINA] || "").trim();
    const aliasOrigen = String(fila[columnas.ALIAS_ORIGEN] || "").trim();
    const lugarCanonico = String(fila[columnas.LUGAR_CANONICO] || "").trim();
    if (!aliasOrigen && !lugarCanonico) return;
    const activo = esValorVigente(fila[columnas.ACTIVO]);
    const confianza = String(fila[columnas.CONFIANZA] || "").trim();

    if (!incluirInactivos && !activo) return;
    if (minaFiltro && !textosDocumentoIguales(mina, minaFiltro)) return;
    if (confianzaFiltro && !textosDocumentoIguales(confianza, confianzaFiltro)) return;
    if (textoFiltro) {
      const bolsa = normalizarEncabezadoDocumento(aliasOrigen + " " + lugarCanonico);
      if (!bolsa.includes(textoFiltro)) return;
    }

    datos.push({
      mina: mina,
      aliasOrigen: aliasOrigen,
      lugarCanonico: lugarCanonico,
      seccionFuente: String(fila[columnas.SECCION_FUENTE] || "").trim(),
      confianza: confianza,
      activo: activo,
      nota: String(fila[columnas.NOTA] || "").trim()
    });
  });

  datos.sort((a, b) => {
    if (a.mina !== b.mina) return a.mina.localeCompare(b.mina, "es");
    if (a.lugarCanonico !== b.lugarCanonico) return a.lugarCanonico.localeCompare(b.lugarCanonico, "es");
    return a.aliasOrigen.localeCompare(b.aliasOrigen, "es");
  });

  return respuestaJSON({
    ok: true,
    accion: "alias_lugares",
    totalRegistros: datos.length,
    datos: datos
  });
}

function consultarConsumoInsumos(params) {
  const filtros = validarFiltrosConsulta(params);
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.CONSUMO_INSUMOS);
  if (!hoja || hoja.getLastRow() < 2) {
    return respuestaConsultaVacia("consumo_insumos", filtros.mina, filtros.desdeTexto, filtros.hastaTexto);
  }
  const [encabezados, ...filas] = hoja.getDataRange().getValues();
  const columnas = {};
  encabezados.forEach((titulo, indice) => columnas[normalizarEncabezadoDocumento(titulo)] = indice);
  ENCABEZADOS.CONSUMO_DE_INSUMOS.forEach(titulo => {
    if (columnas[titulo] === undefined) throw new Error("Falta la columna " + titulo + " en CONSUMO_DE_INSUMOS.");
  });
  const unidades = { DIESEL: "L", EXPLOSIVO: "kg", BROCA: "pza", BARRA: "pza" };
  const datos = [];
  filas.forEach((fila, indice) => {
    const fecha = normalizarFechaHoja(fila[columnas.FECHA]);
    const mina = String(fila[columnas.MINA] || "").trim();
    if (!fecha || !textosDocumentoIguales(mina, filtros.mina) || fecha < filtros.desde || fecha > filtros.hasta) return;
    const tipo = normalizarEncabezadoDocumento(fila[columnas.INSUMO]);
    const insumo = tipo === "DIESEL" ? "DIESEL" : tipo;
    const unidad = normalizarEncabezadoDocumento(fila[columnas.UNIDAD]);
    const cantidad = numeroSeguro(fila[columnas.CANTIDAD]);
    const unidadValida = insumo === "DIESEL" ? ["L", "LITRO", "LITROS"].includes(unidad)
      : insumo === "EXPLOSIVO" ? ["KG", "KILOGRAMO", "KILOGRAMOS"].includes(unidad)
      : ["PZA", "PZAS", "PIEZA", "PIEZAS"].includes(unidad);
    if (!unidades[insumo] || !unidadValida || cantidad === null || cantidad < 0) {
      throw new Error("Revisa INSUMO, CANTIDAD y UNIDAD en CONSUMO_DE_INSUMOS, fila " + (indice + 2) + ".");
    }
    datos.push({
      fecha: formatearFecha(fecha), mina: mina, insumo: insumo, cantidad: cantidad,
      unidad: unidades[insumo], aplicacion: fila[columnas.APLICACION] || "",
      lugar: fila[columnas.LUGAR] || "", responsable: fila[columnas.RESPONSABLE] || "",
      observaciones: fila[columnas.OBSERVACIONES] || ""
    });
  });
  ordenarPorFecha(datos);
  return respuestaJSON({
    ok: true, accion: "consumo_insumos", mina: filtros.mina,
    desde: filtros.desdeTexto, hasta: filtros.hastaTexto,
    totalRegistros: datos.length, datos: datos
  });
}

function consultarMaquinasPierna(params) {
  const filtros = validarFiltrosConsulta(params);
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.MAQUINAS_PIERNA);
  if (!hoja || hoja.getLastRow() < 2) return respuestaConsultaVacia("maquinas_pierna", filtros.mina, filtros.desdeTexto, filtros.hastaTexto);
  const datos = [];
  hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues().forEach(fila => {
    const fecha = normalizarFechaHoja(fila[1]);
    if (!fecha || String(fila[2]).trim() !== filtros.mina || fecha < filtros.desde || fecha > filtros.hasta) return;
    datos.push({ idReporte: fila[0] || "", fecha: formatearFecha(fecha), mina: fila[2] || "", turno: fila[3] || "", responsable: fila[4] || "", totalMaquinas: numeroSeguro(fila[5]), disponiblesTecnicamente: numeroSeguro(fila[6]), programadas: numeroSeguro(fila[7]), pobladas: numeroSeguro(fila[8]), operando: numeroSeguro(fila[8]), comentarios: fila[9] || "" });
  });
  ordenarPorFecha(datos);
  return respuestaJSON({ ok: true, accion: "maquinas_pierna", mina: filtros.mina, desde: filtros.desdeTexto, hasta: filtros.hastaTexto, totalRegistros: datos.length, datos: datos });
}

function consultarBarrenacionExploracion(params) {
  const filtros = validarFiltrosConsulta(params);
  const hoja = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198').getSheetByName(HOJAS.BARRENACION_EXPLORACION);
  if (!hoja || hoja.getLastRow() < 2) return respuestaConsultaVacia("barrenacion_exploracion", filtros.mina, filtros.desdeTexto, filtros.hastaTexto);
  const datos = [];
  hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues().forEach(fila => {
    const fecha = normalizarFechaHoja(fila[2]);
    if (!fecha || String(fila[3]).trim() !== filtros.mina || fecha < filtros.desde || fecha > filtros.hasta) return;
    datos.push({ idReporte: fila[0] || "", fecha: formatearFecha(fecha), mina: fila[3] || "", responsable: fila[4] || "", equipo: fila[5] || "", nombreBarreno: fila[6] || "", metrosBarrenados: numeroSeguro(fila[7]), ubicacion: fila[8] || "", objetivo: fila[9] || "", comentarios: fila[10] || "" });
  });
  ordenarPorFecha(datos);
  return respuestaJSON({ ok: true, accion: "barrenacion_exploracion", mina: filtros.mina, desde: filtros.desdeTexto, hasta: filtros.hastaTexto, totalRegistros: datos.length, datos: datos });
}

function consultarPersonal() {
  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.PERSONAL);

  if (!hoja) {
    throw new Error('No existe la hoja "PERSONAL".');
  }

  const plantillaRequerida = numeroSeguro(hoja.getRange("B3").getValue()) || 0;
  const plantillaActual = numeroSeguro(hoja.getRange("B4").getValue()) || 0;
  const jornadasProgramadas = numeroSeguro(hoja.getRange("B6").getValue()) || 0;
  const jornadasAusentes = numeroSeguro(hoja.getRange("B7").getValue()) || 0;
  const indiceRotacion = numeroSeguro(hoja.getRange("B8").getValue()) || 0;

  const cumplimientoPlantilla =
    plantillaRequerida > 0
      ? (plantillaActual / plantillaRequerida) * 100
      : 0;

  const indiceAusentismo =
    jornadasProgramadas > 0
      ? (jornadasAusentes / jornadasProgramadas) * 100
      : 0;

  return respuestaJSON({
    ok: true,
    accion: "personal",
    datos: {
      plantillaRequerida: plantillaRequerida,
      plantillaActual: plantillaActual,
      jornadasProgramadas: jornadasProgramadas,
      jornadasAusentes: jornadasAusentes,
      cumplimientoPlantilla: redondear(cumplimientoPlantilla, 2),
      indiceAusentismo: redondear(indiceAusentismo, 2),
      indiceRotacion: redondear(indiceRotacion, 2)
    }
  });
}

function consultarSeguridad() {
  const ss = operationalSpreadsheet_('1Ajyr3oThQwBr8Rmj7GckhqXEfc3CM8yJuXCAKT5_198');
  const hoja = ss.getSheetByName(HOJAS.SEGURIDAD);

  if (!hoja) {
    throw new Error('No existe la hoja "SEGURIDAD".');
  }

  /*
    Configuración esperada:
    B3  Horas-hombre acumuladas
    B4  Accidentes incapacitantes acumulados
    B5  Días perdidos acumulados
    B6  Días cargo acumulados
    B8  Fecha último accidente Tipo A
    B9  Fecha último accidente Tipo B
    B10 Fecha último accidente Tipo C

    Para pintar el calendario del mes actual:
    B20 Fechas del mes actual con accidente Tipo A
    B21 Fechas del mes actual con accidente Tipo B
    B22 Fechas del mes actual con accidente Tipo C

    Formato sugerido para B20:B22:
    2026-09-03, 2026-09-12
    También acepta saltos de línea, punto y coma o dd/mm/yyyy.
  */

  const horasHombre = numeroSeguro(hoja.getRange("B3").getValue()) || 0;
  const accidentesIncapacitantes = numeroSeguro(hoja.getRange("B4").getValue()) || 0;
  const diasPerdidos = numeroSeguro(hoja.getRange("B5").getValue()) || 0;
  const diasCargo = numeroSeguro(hoja.getRange("B6").getValue()) || 0;

  const fechaA = normalizarFechaSeguridad(hoja.getRange("B8").getValue());
  const fechaB = normalizarFechaSeguridad(hoja.getRange("B9").getValue());
  const fechaC = normalizarFechaSeguridad(hoja.getRange("B10").getValue());
  const fechaD = normalizarFechaSeguridad(hoja.getRange("B11").getValue());
  const fechaT = normalizarFechaSeguridad(hoja.getRange("B12").getValue());

  // Descripción del accidente asociada a cada fecha de último accidente (C8:C12).
  // Se usa getDisplayValue() para respetar exactamente el texto capturado en la hoja.
  const descripcionA = String(hoja.getRange("C8").getDisplayValue() || "").trim();
  const descripcionB = String(hoja.getRange("C9").getDisplayValue() || "").trim();
  const descripcionC = String(hoja.getRange("C10").getDisplayValue() || "").trim();
  const descripcionD = String(hoja.getRange("C11").getDisplayValue() || "").trim();
  const descripcionT = String(hoja.getRange("C12").getDisplayValue() || "").trim();

  const hoy = new Date();
  const hoyNormalizado = new Date(
    hoy.getFullYear(),
    hoy.getMonth(),
    hoy.getDate(),
    0,
    0,
    0,
    0
  );

  const accidentesMesA = combinarFechasSeguridadMesActual(
    parseListaFechasSeguridad(hoja.getRange("B20").getValue()),
    fechaA,
    hoyNormalizado
  );

  const accidentesMesB = combinarFechasSeguridadMesActual(
    parseListaFechasSeguridad(hoja.getRange("B21").getValue()),
    fechaB,
    hoyNormalizado
  );

  const accidentesMesC = combinarFechasSeguridadMesActual(
    parseListaFechasSeguridad(hoja.getRange("B22").getValue()),
    fechaC,
    hoyNormalizado
  );
  const accidentesMesD = combinarFechasSeguridadMesActual(parseListaFechasSeguridad(hoja.getRange("B23").getValue()), fechaD, hoyNormalizado);
  const accidentesMesT = combinarFechasSeguridadMesActual(parseListaFechasSeguridad(hoja.getRange("B24").getValue()), fechaT, hoyNormalizado);

  const indiceFrecuencia =
    horasHombre > 0
      ? (accidentesIncapacitantes * 1000000) / horasHombre
      : 0;

  const indiceGravedad =
    horasHombre > 0
      ? ((diasPerdidos + diasCargo) * 1000000) / horasHombre
      : 0;

  const indiceAccidentabilidad =
    (indiceFrecuencia * indiceGravedad) / 1000;

  return respuestaJSON({
    ok: true,
    accion: "seguridad",
    datos: {
      horasHombre: horasHombre,
      accidentesIncapacitantes: accidentesIncapacitantes,
      diasPerdidos: diasPerdidos,
      diasCargo: diasCargo,

      fechaUltimoAccidenteA: fechaSeguridadAString(fechaA),
      fechaUltimoAccidenteB: fechaSeguridadAString(fechaB),
      fechaUltimoAccidenteC: fechaSeguridadAString(fechaC),
      fechaUltimoAccidenteD: fechaSeguridadAString(fechaD),
      fechaUltimoAccidenteT: fechaSeguridadAString(fechaT),

      descripcionUltimoAccidenteA: descripcionA,
      descripcionUltimoAccidenteB: descripcionB,
      descripcionUltimoAccidenteC: descripcionC,
      descripcionUltimoAccidenteD: descripcionD,
      descripcionUltimoAccidenteT: descripcionT,

      diasSinAccidenteA: calcularDiasSinAccidente(fechaA),
      diasSinAccidenteB: calcularDiasSinAccidente(fechaB),
      diasSinAccidenteC: calcularDiasSinAccidente(fechaC),
      diasSinAccidenteD: calcularDiasSinAccidente(fechaD),
      diasSinAccidenteT: calcularDiasSinAccidente(fechaT),

      indiceFrecuencia: redondear(indiceFrecuencia, 3),
      indiceGravedad: redondear(indiceGravedad, 3),
      indiceAccidentabilidad: redondear(indiceAccidentabilidad, 3),

      fechaActual: fechaSeguridadAString(hoyNormalizado),
      anioActual: hoyNormalizado.getFullYear(),
      mesActual: hoyNormalizado.getMonth() + 1,
      accidentesMesA: accidentesMesA,
      accidentesMesB: accidentesMesB,
      accidentesMesC: accidentesMesC,
      accidentesMesD: accidentesMesD,
      accidentesMesT: accidentesMesT
    }
  });
}

function normalizarFechaSeguridad(valor) {
  if (
    valor === null ||
    valor === undefined ||
    valor === ""
  ) {
    return null;
  }

  if (valor instanceof Date && !isNaN(valor.getTime())) {
    return new Date(
      valor.getFullYear(),
      valor.getMonth(),
      valor.getDate(),
      0,
      0,
      0,
      0
    );
  }

  const texto = String(valor).trim();

  if (/^\\d{4}-\\d{2}-\\d{2}$/.test(texto)) {
    return fechaDesdeTexto(texto);
  }

  const fecha = new Date(texto);

  if (isNaN(fecha.getTime())) {
    return null;
  }

  return new Date(
    fecha.getFullYear(),
    fecha.getMonth(),
    fecha.getDate(),
    0,
    0,
    0,
    0
  );
}



function combinarFechasSeguridadMesActual(listaFechas, fechaUltimoAccidente, fechaActual) {
  const resultado = new Set(
    Array.isArray(listaFechas) ? listaFechas.filter(Boolean) : []
  );

  if (
    fechaUltimoAccidente &&
    fechaActual &&
    fechaUltimoAccidente.getFullYear() === fechaActual.getFullYear() &&
    fechaUltimoAccidente.getMonth() === fechaActual.getMonth()
  ) {
    resultado.add(fechaSeguridadAString(fechaUltimoAccidente));
  }

  return Array.from(resultado).sort();
}

function parseListaFechasSeguridad(valor) {
  if (
    valor === null ||
    valor === undefined ||
    valor === ""
  ) {
    return [];
  }

  const partes = String(valor)
    .split(/[\n,;]+/)
    .map(item => String(item || "").trim())
    .filter(Boolean);

  const fechas = partes
    .map(normalizarTextoFechaSeguridad)
    .filter(Boolean)
    .map(fecha => fechaSeguridadAString(fecha));

  return fechas;
}

function normalizarTextoFechaSeguridad(texto) {
  if (!texto) {
    return null;
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return fechaDesdeTexto(texto);
  }

  const matchLatino = texto.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (matchLatino) {
    const dia = Number(matchLatino[1]);
    const mes = Number(matchLatino[2]) - 1;
    const anio = Number(matchLatino[3]);

    const fecha = new Date(anio, mes, dia, 0, 0, 0, 0);

    if (
      fecha.getFullYear() === anio &&
      fecha.getMonth() === mes &&
      fecha.getDate() === dia
    ) {
      return fecha;
    }

    return null;
  }

  const fecha = new Date(texto);

  if (isNaN(fecha.getTime())) {
    return null;
  }

  return new Date(
    fecha.getFullYear(),
    fecha.getMonth(),
    fecha.getDate(),
    0,
    0,
    0,
    0
  );
}

function fechaSeguridadAString(fecha) {
  if (!fecha) {
    return null;
  }

  return Utilities.formatDate(
    fecha,
    Session.getScriptTimeZone(),
    "yyyy-MM-dd"
  );
}

function calcularDiasSinAccidente(fecha) {
  if (!fecha) {
    return null;
  }

  const hoy = new Date();

  const hoyNormalizado = new Date(
    hoy.getFullYear(),
    hoy.getMonth(),
    hoy.getDate(),
    0,
    0,
    0,
    0
  );

  const diferenciaMs = hoyNormalizado.getTime() - fecha.getTime();

  if (diferenciaMs < 0) {
    return 0;
  }

  return Math.floor(diferenciaMs / 86400000);
}

function redondear(valor, decimales) {
  const factor = Math.pow(10, decimales);
  return Math.round((Number(valor) || 0) * factor) / factor;
}

function validarFiltrosConsulta(params) {
  const mina = String(params.mina || "").trim();
  const desdeTexto = String(params.desde || "").trim();
  const hastaTexto = String(params.hasta || "").trim();

  if (!mina) {
    throw new Error("Falta el parámetro mina.");
  }

  if (!desdeTexto) {
    throw new Error("Falta el parámetro desde.");
  }

  if (!hastaTexto) {
    throw new Error("Falta el parámetro hasta.");
  }

  const desde = fechaDesdeTexto(desdeTexto);
  const hasta = fechaDesdeTexto(hastaTexto);

  if (!desde || !hasta) {
    throw new Error("Las fechas deben tener formato YYYY-MM-DD.");
  }

  if (desde > hasta) {
    throw new Error("La fecha desde no puede ser posterior a la fecha hasta.");
  }

  hasta.setHours(23, 59, 59, 999);

  return {
    mina,
    desdeTexto,
    hastaTexto,
    desde,
    hasta
  };
}

function respuestaConsultaVacia(accion, mina, desde, hasta) {
  return respuestaJSON({
    ok: true,
    accion: accion,
    mina: mina,
    desde: desde,
    hasta: hasta,
    totalRegistros: 0,
    datos: []
  });
}

function ordenarPorFecha(datos) {
  datos.sort((a, b) => {
    if (a.fecha < b.fecha) return -1;
    if (a.fecha > b.fecha) return 1;
    return 0;
  });
}

function formatearFecha(fecha) {
  return Utilities.formatDate(
    fecha,
    Session.getScriptTimeZone(),
    "yyyy-MM-dd"
  );
}


function fechaDesdeTexto(texto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return null;
  }

  const partes = texto.split("-");

  const fecha = new Date(
    Number(partes[0]),
    Number(partes[1]) - 1,
    Number(partes[2]),
    0,
    0,
    0,
    0
  );

  return fecha;
}

function normalizarFechaHoja(valor) {
  if (valor instanceof Date && !isNaN(valor.getTime())) {
    return new Date(
      valor.getFullYear(),
      valor.getMonth(),
      valor.getDate(),
      0,
      0,
      0,
      0
    );
  }

  const texto = String(valor || "").trim();
  if (!texto) return null;

  // Formato canónico usado por la aplicación.
  if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return fechaDesdeTexto(texto);
  }

  // Fechas capturadas o pegadas manualmente en Sheets con formato mexicano.
  // Evita depender de new Date("27/09/2026"), que no es portable en JavaScript.
  const latino = texto.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (latino) {
    const dia = Number(latino[1]);
    const mes = Number(latino[2]) - 1;
    const anio = Number(latino[3]);
    const fechaLatina = new Date(anio, mes, dia, 0, 0, 0, 0);
    if (
      fechaLatina.getFullYear() === anio &&
      fechaLatina.getMonth() === mes &&
      fechaLatina.getDate() === dia
    ) {
      return fechaLatina;
    }
    return null;
  }

  // Admite valores de fecha/hora serializados por Sheets u otras fuentes.
  const fecha = new Date(texto);

  if (isNaN(fecha.getTime())) {
    return null;
  }

  return new Date(
    fecha.getFullYear(),
    fecha.getMonth(),
    fecha.getDate(),
    0,
    0,
    0,
    0
  );
}

function numeroONulo(valor) {
  if (
    valor === null ||
    valor === undefined ||
    valor === ""
  ) {
    return "";
  }

  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return "";
  }

  return numero;
}

function numeroSeguro(valor) {
  if (
    valor === null ||
    valor === undefined ||
    valor === ""
  ) {
    return null;
  }

  const numero = Number(valor);

  return Number.isFinite(numero) ? numero : null;
}

function respuestaJSON(objeto) {
  return ContentService
    .createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}


return {query(action,params={}){return JSON.parse(doGet({parameter:{accion:action,...params}}).getContent())}};
}
