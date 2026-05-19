
// Alertas.jsx — Alert management with KPIs and actions
// Exports: AlertasScreen

function AlertItem({ a, onTag, navigate }) {
  const cfg = {
    critico:    { cls:'alert-crit', icon:'ti-alert-triangle', label:'Crítico' },
    advertencia:{ cls:'alert-warn', icon:'ti-alert-circle',   label:'Advertencia' },
    info:       { cls:'alert-info', icon:'ti-info-circle',    label:'Info' },
    ok:         { cls:'alert-ok',   icon:'ti-circle-check',   label:'OK' },
  }[a.nivel] || { cls:'alert-info', icon:'ti-info-circle', label:'Info' };

  return (
    <div className={`alert-full-item ${cfg.cls}`}>
      <div className="alert-full-header">
        <div className="alert-full-title">
          <i className={`ti ${cfg.icon}`}></i>
          {a.titulo}
        </div>
        <div style={{display:'flex', gap:6, alignItems:'center', flexShrink:0}}>
          <span className={`chip chip-${a.nivel === 'critico' ? 'crit' : a.nivel === 'advertencia' ? 'warn' : a.nivel === 'ok' ? 'ok' : 'info'}`} style={{fontSize:10}}>
            {cfg.label}
          </span>
          {a.tag && (
            <button className="btn-xs" onClick={() => { onTag(a.tag); navigate('ajuste'); }}>
              <i className="ti ti-arrow-right"></i>{a.tag}
            </button>
          )}
        </div>
      </div>
      <div className="alert-full-desc">{a.desc}</div>
      <div className="alert-full-footer">
        <div style={{display:'flex', gap:16, fontSize:10, color:'var(--t3)', flexWrap:'wrap'}}>
          <span><i className="ti ti-calendar" style={{marginRight:3}}></i>Generada: {a.fecha}</span>
          {a.vence && a.vence !== 'En proceso' && a.vence !== 'Vencido' && (
            <span style={{color:'var(--warn)'}}><i className="ti ti-clock" style={{marginRight:3}}></i>Vence: {a.vence}</span>
          )}
          {a.vence === 'Vencido' && (
            <span style={{color:'var(--crit)'}}><i className="ti ti-clock-x" style={{marginRight:3}}></i>Vencido</span>
          )}
          {a.vence === 'En proceso' && (
            <span style={{color:'var(--info)'}}><i className="ti ti-refresh" style={{marginRight:3}}></i>En proceso</span>
          )}
          <span className={`tipo-tag tipo-${a.tipo}`}>{a.tipo}</span>
        </div>
        {a.nivel !== 'ok' && (
          <div style={{display:'flex', gap:6}}>
            <button className="btn-xs"><i className="ti ti-user-plus"></i>Asignar</button>
            <button className="btn-xs btn-xs-ok"><i className="ti ti-check"></i>Marcar resuelta</button>
          </div>
        )}
      </div>
    </div>
  );
}

