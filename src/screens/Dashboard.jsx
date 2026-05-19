
// Dashboard.jsx — KPIs, alertas, timeline, flujo de aprobación
// Exports: DashboardScreen

function KpiCard({ n, label, sub, color, pct, onClick, active }) {
  return (
    <div className={`kpi-card${active ? ' kpi-active' : ''}`} onClick={onClick} style={{ '--kpi-color': color }}>
      <div className="kpi-n" style={{ color }}>{n}</div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-sub">{sub}</div>
      <div className="kpi-bar-track">
        <div className="kpi-bar-fill" style={{ width: pct+'%', background: color }} />
      </div>
    </div>
  );
}

function ZoneProgress({ zona, total, impl, pct }) {
  const color = pct >= 85 ? 'var(--ok)' : pct >= 60 ? 'var(--warn)' : 'var(--crit)';
  return (
    <div className="zone-prog">
      <div className="zone-prog-header">
        <span className="zone-name">Zona {zona}</span>
        <span style={{ color, fontSize:12, fontWeight:600 }}>{pct}% · {impl}/{total}</span>
      </div>
      <div className="prog-track">
        <div className="prog-fill" style={{ width: pct+'%', background: color }} />
      </div>
    </div>
  );
}

function FlowStep({ label, icon, stage, active }) {
  const cls = active ? 'flow-step-active' : stage === 'done' ? 'flow-step-done' : 'flow-step-idle';
  return (
    <div className={`flow-step ${cls}`}>
      <i className={`ti ${icon}`} style={{ fontSize:16, display:'block', marginBottom:3 }}></i>
      <span>{label}</span>
    </div>
  );
}

function ApprovalFlow() {
  const data = window.CPE6_DATA;
  const counts = { propuesto:0, revision:0, aprobacion:0, implementacion:0 };
  data.approvals.forEach(a => { if (counts[a.stage] !== undefined) counts[a.stage]++; });
  return (
    <div className="approval-flow-wrap">
      <div className="section-label">Flujo de aprobación activo</div>
      <div className="flow-row">
        <div className="flow-step flow-step-done">
          <i className="ti ti-file-text" style={{fontSize:15,display:'block',marginBottom:3}}></i>
          <span>Propuesto</span>
          <span className="flow-count">{counts.propuesto}</span>
        </div>
        <i className="ti ti-chevron-right flow-arrow"></i>
        <div className="flow-step flow-step-done">
          <i className="ti ti-eye" style={{fontSize:15,display:'block',marginBottom:3}}></i>
          <span>Revisión</span>
          <span className="flow-count">{counts.revision}</span>
        </div>
        <i className="ti ti-chevron-right flow-arrow"></i>
        <div className="flow-step flow-step-active">
          <i className="ti ti-circle-check" style={{fontSize:15,display:'block',marginBottom:3}}></i>
          <span>Aprobación</span>
          <span className="flow-count">{counts.aprobacion}</span>
        </div>
        <i className="ti ti-chevron-right flow-arrow"></i>
        <div className="flow-step flow-step-idle">
          <i className="ti ti-bolt" style={{fontSize:15,display:'block',marginBottom:3}}></i>
          <span>Implementado</span>
          <span className="flow-count">{counts.implementacion}</span>
        </div>
      </div>
      <div className="flow-note">
        {counts.implementacion} pendiente de implementación · {counts.aprobacion + counts.revision} en proceso de revisión
      </div>
    </div>
  );
}

function TlItem({ dot, title, meta }) {
  return (
    <div className="tl-item">
      <div className={`tl-dot tl-dot-${dot}`}></div>
      <div className="tl-body">
        <div className="tl-title">{title}</div>
        <div className="tl-meta">{meta}</div>
      </div>
    </div>
  );
}

function AlertBanner({ a, navigate }) {
  const cfg = {
    critico:    { cls:'alert-crit',  icon:'ti-alert-triangle' },
    advertencia:{ cls:'alert-warn',  icon:'ti-alert-circle' },
    info:       { cls:'alert-info',  icon:'ti-info-circle' },
    ok:         { cls:'alert-ok',    icon:'ti-circle-check' },
  }[a.nivel] || { cls:'alert-info', icon:'ti-info-circle' };
  return (
    <div className={`alert-item ${cfg.cls}`} onClick={() => navigate('alertas')} style={{cursor:'pointer'}}>
      <div className="alert-title"><i className={`ti ${cfg.icon}`}></i>{a.titulo}</div>
      <div className="alert-sub">{a.desc}</div>
      {a.vence && <div className="alert-time"><i className="ti ti-clock" style={{fontSize:11}}></i> {a.vence}</div>}
    </div>
  );
}

