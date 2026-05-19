
// AjusteDetalle.jsx — Relay settings detail, traceability, technical notes
// Exports: AjusteDetalleScreen

function AdjCard({ k, v, vOld, changed, unit }) {
  return (
    <div className={`adj-card${changed ? ' adj-changed' : ''}`}>
      <div className="adj-k">{k}</div>
      <div className="adj-v-row">
        {changed && vOld && <span className="adj-v-old">{vOld}</span>}
        <span className="adj-v">{v}</span>
      </div>
      {unit && <div className="adj-unit">{unit}</div>}
      {changed && <div className="adj-badge"><i className="ti ti-git-diff"></i>Modificado Rev.3</div>}
    </div>
  );
}

function TraceStep({ icon, label, who, fecha, color }) {
  return (
    <div className="trace-step">
      <div className="trace-dot" style={{background: color || 'var(--fe-green-l)', borderColor: color || 'var(--fe-green-l)'}}>
        <i className={`ti ${icon}`} style={{fontSize:10, color:'#fff'}}></i>
      </div>
      <div className="trace-body">
        <div className="trace-label">{label}</div>
        <div className="trace-who">{who} · {fecha}</div>
      </div>
    </div>
  );
}

function AjusteDetalleScreen({ navigate, selectedDeviceId }) {
  const data = window.CPE6_DATA;
  const [devId, setDevId] = React.useState(selectedDeviceId || 'REL-001');
  const [showPrev, setShowPrev] = React.useState(false);

  const dev = React.useMemo(
    () => data.devices.find(d => d.id === devId) || data.devices[0],
    [devId, data.devices]
  );

  React.useEffect(() => { if (selectedDeviceId) setDevId(selectedDeviceId); }, [selectedDeviceId]);

  const estadoCfg = {
    'Implementado': { cls:'chip-ok',   icon:'ti-check' },
    'Pendiente':    { cls:'chip-warn', icon:'ti-clock' },
    'En revisión':  { cls:'chip-info', icon:'ti-refresh' },
  }[dev.estado] || { cls:'chip-default', icon:'ti-help' };

  const prevDev = data.devices[Math.max(0, data.devices.findIndex(d=>d.id===devId)-1)];
  const nextDev = data.devices[Math.min(data.devices.length-1, data.devices.findIndex(d=>d.id===devId)+1)];

  // Mock old values for changed fields (Rev.2 → Rev.3)
  const rev3Changes = {
    'REL-001': { 'Pickup (Ip)': '1.20×In', 'TDS': '0.20' },
    'REL-002': { 'Pendiente 1': '20%' },
    'REL-007': { 'Iop mín': '0.20×In' },
  };
  const oldVals = rev3Changes[dev.id] || {};

  const adjEntries = Object.entries(dev.ajuste || {});

  return (
    <div className="screen">
      {/* Header */}
      <div className="screen-header">
        <div>
          <div className="screen-title">Ajuste / Detalle</div>
          <div className="screen-sub">
            <button className="breadcrumb-link" onClick={() => navigate('dispositivos')}>Dispositivos</button>
            <i className="ti ti-chevron-right" style={{fontSize:12, color:'var(--t3)', margin:'0 4px'}}></i>
            <span style={{color:'var(--t1)'}}>{dev.id}</span>
          </div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn-ghost" onClick={() => setDevId(prevDev.id)} disabled={dev.id === data.devices[0].id}><i className="ti ti-chevron-left"></i>Anterior</button>
          <button className="btn-ghost" onClick={() => setDevId(nextDev.id)} disabled={dev.id === data.devices[data.devices.length-1].id}>Siguiente<i className="ti ti-chevron-right"></i></button>
          <button className="btn-sec"><i className="ti ti-file-export"></i>Exportar</button>
        </div>
      </div>

      {/* Device header card */}
      <div className="panel adj-header-card">
        <div className="adj-header-main">
          <div style={{display:'flex', alignItems:'center', gap:10, flexWrap:'wrap'}}>
            <span className="adj-tag">{dev.id}</span>
            <span className="fn-tag-lg">{dev.fn}</span>
            <span className={`chip ${estadoCfg.cls}`}><i className={`ti ${estadoCfg.icon}`}></i>{dev.estado}</span>
            {dev.prioridad === 'Crítica' && <span className="chip chip-crit"><i className="ti ti-alert-triangle"></i>Crítica</span>}
          </div>
          <div style={{marginTop:8, color:'var(--t2)', fontSize:12, lineHeight:1.7}}>
            <span style={{marginRight:16}}><i className="ti ti-file-description" style={{marginRight:4}}></i>{dev.desc}</span>
            <span style={{marginRight:16}}><i className="ti ti-map-pin" style={{marginRight:4}}></i>Zona {dev.zona}</span>
            <span style={{marginRight:16}}><i className="ti ti-cpu" style={{marginRight:4}}></i>{dev.fab} {dev.modelo}</span>
            <span style={{marginRight:16}}><i className="ti ti-topology-ring" style={{marginRight:4}}></i>{dev.barra}</span>
            <span><i className="ti ti-bolt" style={{marginRight:4}}></i>{dev.alim}</span>
          </div>
        </div>
        <div className="adj-header-meta">
          <div className="meta-row"><span className="meta-k">Revisión vigente</span><span className="meta-v meta-green">Rev.{dev.rev}</span></div>
          <div className="meta-row"><span className="meta-k">Implementado</span><span className="meta-v">{dev.fechaImpl || '—'}</span></div>
          <div className="meta-row"><span className="meta-k">Próx. revisión</span><span className={`meta-v ${dev.nextRev==='Vencido'?'meta-crit':''}`}>{dev.nextRev}</span></div>
          <div className="meta-row"><span className="meta-k">Responsable</span><span className="meta-v">{dev.resp}</span></div>
        </div>
      </div>

      {/* Settings grid */}
      <div className="panel" style={{marginTop:10}}>
        <div className="panel-header">
          <div className="panel-title"><i className="ti ti-adjustments-alt"></i>Ajustes vigentes — Rev.{dev.rev} · Aprobados {data.field.fechaEstudio}</div>
          <label style={{display:'flex', alignItems:'center', gap:6, fontSize:11, color:'var(--t2)', cursor:'pointer'}}>
            <input type="checkbox" checked={showPrev} onChange={e => setShowPrev(e.target.checked)} style={{accentColor:'var(--fe-green-l)'}} />
            Mostrar cambios vs. versión anterior
          </label>
        </div>
        <div className="panel-body">
          <div className="adj-grid">
            {adjEntries.map(([k, v]) => {
              if (k === '—' || k === '——') return null;
              const changed = showPrev && oldVals[k];
              return (
                <AdjCard key={k} k={k} v={v} vOld={oldVals[k]} changed={!!changed} />
              );
            })}
          </div>
        </div>
      </div>

      {/* Traceability + Justification */}
      <div className="adj-bottom-grid" style={{marginTop:10}}>
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title"><i className="ti ti-list-check"></i>Trazabilidad del cambio</div>
          </div>
          <div className="panel-body">
            <div className="trace-list">
              <TraceStep icon="ti-pencil"        label="Propuesto"    who="Ing. A. Torres"  fecha="08 Abr 2025" color="var(--info)" />
              <TraceStep icon="ti-eye"           label="Revisado"     who="Ing. C. Ramírez" fecha="15 Abr 2025" color="var(--pend)" />
              <TraceStep icon="ti-circle-check"  label="Aprobado"     who="Ing. L. Vargas"  fecha="20 Abr 2025" color="var(--fe-orange)" />
              <TraceStep icon="ti-bolt"          label="Implementado" who="Téc. F. Mora"    fecha="28 Abr 2025" color="var(--fe-green-l)" />
            </div>
          </div>
        </div>
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title"><i className="ti ti-notes"></i>Justificación técnica</div>
          </div>
          <div className="panel-body">
            <p style={{fontSize:12, color:'var(--t2)', lineHeight:1.7, margin:0}}>
              Ajustes revisados en el contexto de la integración de la planta HFO (SOENERGY) al sistema eléctrico del campo CPE-6.
              Los nuevos aportes de cortocircuito de la generación HFO modificaron los flujos en las barras 13.8 kV de zonas Central y Sur,
              requiriendo reajuste de umbrales de sobrecorriente para mantener selectividad y sensibilidad adecuadas.
              Coordinado con los relés aguas arriba; margen de selectividad mínimo: 0.3 s. Conforme a IEEE Std C37.2 y procedimiento OPR-ELEC-03.
            </p>
            <div style={{marginTop:12, display:'flex', gap:8, flexWrap:'wrap'}}>
              <span className="doc-tag"><i className="ti ti-paperclip"></i>Estudio Rev.3 — CPE6-PRT-2025-03.pdf</span>
              <span className="doc-tag"><i className="ti ti-paperclip"></i>Acta aprobación — APR-2025-018.pdf</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action bar */}
      <div className="adj-action-bar">
        <button className="btn-sec"><i className="ti ti-git-compare"></i>Comparar con Rev.2</button>
        <button className="btn-sec"><i className="ti ti-chart-line"></i>Ver curva TCC</button>
        <button className="btn-sec" onClick={() => navigate('pruebas')}><i className="ti ti-flask"></i>Ver pruebas</button>
        <button className="btn-pri"><i className="ti ti-edit"></i>Proponer cambio</button>
      </div>
    </div>
  );
}

Object.assign(window, { AjusteDetalleScreen });
