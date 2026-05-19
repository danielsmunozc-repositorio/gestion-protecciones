// CPE-6 Protection Management — Data Layer
// Frontera Energy × CEN&T Ingenieros Consultores
(function () {
'use strict';

const devices = [
  // ─── ZONA CENTRAL ─────────────────────────────────────────────
  { id:'REL-001', fn:'50/51',    tipo:'Relé',      desc:'Sobrecorriente trifásica',       zona:'Central', barra:'B13-CEN-01', alim:'F-CEN-01',   fab:'SEL',       modelo:'SEL-751A',  rev:'3', estado:'Implementado', fechaImpl:'28 Abr 2025', nextRev:'Oct 2025',    resp:'C. Ramírez',  prioridad:'Alta',    ajuste:{ 'Pickup (Ip)':'1.05×In', 'Retardo (t)':'0.30 s', 'Curva':'IEC Normal Inv.', 'TDS':'0.18', 'Inst 50':'8×In', 'Tierra 51N':'0.10×In' } },
  { id:'REL-005', fn:'50/51N',   tipo:'Relé',      desc:'Sobrecorriente tierra',           zona:'Central', barra:'B13-CEN-01', alim:'F-CEN-01',   fab:'SEL',       modelo:'SEL-751A',  rev:'3', estado:'Implementado', fechaImpl:'28 Abr 2025', nextRev:'Nov 2025',    resp:'C. Ramírez',  prioridad:'Alta',    ajuste:{ 'Pickup (Ip)':'0.10×In', 'Retardo (t)':'0.50 s', 'Curva':'IEC Ext. Inv.', 'TDS':'0.12', 'Inst 50N':'4×In', 'Sensib.':'0.05×In' } },
  { id:'REL-006', fn:'79',       tipo:'Relé',      desc:'Reenganche automático',           zona:'Central', barra:'B13-CEN-02', alim:'F-CEN-02',   fab:'SEL',       modelo:'SEL-351A',  rev:'2', estado:'Pendiente',    fechaImpl:null,          nextRev:'Vencido',     resp:'Sin asignar', prioridad:'Crítica', ajuste:{ 'Intentos':'3', 'Intervalo':'30 s', 'Bloqueo':'50BF', 'Reset':'120 s', 'Modo':'Progresivo', 'Supervisión':'Sí' } },
  { id:'REL-010', fn:'27/59',    tipo:'Relé',      desc:'Sub/sobrevoltaje',                zona:'Central', barra:'B13-CEN-01', alim:'BUS-CEN',    fab:'SEL',       modelo:'SEL-300G',  rev:'3', estado:'Implementado', fechaImpl:'05 Ene 2025', nextRev:'Ago 2025',    resp:'C. Ramírez',  prioridad:'Media',   ajuste:{ 'Sub (27)':'0.85 pu', 'Sobre (59)':'1.15 pu', 'T retardo 27':'2.0 s', 'T retardo 59':'0.5 s', 'Histéresis':'2%', 'Fase':'3F' } },
  { id:'REL-011', fn:'81U/O',    tipo:'Relé',      desc:'Sub/sobrefrecuencia',             zona:'Central', barra:'B13-CEN-01', alim:'BUS-CEN',    fab:'SEL',       modelo:'SEL-300G',  rev:'3', estado:'Implementado', fechaImpl:'05 Ene 2025', nextRev:'Ago 2025',    resp:'C. Ramírez',  prioridad:'Media',   ajuste:{ 'Sub (81U)':'59.3 Hz', 'Sobre (81O)':'60.7 Hz', 'Retardo':'0.5 s', 'df/dt':'0.5 Hz/s', 'Bloqueo':'VT falla', 'Ventana':'5 ciclos' } },
  { id:'DIS-001', fn:'Disyuntor', tipo:'Disyuntor', desc:'Disyuntor SF6 13.8kV 1200A',     zona:'Central', barra:'B13-CEN-01', alim:'BUS-CEN',    fab:'ABB',       modelo:'HD4/36',    rev:'3', estado:'Implementado', fechaImpl:'15 Ene 2025', nextRev:'Jun 2026',    resp:'C. Ramírez',  prioridad:'Alta',    ajuste:{ 'In nominal':'1200 A', 'Icc':'31.5 kA', 'Tensión':'36 kV', 'Mecanismo':'Motor', 't apertura':'45 ms', 't cierre':'65 ms' } },
  { id:'CEL-001', fn:'Celda MT',  tipo:'Celda',    desc:'Celda de llegada 13.8kV',         zona:'Central', barra:'B13-CEN-01', alim:'LINE-01',    fab:'Schneider', modelo:'SM6 36',    rev:'3', estado:'Implementado', fechaImpl:'10 Dic 2024', nextRev:'Dic 2025',    resp:'F. Mora',     prioridad:'Alta',    ajuste:{ 'Tensión':'36 kV', 'In':'630 A', 'Icc':'25 kA', 'Tipo':'Llegada', 'Embarrado':'1250 A', 'Segregación':'Sí' } },
  { id:'REL-016', fn:'87T',      tipo:'Relé',      desc:'Diferencial transformador TR-01', zona:'Central', barra:'B13-CEN-01', alim:'TR-CEN-01',  fab:'GE',        modelo:'G60',       rev:'3', estado:'Implementado', fechaImpl:'18 Ene 2025', nextRev:'Ene 2026',    resp:'A. Torres',   prioridad:'Alta',    ajuste:{ 'Iop mín':'0.30×In', 'Pendiente 1':'25%', 'Pendiente 2':'50%', 'Inst 87H':'10×In', 'Bloqueo 2a arm.':'Sí', 'Bloqueo 5a arm.':'Sí' } },
  // ─── ZONA NORTE ─────────────────────────────────────────────
  { id:'REL-004', fn:'21',       tipo:'Relé',      desc:'Distancia',                       zona:'Norte',   barra:'B13-NOR-01', alim:'F-NOR-01',   fab:'ABB',       modelo:'REL670',    rev:'3', estado:'En revisión',  fechaImpl:null,          nextRev:'Jun 2025',    resp:'J. Vargas',   prioridad:'Alta',    ajuste:{ 'Zona 1 (Z1)':'0.80 pu', 'Zona 2 (Z2)':'1.20 pu', 'T zona 1':'0 s', 'T zona 2':'0.35 s', 'Ángulo':'75°', 'Modo':'Mho' } },
  { id:'REL-007', fn:'87T',      tipo:'Relé',      desc:'Diferencial trafo TR-NOR-01',     zona:'Norte',   barra:'B13-NOR-01', alim:'TR-NOR-01',  fab:'Siemens',   modelo:'7UT686',    rev:'3', estado:'Implementado', fechaImpl:'20 Mar 2025', nextRev:'Ene 2026',    resp:'A. Torres',   prioridad:'Alta',    ajuste:{ 'Iop mín':'0.25×In', 'Pendiente 1':'20%', 'Pendiente 2':'50%', 'Inst 87H':'8×In', 'Bloqueo 2a arm.':'Sí', 'Bloqueo 5a arm.':'No' } },
  { id:'REL-008', fn:'50/51',    tipo:'Relé',      desc:'Sobrecorriente fase',             zona:'Norte',   barra:'B13-NOR-02', alim:'F-NOR-02',   fab:'SEL',       modelo:'SEL-751A',  rev:'3', estado:'Implementado', fechaImpl:'22 Mar 2025', nextRev:'Feb 2026',    resp:'F. Mora',     prioridad:'Media',   ajuste:{ 'Pickup (Ip)':'1.10×In', 'Retardo (t)':'0.50 s', 'Curva':'IEC Normal Inv.', 'TDS':'0.22', 'Inst 50':'10×In', 'Tierra 51N':'0.12×In' } },
  { id:'REL-012', fn:'51N',      tipo:'Relé',      desc:'Sobrec. tierra tiempo inverso',   zona:'Norte',   barra:'B13-NOR-01', alim:'F-NOR-01',   fab:'SEL',       modelo:'SEL-751A',  rev:'3', estado:'Implementado', fechaImpl:'10 May 2025', nextRev:'Mar 2026',    resp:'C. Ramírez',  prioridad:'Alta',    ajuste:{ 'Pickup (Ip)':'0.08×In', 'Retardo (t)':'0.80 s', 'Curva':'IEC Ext. Inv.', 'TDS':'0.10', 'Inst 50N':'No', 'Sensib.':'0.04×In' } },
  { id:'REL-013', fn:'87M',      tipo:'Relé',      desc:'Diferencial motor bomba NOR',     zona:'Norte',   barra:'B24-NOR-01', alim:'MOT-NOR-01', fab:'SEL',       modelo:'SEL-749M',  rev:'3', estado:'Implementado', fechaImpl:'25 Mar 2025', nextRev:'Abr 2026',    resp:'A. Torres',   prioridad:'Alta',    ajuste:{ 'Iop mín':'0.20×In', 'Pendiente':'15%', 'Inst 87H':'10×In', 'Función 46':'10%', 'Función 49':'Sí', 'Función 51V':'Sí' } },
  { id:'REL-014', fn:'46',       tipo:'Relé',      desc:'Desequilibrio de corriente',      zona:'Norte',   barra:'B24-NOR-01', alim:'MOT-NOR-01', fab:'SEL',       modelo:'SEL-749M',  rev:'3', estado:'Implementado', fechaImpl:'25 Mar 2025', nextRev:'Abr 2026',    resp:'A. Torres',   prioridad:'Media',   ajuste:{ 'Corriente neg.':'10%', 'Retardo':'5 s', 'Alarma':'5%', 'T alarma':'10 s', 'Bloqueo arranque':'Sí', 'Reset':'15 s' } },
  { id:'REL-015', fn:'51N',      tipo:'Relé',      desc:'Tierra restringida (nuevo HFO)',  zona:'Norte',   barra:'B13-NOR-01', alim:'TR-NOR-01',  fab:'SEL',       modelo:'SEL-487E',  rev:'3', estado:'Implementado', fechaImpl:'10 May 2025', nextRev:'Jun 2026',    resp:'C. Ramírez',  prioridad:'Alta',    ajuste:{ 'Pickup (Ip)':'0.05×In', 'Retardo (t)':'0 s (inst.)', 'Función':'64REF', 'Sensib.':'0.03×In', 'Supervisión':'87T', 'Bloqueo':'87T alto' } },
  { id:'DIS-002', fn:'Disyuntor', tipo:'Disyuntor', desc:'Disyuntor SF6 13.8kV 800A',      zona:'Norte',   barra:'B13-NOR-01', alim:'BUS-NOR',    fab:'ABB',       modelo:'HD4/36',    rev:'3', estado:'Implementado', fechaImpl:'20 Ene 2025', nextRev:'Jul 2026',    resp:'F. Mora',     prioridad:'Alta',    ajuste:{ 'In nominal':'800 A', 'Icc':'25 kA', 'Tensión':'36 kV', 'Mecanismo':'Motor', 't apertura':'42 ms', 't cierre':'60 ms' } },
  // ─── ZONA SUR ────────────────────────────────────────────────
  { id:'REL-002', fn:'87T',      tipo:'Relé',      desc:'Diferencial trafo TR-SUR-01',     zona:'Sur',     barra:'B13-SUR-01', alim:'TR-SUR-01',  fab:'GE',        modelo:'G60',       rev:'3', estado:'Implementado', fechaImpl:'15 Feb 2025', nextRev:'Dic 2025',    resp:'A. Torres',   prioridad:'Alta',    ajuste:{ 'Iop mín':'0.30×In', 'Pendiente 1':'25%', 'Pendiente 2':'60%', 'Inst 87H':'10×In', 'Bloqueo 2a arm.':'Sí', 'Bloqueo 5a arm.':'Sí' } },
  { id:'REL-003', fn:'67',       tipo:'Relé',      desc:'Sobrec. direccional fase',        zona:'Sur',     barra:'B13-SUR-02', alim:'F-SUR-02',   fab:'SEL',       modelo:'SEL-411L',  rev:'3', estado:'Pendiente',    fechaImpl:null,          nextRev:'15 May 2025', resp:'Sin asignar', prioridad:'Crítica', ajuste:{ 'Pickup (Ip)':'0.90×In', 'Retardo (t)':'0.20 s', 'Curva':'IEC Normal Inv.', 'TDS':'0.16', 'Ángulo polariz.':'60°', 'Dirección':'Directo' } },
  { id:'REL-009', fn:'67N',      tipo:'Relé',      desc:'Sobrec. tierra direccional',      zona:'Sur',     barra:'B13-SUR-02', alim:'F-SUR-02',   fab:'SEL',       modelo:'SEL-411L',  rev:'3', estado:'En revisión',  fechaImpl:null,          nextRev:'Jul 2025',    resp:'J. Vargas',   prioridad:'Alta',    ajuste:{ 'Pickup (Ip)':'0.05×In', 'Retardo (t)':'0.40 s', 'Curva':'IEC Ext. Inv.', 'TDS':'0.08', 'Ángulo polariz.':'90°', 'Dirección':'Directo' } },
  { id:'FUS-001', fn:'Fusible',   tipo:'Fusible',  desc:'Fusible MT 100A cadena abierta',  zona:'Sur',     barra:'B24-SUR-01', alim:'F-SUR-01',   fab:'S&C',       modelo:'SM-4A',     rev:'3', estado:'Implementado', fechaImpl:'12 Feb 2025', nextRev:'Mar 2026',    resp:'F. Mora',     prioridad:'Media',   ajuste:{ 'In nominal':'100 A', 'Tipo':'Tipo K (rápido)', 'Tensión':'34.5 kV', 'Corriente int.':'12.5 kA', 'Coord. con':'REL-002', 'Protege':'Transformador 500kVA' } },
  { id:'FUS-002', fn:'Fusible',   tipo:'Fusible',  desc:'Fusible MT 125A cadena abierta',  zona:'Sur',     barra:'B24-SUR-02', alim:'F-SUR-03',   fab:'S&C',       modelo:'SM-4A',     rev:'3', estado:'Pendiente',    fechaImpl:null,          nextRev:'15 May 2025', resp:'Sin asignar', prioridad:'Media',   ajuste:{ 'In nominal':'125 A', 'Tipo':'Tipo T (lento)', 'Tensión':'34.5 kV', 'Corriente int.':'12.5 kA', 'Coord. con':'REL-002', 'Protege':'Alimentador F-SUR-03' } },
  { id:'CEL-002', fn:'Celda MT',  tipo:'Celda',    desc:'Celda de medida 13.8kV',          zona:'Sur',     barra:'B13-SUR-01', alim:'LINE-02',    fab:'Schneider', modelo:'SM6 36',    rev:'3', estado:'Pendiente',    fechaImpl:null,          nextRev:'15 May 2025', resp:'Sin asignar', prioridad:'Alta',    ajuste:{ 'Tensión':'36 kV', 'In':'400 A', 'Icc':'20 kA', 'Tipo':'Medida', 'Embarrado':'800 A', 'Segregación':'No' } },
  { id:'DIS-003', fn:'Disyuntor', tipo:'Disyuntor', desc:'Disyuntor vacío 2.4kV 1600A',    zona:'Sur',     barra:'B24-SUR-01', alim:'BUS-SUR',    fab:'Siemens',   modelo:'3WL2225',   rev:'3', estado:'Pendiente',    fechaImpl:null,          nextRev:'Ago 2026',    resp:'Sin asignar', prioridad:'Media',   ajuste:{ 'In nominal':'1600 A', 'Icc':'50 kA', 'Tensión':'4.0 kV', 'Mecanismo':'Motor', 't apertura':'55 ms', 't cierre':'80 ms' } },
];

const versions = [
  {
    rev:'Rev.3', date:'28 Abr 2025', motivo:'Integración planta HFO (SOENERGY)',
    author:'A. Torres', cambios:15, current:true, aprobadoPor:'L. Vargas',
    estado:'Vigente',
    alcance:'Reajuste de umbrales de sobrecorriente en barras 13.8 kV zonas Central y Sur por incremento en corrientes de cortocircuito. Adición de función de tierra restringida (64REF) para transformadores de nueva generación HFO.',
    items:[{k:'Dispositivos actualizados',v:'15'},{k:'Dispositivos nuevos',v:'3'},{k:'Eliminados',v:'0'},{k:'Estado',v:'Vigente'}],
    diffs:[
      { tag:'REL-001', fn:'50/51',  zona:'Central', rem:'Pickup: 1.20×In',        add:'Pickup: 1.05×In  ← Nueva fuente HFO' },
      { tag:'REL-001', fn:'50/51',  zona:'Central', rem:'TDS: 0.20',              add:'TDS: 0.18  ← Coordinación cascada' },
      { tag:'REL-007', fn:'87T',    zona:'Norte',   rem:'Sensibilidad: 0.20×In',  add:'Sensibilidad: 0.15×In  ← Mayor sensibilidad' },
      { tag:'REL-015', fn:'51N',    zona:'Norte',   rem:null,                     add:'NUEVO — Tierra restringida 64REF para TR-NOR-01' },
      { tag:'FUS-002', fn:'Fusible',zona:'Sur',     rem:'Corriente: 100 A',       add:'Corriente: 125 A  ← Carga aumentada zona Sur' },
    ]
  },
  {
    rev:'Rev.2', date:'12 Sep 2024', motivo:'Nueva celda CEL-005 Zona Norte',
    author:'C. Ramírez', cambios:7, current:false, aprobadoPor:'L. Vargas',
    estado:'Archivada',
    alcance:'Adición de relé diferencial REL-007 para transformador TR-NOR-01. Ajuste de coordinación en zona Norte por nueva celda CEL-005.',
    items:[{k:'Dispositivos actualizados',v:'7'},{k:'Dispositivos nuevos',v:'1'},{k:'Eliminados',v:'0'},{k:'Estado',v:'Archivada'}],
    diffs:[
      { tag:'REL-007', fn:'87T',   zona:'Norte', rem:null,               add:'NUEVO — Relé diferencial transformador TR-NOR-01' },
      { tag:'REL-008', fn:'50/51', zona:'Norte', rem:'Pickup: 1.20×In',  add:'Pickup: 1.10×In  ← Nuevo transformador' },
    ]
  },
  {
    rev:'Rev.1', date:'05 Mar 2024', motivo:'Ajuste post-falla TR-003 Zona Sur',
    author:'J. Vargas', cambios:4, current:false, aprobadoPor:'L. Vargas',
    estado:'Archivada',
    alcance:'Reajuste de función 87T de TR-SUR-01 y función 67 de REL-003 tras evento de falla Tipo A en zona Sur el 28 Feb 2024.',
    items:[{k:'Dispositivos actualizados',v:'4'},{k:'Dispositivos nuevos',v:'0'},{k:'Eliminados',v:'0'},{k:'Estado',v:'Archivada'}],
    diffs:[
      { tag:'REL-002', fn:'87T', zona:'Sur', rem:'Pendiente: 20%', add:'Pendiente: 25%  ← Post-análisis falla' },
      { tag:'REL-003', fn:'67',  zona:'Sur', rem:'Pickup: 1.00×In', add:'Pickup: 0.90×In  ← Ajuste sensibilidad' },
    ]
  },
  {
    rev:'Rev.0', date:'15 Nov 2023', motivo:'Estudio base inicial campo CPE-6',
    author:'A. Torres', cambios:49, current:false, aprobadoPor:'L. Vargas',
    estado:'Archivada',
    alcance:'Estudio de coordinación de protecciones inicial para el campo CPE-6. Incluye todos los dispositivos del sistema eléctrico en niveles de tensión 115 kV, 13.8 kV y 2.4 kV.',
    items:[{k:'Dispositivos registrados',v:'19'},{k:'Dispositivos nuevos',v:'19'},{k:'Eliminados',v:'0'},{k:'Estado',v:'Archivada'}],
    diffs:[]
  },
];

const alerts = [
  { id:'ALT-001', nivel:'critico',    titulo:'REL-003 — Ajuste pendiente de implementar',   desc:'Función 67 (sobrecorriente direccional) · Zona Sur · Ajuste aprobado en Rev.3 no aplicado en campo hace 18 días. Riesgo de operación no selectiva ante falla en alimentador F-SUR-02.', fecha:'10 Abr 2025', vence:'15 May 2025', tag:'REL-003', tipo:'implementacion' },
  { id:'ALT-002', nivel:'critico',    titulo:'REL-006 — Revisión periódica vencida',         desc:'Función 79 (reenganche automático) · Zona Central · Última revisión Feb 2023. Superado umbral de 24 meses según procedimiento OPR-ELEC-04. Requiere atención inmediata.', fecha:'01 May 2025', vence:'Vencido', tag:'REL-006', tipo:'revision' },
  { id:'ALT-003', nivel:'advertencia',titulo:'REL-004 — Cambio en curso sin cerrar',          desc:'Función 21 (distancia) · Zona Norte · En revisión desde 16 Abr 2025. Pendiente aprobación Ing. Vargas. 12 días en proceso de revisión.', fecha:'16 Abr 2025', vence:'En proceso', tag:'REL-004', tipo:'aprobacion' },
  { id:'ALT-004', nivel:'advertencia',titulo:'8 dispositivos — revisión próxima en 60 días',  desc:'Zona Sur (5) y Zona Norte (3). Programar visita de campo antes del 30 Jun 2025 para evitar vencimiento de revisión periódica.', fecha:'01 May 2025', vence:'30 Jun 2025', tag:null, tipo:'programacion' },
  { id:'ALT-005', nivel:'info',       titulo:'CEL-002 — Prueba funcional pendiente',          desc:'Celda MT Zona Sur · Sin prueba funcional registrada desde instalación. Programar antes de publicación Rev.4.', fecha:'05 May 2025', vence:'15 Jun 2025', tag:'CEL-002', tipo:'prueba' },
  { id:'ALT-006', nivel:'ok',         titulo:'Auditoría Q1 2025 completada exitosamente',     desc:'38 dispositivos verificados sin discrepancias detectadas. Certificado de conformidad emitido. Próxima auditoría Q2 programada para Jul 2025.', fecha:'10 Abr 2025', vence:null, tag:null, tipo:'auditoria' },
];

const approvals = [
  { id:'APR-001', tag:'REL-003', fn:'67',     zona:'Sur',   accion:'Modificación ajuste',   propuestoPor:'A. Torres',  fechaProp:'08 Abr 2025', stage:'implementacion', aprobadoPor:'L. Vargas', fechaApro:'20 Abr 2025', estado:'Pendiente impl.', urgente:true,  desc:'Reducción pickup de 1.00 a 0.90×In para mejora de sensibilidad en fallas de alta impedancia en F-SUR-02.' },
  { id:'APR-002', tag:'REL-004', fn:'21',     zona:'Norte', accion:'Modificación ajuste',   propuestoPor:'A. Torres',  fechaProp:'16 Abr 2025', stage:'aprobacion',      aprobadoPor:null,        fechaApro:null,          estado:'En aprobación',  urgente:false, desc:'Ajuste de zonas de distancia por cambio en impedancias de red post-integración planta HFO.' },
  { id:'APR-003', tag:'REL-009', fn:'67N',    zona:'Sur',   accion:'Modificación ajuste',   propuestoPor:'J. Vargas',  fechaProp:'20 Abr 2025', stage:'revision',        aprobadoPor:null,        fechaApro:null,          estado:'En revisión',   urgente:false, desc:'Nuevo ángulo de polarización para tierra direccional por condiciones de tierra nueva fuente.' },
  { id:'APR-004', tag:'REL-015', fn:'51N',    zona:'Norte', accion:'Nuevo dispositivo',     propuestoPor:'A. Torres',  fechaProp:'01 May 2025', stage:'propuesto',       aprobadoPor:null,        fechaApro:null,          estado:'Propuesto',     urgente:false, desc:'Tierra restringida 64REF para protección de devanado de TR-NOR-01 integración HFO.' },
  { id:'APR-005', tag:'FUS-002', fn:'Fusible',zona:'Sur',   accion:'Cambio corriente nom.', propuestoPor:'F. Mora',    fechaProp:'05 May 2025', stage:'propuesto',       aprobadoPor:null,        fechaApro:null,          estado:'Propuesto',     urgente:false, desc:'Aumento de corriente nominal de 100A a 125A por incremento de carga en zona Sur.' },
];

const users = [
  { id:'U001', nombre:'Andrés Torres',  rol:'ing_protecciones', empresa:'CEN&T',           activo:true,  avatar:'AT', email:'a.torres@cenyting.com.co', lastLogin:'Hace 2 horas', cambios:28, permisos:['leer','editar','proponer','aprobar'] },
  { id:'U002', nombre:'Carlos Ramírez', rol:'ing_campo',        empresa:'Frontera Energy',  activo:true,  avatar:'CR', email:'c.ramirez@fronteraenergy.ca', lastLogin:'Hace 1 día', cambios:15, permisos:['leer','editar','implementar'] },
  { id:'U003', nombre:'Luis Vargas',    rol:'supervisor',       empresa:'Frontera Energy',  activo:true,  avatar:'LV', email:'l.vargas@fronteraenergy.ca', lastLogin:'Hace 3 horas', cambios:0, permisos:['leer','aprobar','publicar'] },
  { id:'U004', nombre:'Fernando Mora',  rol:'tecnico',          empresa:'Frontera Energy',  activo:true,  avatar:'FM', email:'f.mora@fronteraenergy.ca', lastLogin:'Hace 5 días', cambios:8, permisos:['leer','implementar'] },
  { id:'U005', nombre:'Jorge Vargas',   rol:'auditor',          empresa:'CEN&T',           activo:true,  avatar:'JV', email:'j.vargas@cenyting.com.co', lastLogin:'Hace 2 días', cambios:0, permisos:['leer','auditar'] },
  { id:'U006', nombre:'Patricia Rojas', rol:'solo_lectura',     empresa:'Frontera Energy',  activo:false, avatar:'PR', email:'p.rojas@fronteraenergy.ca', lastLogin:'Hace 12 días', cambios:0, permisos:['leer'] },
  { id:'U007', nombre:'Manuel García',  rol:'admin',            empresa:'CEN&T',           activo:true,  avatar:'MG', email:'m.garcia@cenyting.com.co', lastLogin:'Hace 1 hora', cambios:5, permisos:['leer','editar','proponer','aprobar','admin'] },
];

const calendarEvents = [
  { id:'EV-001', fecha:'2025-05-12', tipo:'campo',       titulo:'Visita campo — Zona Sur',         desc:'Implementación REL-003 y REL-009. Verificación 5 ajustes pendientes.', resp:'F. Mora',    estado:'confirmado' },
  { id:'EV-002', fecha:'2025-05-20', tipo:'revision',    titulo:'Reunión técnica Rev.4',           desc:'Preparación nueva revisión del estudio de coordinación CPE-6.', resp:'A. Torres',  estado:'planificado' },
  { id:'EV-003', fecha:'2025-06-05', tipo:'prueba',      titulo:'Prueba funcional CEL-002',        desc:'Prueba funcional celda MT Zona Sur. Requiere parada programada.', resp:'C. Ramírez', estado:'planificado' },
  { id:'EV-004', fecha:'2025-06-30', tipo:'vencimiento', titulo:'Límite revisión 8 dispositivos',  desc:'Zona Sur (5) y Zona Norte (3). Revisión periódica obligatoria.', resp:'C. Ramírez', estado:'vence' },
  { id:'EV-005', fecha:'2025-07-15', tipo:'auditoria',   titulo:'Auditoría Q2 2025',               desc:'Revisión de campo completa — todos los dispositivos. Preparación Rev.4.', resp:'J. Vargas', estado:'planificado' },
  { id:'EV-006', fecha:'2025-08-01', tipo:'publicacion', titulo:'Objetivo publicación Rev.4',      desc:'Meta publicación nueva revisión del estudio de coordinación.', resp:'A. Torres',  estado:'objetivo' },
  { id:'EV-007', fecha:'2025-10-01', tipo:'vencimiento', titulo:'Revisión anual REL-001, REL-005', desc:'Relés zona Central. Revisión anual programada según OPR-ELEC-04.', resp:'C. Ramírez', estado:'vence' },
];

const testRecords = [
  { id:'PRU-001', tag:'REL-001', tipo:'Prueba funcional',    fecha:'28 Abr 2025', rev:'3', resultado:'Aprobado',  tecnico:'F. Mora',    obs:'Funciones 50, 51 y 51N verificadas contra ajustes Rev.3. Sin observaciones.' },
  { id:'PRU-002', tag:'REL-002', tipo:'Prueba primaria',     fecha:'15 Feb 2025', rev:'3', resultado:'Aprobado',  tecnico:'F. Mora',    obs:'Inyección de corriente trifásica. Diferencial 87T verificado en todas las fases.' },
  { id:'PRU-003', tag:'REL-007', tipo:'Prueba funcional',    fecha:'20 Mar 2025', rev:'3', resultado:'Aprobado',  tecnico:'C. Ramírez', obs:'Función 87T verificada con simulación diferencial computarizada OMICRON CMC 356.' },
  { id:'PRU-004', tag:'REL-012', tipo:'Prueba funcional',    fecha:'10 May 2025', rev:'3', resultado:'Aprobado',  tecnico:'F. Mora',    obs:'Función 51N verificada. Curva IEC extremamente inversa confirmada con OMICRON.' },
  { id:'PRU-005', tag:'FUS-001', tipo:'Inspección visual',   fecha:'12 Feb 2025', rev:'3', resultado:'Aprobado',  tecnico:'F. Mora',    obs:'Fusible en buen estado. Corriente nominal 100A verificada. Sin daños visibles.' },
  { id:'PRU-006', tag:'REL-013', tipo:'Prueba funcional',    fecha:'25 Mar 2025', rev:'3', resultado:'Aprobado',  tecnico:'A. Torres',  obs:'Función 87M motor y desequilibrio 46 verificadas. Todas dentro de tolerancia.' },
  { id:'PRU-007', tag:'DIS-001', tipo:'Prueba de apertura',  fecha:'15 Ene 2025', rev:'3', resultado:'Aprobado',  tecnico:'C. Ramírez', obs:'Tiempo de apertura: 42ms (spec: <60ms). Tiempo de cierre: 63ms (spec: <80ms).' },
  { id:'PRU-008', tag:'REL-015', tipo:'Prueba funcional',    fecha:'10 May 2025', rev:'3', resultado:'Aprobado',  tecnico:'C. Ramírez', obs:'Nuevo relé 51N tierra restringida. Función instantánea 64REF verificada correctamente.' },
  { id:'PRU-009', tag:'CEL-002', tipo:'Prueba funcional',    fecha:null,          rev:'3', resultado:'Pendiente', tecnico:'Sin asignar', obs:'Programada para 05 Jun 2025. Requiere parada programada de 4 horas.' },
  { id:'PRU-010', tag:'REL-003', tipo:'Verificación ajuste', fecha:null,          rev:'3', resultado:'Pendiente', tecnico:'Sin asignar', obs:'Pendiente implementación campo. Programada junto visita campo May 2025.' },
];

window.CPE6_DATA = {
  field: {
    name: 'Campo CPE-6',
    company: 'Frontera Energy',
    consultant: 'CEN&T Ingenieros Consultores',
    location: 'Llanos Orientales, Meta, Colombia',
    voltajes: ['115 kV', '13.8 kV', '2.4 kV'],
    estudioVigente: 'Rev.3',
    fechaEstudio: '28 Abr 2025',
  },
  devices,
  versions,
  alerts,
  approvals,
  users,
  calendarEvents,
  testRecords,
  kpis: {
    total: 22,
    implementados: 15,
    pendientes: 5,
    enRevision: 2,
    alertasCriticas: 2,
    porZona: {
      Central: { total:8,  implementados:7, pendientes:1 },
      Norte:   { total:7,  implementados:6, pendientes:1 },
      Sur:     { total:7,  implementados:2, pendientes:5 },
    }
  }
};
})();