// Mini donut SVG chart
function DonutChart({ pct, color, size=68 }) {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--border)" strokeWidth="7"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth="7"
        strokeDasharray={`${dash} ${circ - dash}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}
      />
      <text x={size/2} y={size/2 + 5} textAnchor="middle"
        fill={color} fontSize="14" fontWeight="700" fontFamily="inherit">{pct}%</text>
    </svg>
  );
}

function DashboardScreen({ navigate }) {
  const data = window.CPE6_DATA;
  const [activeKpi, setActiveKpi] = React.useState('todos');
  const { kpis } = data;

  const implPct = Math.round((kpis.implementados / kpis.total) * 100);
  const porZona = kpis.porZona;

  const critAlerts = data.alerts.filter(a => a.nivel === 'critico');
  const warnAlerts = data.alerts.filter(a => a.nivel === 'advertencia');

  return (
    <div className="screen">
      {/* Screen header */}
      <div className="screen-header">
        <div>
          <div className="screen-title">Dashboard</div>
          <div className="screen-sub">Campo CPE-6 · Estudio vigente: <strong>{data.field.estudioVigente}</strong> · Actualizado: {data.field.fechaEstudio}</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <div className="hdr-badge hdr-badge-ok"><i className="ti ti-circle-dot"></i>{data.field.estudioVigente} vigente</div>
          <div className="hdr-badge hdr-badge-crit"><i className="ti ti-alert-triangle"></i>{kpis.alertasCriticas} alertas críticas</div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="kpi-row">
        <KpiCard n={kpis.total}           label="Total dispositivos"   sub="Relés, fusibles, disyuntores"  color="var(--fe-green-l)" pct={100} active={activeKpi==='todos'}        onClick={() => setActiveKpi('todos')} />
        <KpiCard n={kpis.implementados}   label="Implementados"        sub={`Rev.3 · ${implPct}%`}         color="var(--ok)"         pct={implPct} active={activeKpi==='impl'}   onClick={() => setActiveKpi('impl')} />
        <KpiCard n={kpis.pendientes}      label="Pendientes"           sub="De implementar en campo"       color="var(--warn)"       pct={Math.round(kpis.pendientes/kpis.total*100)} active={activeKpi==='pend'} onClick={() => setActiveKpi('pend')} />
        <KpiCard n={kpis.enRevision}      label="En revisión"          sub="Proceso de aprobación"         color="var(--info)"       pct={Math.round(kpis.enRevision/kpis.total*100)} active={activeKpi==='rev'}  onClick={() => setActiveKpi('rev')} />
        <KpiCard n={kpis.alertasCriticas} label="Alertas críticas"     sub="Revisión vencida / urgente"    color="var(--crit)"       pct={Math.round(kpis.alertasCriticas/kpis.total*100)} active={activeKpi==='crit'} onClick={() => setActiveKpi('crit')} />
      </div>

      {/* Main grid */}
      <div className="dash-grid-2">
        {/* Left column */}
        <div style={{display:'flex', flexDirection:'column', gap:12}}>
          {/* Zone progress */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title"><i className="ti ti-chart-bar"></i>Implementación por zona</div>
              <div style={{display:'flex', alignItems:'center', gap:12}}>
                <DonutChart pct={implPct} color="var(--fe-green-l)" size={52} />
                <div>
                  <div style={{fontSize:11, color:'var(--t2)'}}>Implementación global</div>
                  <div style={{fontSize:18, fontWeight:700, color:'var(--fe-green-l)'}}>{kpis.implementados}/{kpis.total}</div>
                </div>
              </div>
            </div>
            <div className="panel-body">
              {Object.entries(porZona).map(([zona, z]) => (
                <ZoneProgress key={zona} zona={zona} total={z.total} impl={z.implementados} pct={Math.round(z.implementados/z.total*100)} />
              ))}
              <div style={{height:1, background:'var(--border)', margin:'14px 0'}}></div>
              <ApprovalFlow />
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{display:'flex', flexDirection:'column', gap:12}}>
          {/* Activity timeline */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title"><i className="ti ti-clock-hour-4"></i>Actividad reciente</div>
              <button className="btn-ghost" onClick={() => navigate('dispositivos')}>Ver todo</button>
            </div>
            <div className="panel-body">
              <div className="tl-list">
                <TlItem dot="ok"   title="REL-012 — Ajuste implementado"         meta="Función 51N · Zona Norte · C. Ramírez · hace 3 días" />
                <TlItem dot="ok"   title="REL-015 — Nuevo relé 64REF instalado"  meta="Función 51N tierra restringida · Zona Norte · 10 May 2025" />
                <TlItem dot="warn" title="REL-003 — Cambio propuesto pendiente"  meta="Función 67 · Zona Sur · Revisión requerida · hace 3 días" />
                <TlItem dot="ok"   title="Rev.3 publicada y aprobada"            meta="Integración HFO — 15 dispositivos actualizados · 28 Abr 2025" />
                <TlItem dot="warn" title="REL-006 — Revisión de vida útil vencida" meta="Función 79 · Zona Central · Requiere atención" />
                <TlItem dot="ok"   title="Auditoría Q1 2025 completada"          meta="38 dispositivos verificados · sin discrepancias · 10 Abr 2025" />
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title"><i className="ti ti-report-analytics"></i>Indicadores de gestión</div>
            </div>
            <div className="panel-body">
              <div className="stat-grid">
                {[
                  { label:'Tiempo medio implementación', val:'14 días', color:'var(--warn)' },
                  { label:'Dispositivos con rev. vigente', val:'88%',   color:'var(--ok)' },
                  { label:'Cumplimiento auditoría Q1',     val:'100%',  color:'var(--ok)' },
                  { label:'Cambios aprobados Rev.3',       val:'15',    color:'var(--info)' },
                ].map(s => (
                  <div key={s.label} className="stat-mini-card">
                    <div className="stat-mini-val" style={{color:s.color}}>{s.val}</div>
                    <div className="stat-mini-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts section */}
      <div className="panel" style={{marginTop:12}}>
        <div className="panel-header">
          <div className="panel-title"><i className="ti ti-bell-ringing" style={{color:'var(--crit)'}}></i>Alertas activas — acción requerida</div>
          <button className="btn-ghost" onClick={() => navigate('alertas')}>Ver todas</button>
        </div>
        <div className="panel-body">
          <div className="alerts-grid">
            {[...critAlerts, ...warnAlerts].slice(0,4).map(a => (
              <AlertBanner key={a.id} a={a} navigate={navigate} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DashboardScreen });