function AlertasScreen({ navigate, setSelectedDeviceId }) {
  const data = window.CPE6_DATA;
  const [filter, setFilter] = React.useState('todos');

  const niveles = ['critico','advertencia','info','ok'];
  const counts = {};
  niveles.forEach(n => { counts[n] = data.alerts.filter(a => a.nivel === n).length; });

  const filtered = filter === 'todos' ? data.alerts : data.alerts.filter(a => a.nivel === filter);

  const handleTag = (tagId) => {
    if (setSelectedDeviceId) setSelectedDeviceId(tagId);
  };

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Alertas y Notificaciones</div>
          <div className="screen-sub">Estado de cumplimiento y seguimiento · Campo CPE-6</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn-sec"><i className="ti ti-bell-off"></i>Silenciar todo</button>
          <button className="btn-sec"><i className="ti ti-download"></i>Exportar</button>
        </div>
      </div>

      {/* KPI strip */}
      <div className="alert-kpi-row">
        {[
          { nivel:'todos',       label:'Todas',       count:data.alerts.length, color:'var(--t2)' },
          { nivel:'critico',     label:'Críticas',    count:counts.critico,     color:'var(--crit)' },
          { nivel:'advertencia', label:'Advertencias',count:counts.advertencia, color:'var(--warn)' },
          { nivel:'info',        label:'Info',        count:counts.info,        color:'var(--info)' },
          { nivel:'ok',          label:'Resueltas',   count:counts.ok,          color:'var(--ok)' },
        ].map(k => (
          <button key={k.nivel}
            className={`alert-kpi-btn${filter === k.nivel ? ' active' : ''}`}
            style={{'--kn-color': k.color}}
            onClick={() => setFilter(k.nivel)}>
            <span style={{fontSize:24, fontWeight:700, color:filter===k.nivel ? k.color : 'var(--t2)'}}>{k.count}</span>
            <span style={{fontSize:11, color:'var(--t3)'}}>{k.label}</span>
          </button>
        ))}
      </div>

      <div className="alert-layout">
        {/* Alert list */}
        <div className="alert-list-col">
          {filtered.length === 0 ? (
            <div style={{textAlign:'center', padding:'40px', color:'var(--t3)'}}>
              <i className="ti ti-bell-off" style={{fontSize:32, display:'block', marginBottom:8, opacity:0.4}}></i>
              No hay alertas para este filtro
            </div>
          ) : (
            filtered.map(a => (
              <AlertItem key={a.id} a={a} onTag={handleTag} navigate={navigate} />
            ))
          )}
        </div>

        {/* Side panel */}
        <div className="alert-side-col">
          {/* KPI indicators */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title"><i className="ti ti-report-analytics"></i>Indicadores de gestión</div>
            </div>
            <div className="panel-body">
              {[
                { label:'Ajustes implementados Rev.3',     val:'68%', color:'var(--ok)',    pct:68 },
                { label:'Dispositivos rev. vigente',       val:'88%', color:'var(--ok)',    pct:88 },
                { label:'Tiempo promedio implementación',  val:'14 d',color:'var(--warn)',  pct:47 },
                { label:'Cumplimiento plan de auditoría',  val:'100%',color:'var(--ok)',    pct:100 },
              ].map(ind => (
                <div key={ind.label} className="indicator-row">
                  <div style={{display:'flex', justifyContent:'space-between', fontSize:11, marginBottom:4}}>
                    <span style={{color:'var(--t2)'}}>{ind.label}</span>
                    <span style={{color:ind.color, fontWeight:600}}>{ind.val}</span>
                  </div>
                  <div className="prog-track" style={{height:4}}>
                    <div className="prog-fill" style={{width:ind.pct+'%', background:ind.color, height:4}} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming actions */}
          <div className="panel" style={{marginTop:10}}>
            <div className="panel-header">
              <div className="panel-title"><i className="ti ti-calendar-event"></i>Próximas acciones</div>
              <button className="btn-ghost" onClick={() => navigate('calendario')}>Ver calendario</button>
            </div>
            <div className="panel-body">
              {[
                { icon:'ti-map-pin',    cls:'alert-ok',   title:'Visita campo — Zona Sur',   desc:'Impl. REL-003, REL-009 · 5 ajustes', fecha:'12 May 2025' },
                { icon:'ti-file-check', cls:'alert-info', title:'Auditoría Q2 2025',          desc:'Todos los dispositivos · Rev.4', fecha:'Jul 2025' },
                { icon:'ti-clock',      cls:'alert-warn', title:'Límite revisión 8 disp.',    desc:'Zona Sur (5) + Norte (3)',       fecha:'30 Jun 2025' },
              ].map((item, i) => (
                <div key={i} className={`alert-item ${item.cls}`} style={{marginBottom:6, cursor:'pointer'}} onClick={() => navigate('calendario')}>
                  <div className="alert-title"><i className={`ti ${item.icon}`}></i>{item.title}</div>
                  <div className="alert-sub">{item.desc}</div>
                  <div className="alert-time"><i className="ti ti-calendar"></i>{item.fecha}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AlertasScreen });
