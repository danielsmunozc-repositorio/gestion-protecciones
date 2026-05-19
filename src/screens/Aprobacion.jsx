
// Aprobacion.jsx — Kanban approval workflow board
// Exports: AprobacionScreen

const STAGES = [
  { id:'propuesto',       label:'Propuesto',       icon:'ti-file-text',      color:'var(--pend)' },
  { id:'revision',        label:'En Revisión',      icon:'ti-eye',            color:'var(--info)' },
  { id:'aprobacion',      label:'En Aprobación',    icon:'ti-circle-check',   color:'var(--fe-orange)' },
  { id:'implementacion',  label:'Por Implementar',  icon:'ti-bolt',           color:'var(--ok)' },
];

function ApprovalCard({ apr, onView, navigate }) {
  const staged = {
    propuesto:      { cls:'chip-pend', icon:'ti-file-text' },
    revision:       { cls:'chip-info', icon:'ti-eye' },
    aprobacion:     { cls:'chip-warn', icon:'ti-circle-check' },
    implementacion: { cls:'chip-ok',   icon:'ti-bolt' },
  }[apr.stage] || { cls:'chip-default', icon:'ti-help' };

  return (
    <div className={`apr-card${apr.urgente ? ' apr-urgent' : ''}`}>
      {apr.urgente && (
        <div className="apr-urgent-bar"><i className="ti ti-alert-triangle"></i>Urgente</div>
      )}
      <div className="apr-card-header">
        <span className="mono-tag">{apr.tag}</span>
        <span className="fn-tag" style={{fontSize:10}}>{apr.fn}</span>
        <span className={`zone-pill zone-${apr.zona.toLowerCase()}`} style={{fontSize:9.5}}>{apr.zona}</span>
      </div>
      <div className="apr-card-action">{apr.accion}</div>
      <div className="apr-card-desc">{apr.desc}</div>
      <div className="apr-card-footer">
        <div style={{fontSize:10, color:'var(--t3)'}}>
          <i className="ti ti-user" style={{marginRight:3}}></i>{apr.propuestoPor}
        </div>
        <div style={{fontSize:10, color:'var(--t3)'}}>
          <i className="ti ti-calendar" style={{marginRight:3}}></i>{apr.fechaProp}
        </div>
      </div>
      {apr.aprobadoPor && (
        <div style={{fontSize:10, color:'var(--ok)', marginTop:4, display:'flex', alignItems:'center', gap:4}}>
          <i className="ti ti-circle-check"></i>Aprobado por {apr.aprobadoPor}
        </div>
      )}
      <div style={{display:'flex', gap:6, marginTop:8}}>
        <button className="btn-xs" onClick={() => navigate('ajuste')}>
          <i className="ti ti-eye"></i>Ver detalle
        </button>
        {apr.stage === 'implementacion' && (
          <button className="btn-xs btn-xs-ok"><i className="ti ti-check"></i>Marcar impl.</button>
        )}
        {apr.stage === 'aprobacion' && (
          <button className="btn-xs btn-xs-ok"><i className="ti ti-circle-check"></i>Aprobar</button>
        )}
        {apr.stage === 'revision' && (
          <button className="btn-xs btn-xs-ok"><i className="ti ti-eye-check"></i>Revisar</button>
        )}
      </div>
    </div>
  );
}

function KanbanCol({ stage, items, navigate }) {
  return (
    <div className="kanban-col">
      <div className="kanban-col-header" style={{'--stage-color': stage.color}}>
        <i className={`ti ${stage.icon}`} style={{color:stage.color}}></i>
        <span className="kanban-col-title">{stage.label}</span>
        <span className="kanban-count">{items.length}</span>
      </div>
      <div className="kanban-cards">
        {items.length === 0 ? (
          <div className="kanban-empty">
            <i className="ti ti-inbox" style={{fontSize:22, display:'block', marginBottom:6, opacity:0.3}}></i>
            Sin elementos
          </div>
        ) : (
          items.map(apr => (
            <ApprovalCard key={apr.id} apr={apr} navigate={navigate} />
          ))
        )}
      </div>
    </div>
  );
}

function AprobacionScreen({ navigate }) {
  const data = window.CPE6_DATA;
  const [filter, setFilter] = React.useState('');

  const filtered = React.useMemo(() => {
    if (!filter) return data.approvals;
    return data.approvals.filter(a =>
      a.tag.toLowerCase().includes(filter.toLowerCase()) ||
      a.zona.toLowerCase().includes(filter.toLowerCase()) ||
      a.accion.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter, data.approvals]);

  const byStage = STAGES.reduce((acc, s) => {
    acc[s.id] = filtered.filter(a => a.stage === s.id);
    return acc;
  }, {});

  const total = data.approvals.length;
  const urgentes = data.approvals.filter(a => a.urgente).length;

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Flujo de Aprobación</div>
          <div className="screen-sub">Gestión de cambios propuestos · Campo CPE-6 · {total} solicitudes activas</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn-pri"><i className="ti ti-plus"></i>Nuevo cambio</button>
        </div>
      </div>

      {/* Summary bar */}
      <div className="apr-summary">
        {STAGES.map(s => {
          const count = (data.approvals.filter(a => a.stage === s.id)).length;
          return (
            <div key={s.id} className="apr-sum-item">
              <div style={{fontSize:22, fontWeight:700, color:s.color}}>{count}</div>
              <div style={{fontSize:11, color:'var(--t2)'}}>{s.label}</div>
            </div>
          );
        })}
        <div className="apr-sum-divider"></div>
        <div className="apr-sum-item">
          <div style={{fontSize:22, fontWeight:700, color:'var(--crit)'}}>{urgentes}</div>
          <div style={{fontSize:11, color:'var(--t2)'}}>Urgentes</div>
        </div>
        <div className="apr-sum-item">
          <div style={{fontSize:22, fontWeight:700, color:'var(--t2)'}}>{total}</div>
          <div style={{fontSize:11, color:'var(--t2)'}}>Total activas</div>
        </div>
      </div>

      {/* Filter */}
      <div style={{marginBottom:12}}>
        <div className="search-wrap" style={{maxWidth:320}}>
          <i className="ti ti-search search-icon"></i>
          <input className="search-input" placeholder="Filtrar por TAG, zona, acción..."
            value={filter} onChange={e => setFilter(e.target.value)} />
        </div>
      </div>

      {/* Kanban board */}
      <div className="kanban-board">
        {STAGES.map(s => (
          <KanbanCol key={s.id} stage={s} items={byStage[s.id] || []} navigate={navigate} />
        ))}
      </div>

      {/* Info footer */}
      <div className="info-footer">
        <i className="ti ti-info-circle"></i>
        El flujo de aprobación sigue el procedimiento OPR-ELEC-03: Propuesto → Revisado (CEN&T) → Aprobado (Supervisor Frontera) → Implementado en campo
      </div>
    </div>
  );
}

Object.assign(window, { AprobacionScreen });
