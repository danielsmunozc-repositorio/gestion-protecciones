
// OtrosModulos.jsx — Pruebas, Reportes, Usuarios, Coordinación TCC
// Exports: PruebasScreen, ReportesScreen, UsuariosScreen, CoordinacionScreen

// ─────────────────────────────────────────────────────────────────────
// PRUEBAS / COMISIONAMIENTO
// ─────────────────────────────────────────────────────────────────────
function PruebasScreen({ navigate, setSelectedDeviceId }) {
  const data = window.CPE6_DATA;
  const [filter, setFilter] = React.useState('');
  const tests = data.testRecords;

  const filtered = filter
    ? tests.filter(t => t.resultado.toLowerCase().includes(filter.toLowerCase()) || t.tag.toLowerCase().includes(filter.toLowerCase()))
    : tests;

  const aprobados = tests.filter(t => t.resultado === 'Aprobado').length;
  const pendientes = tests.filter(t => t.resultado === 'Pendiente').length;

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Pruebas y Comisionamiento</div>
          <div className="screen-sub">Registro de pruebas funcionales y verificaciones · Campo CPE-6</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn-pri"><i className="ti ti-plus"></i>Nueva prueba</button>
          <button className="btn-sec"><i className="ti ti-download"></i>Exportar</button>
        </div>
      </div>

      {/* Summary */}
      <div className="filter-summary">
        <span className="sum-chip sum-ok"><i className="ti ti-check"></i>{aprobados} Aprobadas</span>
        <span className="sum-chip sum-warn"><i className="ti ti-clock"></i>{pendientes} Pendientes</span>
        <span style={{fontSize:11, color:'var(--t3)', marginLeft:'auto', alignSelf:'center'}}>{tests.length} registros totales</span>
      </div>

      {/* Filters */}
      <div className="filter-row">
        <div className="search-wrap" style={{maxWidth:300}}>
          <i className="ti ti-search search-icon"></i>
          <input className="search-input" placeholder="Buscar por TAG o resultado..."
            value={filter} onChange={e => setFilter(e.target.value)} />
        </div>
        <button className={`btn-ghost${filter==='' ? ' active': ''}`} onClick={()=>setFilter('')}>Todos</button>
        <button className={`btn-ghost${filter==='Aprobado' ? ' active': ''}`} onClick={()=>setFilter('Aprobado')}>Aprobados</button>
        <button className={`btn-ghost${filter==='Pendiente' ? ' active': ''}`} onClick={()=>setFilter('Pendiente')}>Pendientes</button>
      </div>

      <div className="panel" style={{marginTop:0}}>
        <div style={{overflowX:'auto'}}>
          <table className="tbl">
            <thead>
              <tr>
                <th>ID</th><th>TAG</th><th>Tipo de prueba</th>
                <th>Fecha</th><th>Rev.</th><th>Resultado</th>
                <th>Técnico</th><th>Observaciones</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => {
                const ok = t.resultado === 'Aprobado';
                return (
                  <tr key={t.id} className="tbl-row">
                    <td className="mono-sm">{t.id}</td>
                    <td><span className="mono-tag" style={{cursor:'pointer'}} onClick={() => { if(setSelectedDeviceId) setSelectedDeviceId(t.tag); navigate('ajuste'); }}>{t.tag}</span></td>
                    <td style={{color:'var(--t2)', fontSize:11}}>{t.tipo}</td>
                    <td style={{fontSize:11, color:'var(--t3)'}}>{t.fecha || '—'}</td>
                    <td style={{fontFamily:'monospace', fontSize:11, color:'var(--fe-green-l)'}}>Rev.{t.rev}</td>
                    <td>
                      <span className={`chip ${ok ? 'chip-ok' : 'chip-warn'}`}>
                        <i className={`ti ${ok ? 'ti-check' : 'ti-clock'}`}></i>{t.resultado}
                      </span>
                    </td>
                    <td style={{fontSize:11, color:'var(--t3)'}}>{t.tecnico}</td>
                    <td style={{fontSize:11, color:'var(--t2)', maxWidth:200}}>{t.obs}</td>
                    <td><button className="btn-xs"><i className="ti ti-eye"></i>Ver</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="info-footer">
        <i className="ti ti-info-circle"></i>
        Las pruebas se realizan con equipo OMICRON CMC 356 según protocolos IEC 60255 y procedimiento CPE6-PRU-ELEC-01.
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// REPORTES
// ─────────────────────────────────────────────────────────────────────
const REPORT_TEMPLATES = [
  { id:'RPT-001', title:'Resumen ejecutivo de gestión',       desc:'KPIs, estado de implementación, alertas activas y plan de acción. Ideal para presentación a gerencia.', icon:'ti-file-analytics', pages:'4-6 pág.',  format:'PDF' },
  { id:'RPT-002', title:'Inventario completo de dispositivos',desc:'Listado detallado de todos los relés, fusibles y disyuntores con sus ajustes vigentes y estado.',       icon:'ti-table',          pages:'8-12 pág.', format:'PDF/XLS' },
  { id:'RPT-003', title:'Informe de cambios — Rev.3 vs Rev.2',desc:'Diferencias detalladas entre revisiones: dispositivos modificados, justificación técnica y aprobadores.', icon:'ti-git-compare',    pages:'6-8 pág.',  format:'PDF' },
  { id:'RPT-004', title:'Trazabilidad de aprobaciones',       desc:'Historial completo del flujo propuesto → revisado → aprobado → implementado para cada cambio.',         icon:'ti-list-check',     pages:'3-5 pág.',  format:'PDF' },
  { id:'RPT-005', title:'Plan de mantenimiento próximos 6m',  desc:'Actividades programadas, vencimientos de revisión y visitas de campo hasta Nov 2025.',                  icon:'ti-calendar-event', pages:'4 pág.',    format:'PDF' },
  { id:'RPT-006', title:'Informe de pruebas de comisión.',     desc:'Resultados de todas las pruebas funcionales, primarias e inspecciones realizadas en Rev.3.',            icon:'ti-flask',          pages:'5-7 pág.',  format:'PDF' },
];

function ReportesScreen({ navigate }) {
  const [generating, setGenerating] = React.useState(null);

  const handleGenerate = id => {
    setGenerating(id);
    setTimeout(() => setGenerating(null), 2000);
  };

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Generación de Reportes</div>
          <div className="screen-sub">Informes técnicos y de gestión · Campo CPE-6 · Frontera Energy</div>
        </div>
      </div>

      {/* Last generated */}
      <div className="panel" style={{marginBottom:14}}>
        <div className="panel-header">
          <div className="panel-title"><i className="ti ti-history"></i>Reportes recientes</div>
        </div>
        <div className="panel-body">
          {[
            { name:'Resumen ejecutivo Q1 2025', fecha:'10 Abr 2025', size:'1.2 MB', icon:'ti-file-type-pdf' },
            { name:'Inventario dispositivos Rev.3', fecha:'28 Abr 2025', size:'0.8 MB', icon:'ti-file-type-pdf' },
            { name:'Informe cambios Rev.3 vs Rev.2', fecha:'28 Abr 2025', size:'1.4 MB', icon:'ti-file-type-pdf' },
          ].map((r, i) => (
            <div key={i} style={{display:'flex', alignItems:'center', gap:10, padding:'6px 0', borderBottom:'0.5px solid var(--border)'}}>
              <i className={`ti ${r.icon}`} style={{fontSize:20, color:'var(--crit)', flexShrink:0}}></i>
              <div style={{flex:1}}>
                <div style={{fontSize:12, color:'var(--t1)', fontWeight:500}}>{r.name}</div>
                <div style={{fontSize:10, color:'var(--t3)'}}>{r.fecha} · {r.size}</div>
              </div>
              <button className="btn-xs"><i className="ti ti-download"></i>Descargar</button>
            </div>
          ))}
        </div>
      </div>

      {/* Templates */}
      <div style={{fontSize:11, fontWeight:600, color:'var(--t3)', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:10}}>
        Generar nuevo reporte
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:10}}>
        {REPORT_TEMPLATES.map(r => (
          <div key={r.id} className="panel rpt-card">
            <div className="panel-body">
              <div style={{display:'flex', gap:12, alignItems:'flex-start', marginBottom:8}}>
                <div style={{width:40, height:40, borderRadius:8, background:'var(--fe-green-bg)', border:'0.5px solid var(--fe-green)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                  <i className={`ti ${r.icon}`} style={{fontSize:20, color:'var(--fe-green-l)'}}></i>
                </div>
                <div>
                  <div style={{fontSize:13, fontWeight:600, color:'var(--t1)', marginBottom:3}}>{r.title}</div>
                  <div style={{display:'flex', gap:6}}>
                    <span className="doc-tag">{r.pages}</span>
                    <span className="doc-tag">{r.format}</span>
                  </div>
                </div>
              </div>
              <div style={{fontSize:11, color:'var(--t2)', marginBottom:12, lineHeight:1.6}}>{r.desc}</div>
              <button
                className={`btn-pri${generating===r.id?' btn-loading':''}`}
                style={{width:'100%', justifyContent:'center'}}
                onClick={() => handleGenerate(r.id)}
                disabled={generating === r.id}
              >
                {generating === r.id
                  ? <><i className="ti ti-loader-2" style={{animation:'spin 1s linear infinite'}}></i>Generando...</>
                  : <><i className="ti ti-download"></i>Generar PDF</>
                }
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// USUARIOS
// ─────────────────────────────────────────────────────────────────────
const ROL_CFG = {
  ing_protecciones: { label:'Ing. Protecciones', color:'var(--fe-orange)',  bg:'var(--fe-orange-bg)', icon:'ti-shield-bolt' },
  ing_campo:        { label:'Ing. Campo',        color:'var(--info)',       bg:'var(--info-bg)',      icon:'ti-current-location' },
  supervisor:       { label:'Supervisor',        color:'var(--fe-green-l)', bg:'var(--fe-green-bg)', icon:'ti-user-check' },
  tecnico:          { label:'Técnico',           color:'var(--pend)',       bg:'var(--pend-bg)',      icon:'ti-tool' },
  auditor:          { label:'Auditor',           color:'var(--warn)',       bg:'var(--warn-bg)',      icon:'ti-clipboard-check' },
  solo_lectura:     { label:'Solo lectura',      color:'var(--t3)',         bg:'var(--elevated)',     icon:'ti-eye' },
  admin:            { label:'Administrador',     color:'var(--crit)',       bg:'var(--crit-bg)',      icon:'ti-settings' },
};

function UsuariosScreen({ navigate }) {
  const data = window.CPE6_DATA;
  const [filter, setFilter] = React.useState('');

  const filtered = filter
    ? data.users.filter(u => u.empresa.toLowerCase().includes(filter.toLowerCase()) || u.rol.includes(filter))
    : data.users;

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Gestión de Usuarios</div>
          <div className="screen-sub">Roles y permisos · Campo CPE-6</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn-pri"><i className="ti ti-user-plus"></i>Nuevo usuario</button>
        </div>
      </div>

      <div className="filter-row">
        <button className={`btn-ghost${filter==='' ? ' active':''}`} onClick={()=>setFilter('')}>Todos</button>
        <button className={`btn-ghost${filter==='CEN&T' ? ' active':''}`} onClick={()=>setFilter('CEN&T')}>CEN&T</button>
        <button className={`btn-ghost${filter==='Frontera' ? ' active':''}`} onClick={()=>setFilter('Frontera')}>Frontera Energy</button>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:10}}>
        {filtered.map(u => {
          const rol = ROL_CFG[u.rol] || { label:u.rol, color:'var(--t3)', bg:'var(--elevated)', icon:'ti-user' };
          return (
            <div key={u.id} className="panel usr-card">
              <div className="panel-body">
                <div style={{display:'flex', gap:12, alignItems:'center', marginBottom:10}}>
                  <div style={{
                    width:44, height:44, borderRadius:12, background:rol.bg,
                    border:`1.5px solid ${rol.color}40`,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontSize:15, fontWeight:700, color:rol.color, flexShrink:0
                  }}>{u.avatar}</div>
                  <div style={{flex:1, minWidth:0}}>
                    <div style={{fontSize:14, fontWeight:600, color:'var(--t1)'}}>{u.nombre}</div>
                    <div style={{fontSize:11, color:'var(--t3)'}}>{u.empresa}</div>
                    <span style={{
                      display:'inline-flex', alignItems:'center', gap:4,
                      background:rol.bg, color:rol.color, border:`0.5px solid ${rol.color}40`,
                      borderRadius:4, padding:'2px 7px', fontSize:10, fontWeight:500, marginTop:3
                    }}>
                      <i className={`ti ${rol.icon}`} style={{fontSize:11}}></i>{rol.label}
                    </span>
                  </div>
                  <div style={{
                    width:10, height:10, borderRadius:'50%',
                    background: u.activo ? 'var(--ok)' : 'var(--t3)',
                    flexShrink:0
                  }} title={u.activo ? 'Activo' : 'Inactivo'}></div>
                </div>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginBottom:8}}>
                  <div style={{background:'var(--elevated)', borderRadius:5, padding:'5px 8px'}}>
                    <div style={{fontSize:9.5, color:'var(--t3)', textTransform:'uppercase', letterSpacing:'0.04em'}}>Último acceso</div>
                    <div style={{fontSize:11, color:'var(--t2)', marginTop:2}}>{u.lastLogin}</div>
                  </div>
                  <div style={{background:'var(--elevated)', borderRadius:5, padding:'5px 8px'}}>
                    <div style={{fontSize:9.5, color:'var(--t3)', textTransform:'uppercase', letterSpacing:'0.04em'}}>Cambios registrados</div>
                    <div style={{fontSize:11, color:'var(--fe-green-l)', marginTop:2, fontWeight:600}}>{u.cambios}</div>
                  </div>
                </div>
                <div style={{fontSize:10, color:'var(--t3)', marginBottom:8}}>
                  <i className="ti ti-mail" style={{marginRight:4}}></i>{u.email}
                </div>
                <div style={{display:'flex', flexWrap:'wrap', gap:4}}>
                  {u.permisos.map(p => (
                    <span key={p} style={{
                      background:'var(--elevated)', color:'var(--t2)',
                      border:'0.5px solid var(--border)', borderRadius:3,
                      padding:'2px 6px', fontSize:10
                    }}>{p}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// COORDINACIÓN TCC (placeholder with SVG curves)
// ─────────────────────────────────────────────────────────────────────
function CoordinacionScreen({ navigate }) {
  const [selectedCurves, setSelectedCurves] = React.useState(['REL-001','REL-005','FUS-001']);

  const relays = ['REL-001','REL-005','REL-003','REL-004','REL-008','FUS-001','FUS-002'];
  const colors = {'REL-001':'#27A06C','REL-005':'#3B82F6','REL-003':'#F59E0B','REL-004':'#A78BFA','REL-008':'#E8612A','FUS-001':'#EF4444','FUS-002':'#EC4899'};

  const toggle = id => setSelectedCurves(prev =>
    prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]
  );

  // Generate simplified log-log TCC curve points
  const genCurve = (id) => {
    const configs = {
      'REL-001': { k:0.14, alpha:0.02, base:10,  I0:1.05 },
      'REL-005': { k:80,   alpha:2,    base:10,  I0:0.10 },
      'REL-003': { k:0.14, alpha:0.02, base:5,   I0:0.90 },
      'REL-004': { k:0.14, alpha:0.02, base:20,  I0:0.20 },
      'REL-008': { k:0.14, alpha:0.02, base:12,  I0:1.10 },
      'FUS-001': { k:1.5,  alpha:0.5,  base:100, I0:1.0  },
      'FUS-002': { k:1.2,  alpha:0.5,  base:125, I0:1.0  },
    };
    const c = configs[id] || configs['REL-001'];
    const pts = [];
    for (let logI = -0.2; logI <= 2.2; logI += 0.1) {
      const I = Math.pow(10, logI);
      const M = I / c.I0;
      if (M <= 1) continue;
      const t = c.k / (Math.pow(M, c.alpha) - 1) * (c.base / 10);
      if (t > 0 && t < 200 && isFinite(t)) {
        // Map to SVG: x = log(I)*width, y = log(t)
        const svgX = (logI + 0.2) / 2.4 * 480 + 70;
        const svgT = Math.log10(Math.max(0.01, t));
        const svgY = 340 - (svgT + 2) / 4 * 300;
        pts.push([svgX, Math.max(20, Math.min(340, svgY))]);
      }
    }
    return pts;
  };

  const toPath = pts => pts.length < 2 ? '' :
    `M ${pts[0][0]},${pts[0][1]} ` + pts.slice(1).map(p => `L ${p[0]},${p[1]}`).join(' ');

  // Grid lines for log scale
  const xGrids = [0.5,1,2,5,10,20,50,100,200].map(I => (Math.log10(I)+0.2)/2.4*480+70);
  const yGrids = [0.01,0.1,1,10,100].map(t => 340-(Math.log10(t)+2)/4*300);

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Coordinación de Protecciones (TCC)</div>
          <div className="screen-sub">Curvas tiempo-corriente · Campo CPE-6 · 13.8 kV</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn-sec"><i className="ti ti-download"></i>Exportar SVG</button>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'220px 1fr', gap:12}}>
        {/* Relay selector */}
        <div className="panel">
          <div className="panel-header"><div className="panel-title"><i className="ti ti-list"></i>Curvas visibles</div></div>
          <div className="panel-body">
            {relays.map(id => (
              <label key={id} style={{display:'flex', alignItems:'center', gap:8, marginBottom:8, cursor:'pointer', fontSize:12}}>
                <input type="checkbox" checked={selectedCurves.includes(id)} onChange={() => toggle(id)}
                  style={{accentColor:colors[id]}} />
                <span style={{width:14, height:3, background:colors[id], borderRadius:2, flexShrink:0}}></span>
                <span className="mono-tag" style={{borderColor:colors[id]+'60', color:colors[id]}}>{id}</span>
              </label>
            ))}
            <div style={{marginTop:10, paddingTop:10, borderTop:'0.5px solid var(--border)', fontSize:10, color:'var(--t3)', lineHeight:1.7}}>
              Las curvas se calculan con los ajustes vigentes de Rev.3.
              Para editar ajustes, ir a <button className="btn-link" onClick={() => navigate('ajuste')}>Ajuste / Detalle</button>.
            </div>
          </div>
        </div>

        {/* TCC Chart */}
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title"><i className="ti ti-chart-line"></i>Diagrama log-log · Tiempo-Corriente</div>
            <span style={{fontSize:10, color:'var(--t3)'}}>Base: 13.8 kV · In = 1A referencia</span>
          </div>
          <div className="panel-body">
            <svg width="100%" viewBox="0 0 620 380" style={{overflow:'visible', fontFamily:'inherit'}}>
              {/* Background */}
              <rect x={70} y={20} width={480} height={320} fill="var(--elevated)" rx={4}/>

              {/* Grid */}
              {xGrids.map((x,i) => <line key={'xg'+i} x1={x} y1={20} x2={x} y2={340} stroke="var(--border)" strokeWidth={0.5}/>)}
              {yGrids.map((y,i) => <line key={'yg'+i} x1={70} y1={y} x2={550} y2={y} stroke="var(--border)" strokeWidth={0.5}/>)}

              {/* Axis labels */}
              {[0.5,1,2,5,10,20,50,100,200].map((I,i) => (
                <text key={'xl'+i} x={xGrids[i]} y={358} textAnchor="middle" fontSize={9} fill="var(--t3)">{I}</text>
              ))}
              {[0.01,0.1,1,10,100].map((t,i) => (
                <text key={'yl'+i} x={62} y={yGrids[i]+3} textAnchor="end" fontSize={9} fill="var(--t3)">{t}</text>
              ))}
              <text x={310} y={375} textAnchor="middle" fontSize={10} fill="var(--t2)">Corriente (múltiplos de In)</text>
              <text x={15} y={180} textAnchor="middle" fontSize={10} fill="var(--t2)" transform="rotate(-90,15,180)">Tiempo de operación (s)</text>

              {/* Fault current indicator */}
              <line x1={420} y1={20} x2={420} y2={340} stroke="var(--crit)" strokeWidth={1} strokeDasharray="4 3" opacity={0.7}/>
              <text x={424} y={35} fontSize={9} fill="var(--crit)">Icc max</text>
              <text x={424} y={46} fontSize={8} fill="var(--t3)">≈50×In</text>

              {/* TCC Curves */}
              {selectedCurves.map(id => {
                const pts = genCurve(id);
                const path = toPath(pts);
                return path ? (
                  <path key={id} d={path} fill="none" stroke={colors[id]} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" opacity={0.9}/>
                ) : null;
              })}

              {/* CTI band (coordination time interval) */}
              <text x={555} y={180} fontSize={9} fill="var(--t3)" textAnchor="start">CTI</text>
              <text x={555} y={192} fontSize={8} fill="var(--t3)" textAnchor="start">≥0.3s</text>
            </svg>
          </div>
        </div>
      </div>

      <div className="info-footer">
        <i className="ti ti-info-circle"></i>
        Curvas calculadas usando estándar IEC 60255-151. CTI mínimo recomendado: 0.3 s. Para análisis completo exportar a ETAP / DIgSILENT.
      </div>
    </div>
  );
}

Object.assign(window, { PruebasScreen, ReportesScreen, UsuariosScreen, CoordinacionScreen });
