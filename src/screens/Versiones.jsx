
// Versiones.jsx — Version control, diff view, change history
// Exports: VersionesScreen

function DiffLine({ type, text }) {
  const cfg = {
    add:  { cls:'diff-add',  prefix:'+ ' },
    rem:  { cls:'diff-rem',  prefix:'− ' },
    ctx:  { cls:'diff-ctx',  prefix:'  ' },
    head: { cls:'diff-head', prefix:'' },
  }[type] || { cls:'diff-ctx', prefix:'' };
  return (
    <div className={`diff-line ${cfg.cls}`}>
      {cfg.prefix && <span className="diff-prefix">{cfg.prefix}</span>}
      <span>{text}</span>
    </div>
  );
}

function VersionCard({ v, active, onClick }) {
  return (
    <div className={`ver-card${active ? ' ver-active' : ''}`} onClick={onClick}>
      <div className="ver-card-head">
        <div>
          <div style={{display:'flex', alignItems:'center', gap:8}}>
            <span className="ver-rev-tag">{v.rev}</span>
            <span className={`chip ${v.current ? 'chip-ok' : 'chip-default'}`} style={{fontSize:10}}>
              <i className={`ti ${v.current ? 'ti-circle-dot' : 'ti-archive'}`}></i>
              {v.current ? 'Vigente' : 'Archivada'}
            </span>
          </div>
          <div style={{fontSize:10, color:'var(--t3)', marginTop:4}}>{v.date} · {v.author}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:22, fontWeight:700, color: v.current ? 'var(--ok)' : 'var(--t3)'}}>{v.cambios}</div>
          <div style={{fontSize:10, color:'var(--t3)'}}>cambios</div>
        </div>
      </div>
      <div className="ver-card-body">
        <div style={{fontSize:11, color:'var(--t2)', marginBottom:6}}>
          <i className="ti ti-notes" style={{fontSize:12, marginRight:4}}></i>{v.motivo}
        </div>
        {v.items.map(item => (
          <div key={item.k} style={{display:'flex', justifyContent:'space-between', fontSize:11, marginBottom:3}}>
            <span style={{color:'var(--t3)'}}>{item.k}</span>
            <span style={{color:'var(--t2)', fontWeight:500}}>{item.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VersionesScreen({ navigate }) {
  const data = window.CPE6_DATA;
  const [selectedRev, setSelectedRev] = React.useState('Rev.3');
  const [compareRev, setCompareRev] = React.useState('Rev.2');

  const selV = data.versions.find(v => v.rev === selectedRev) || data.versions[0];
  const cmpV = data.versions.find(v => v.rev === compareRev);

  const compareOptions = data.versions.filter(v => v.rev !== selectedRev).map(v => v.rev);

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Control de Versiones</div>
          <div className="screen-sub">Historial de revisiones del estudio de coordinación · Campo CPE-6</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn-pri"><i className="ti ti-git-merge"></i>Nueva revisión</button>
          <button className="btn-sec"><i className="ti ti-download"></i>Exportar Rev.3</button>
        </div>
      </div>

      <div className="ver-layout">
        {/* Version list */}
        <div className="ver-list-col">
          <div style={{fontSize:11, fontWeight:600, color:'var(--t3)', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:10}}>
            Revisiones — {data.versions.length} versiones
          </div>
          {data.versions.map(v => (
            <VersionCard
              key={v.rev}
              v={v}
              active={v.rev === selectedRev}
              onClick={() => setSelectedRev(v.rev)}
            />
          ))}
        </div>

        {/* Detail panel */}
        <div className="ver-detail-col">
          {/* Revision detail header */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">
                <i className="ti ti-file-code-2"></i>{selV.rev} — {selV.motivo}
              </div>
              <div style={{display:'flex', gap:8, alignItems:'center'}}>
                <span style={{fontSize:11, color:'var(--t3)'}}>Comparar con:</span>
                <select className="fsel" value={compareRev} onChange={e => setCompareRev(e.target.value)}>
                  {compareOptions.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>
            <div className="panel-body">
              <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:14}}>
                {[
                  { label:'Fecha de publicación', val:selV.date },
                  { label:'Autor del estudio',    val:selV.author },
                  { label:'Aprobado por',         val:selV.aprobadoPor },
                  { label:'Total de cambios',     val:selV.cambios + ' ajustes' },
                ].map(m => (
                  <div key={m.label} style={{background:'var(--elevated)', borderRadius:7, padding:'9px 12px'}}>
                    <div style={{fontSize:10, color:'var(--t3)', marginBottom:3}}>{m.label}</div>
                    <div style={{fontSize:13, fontWeight:600, color:'var(--t1)'}}>{m.val}</div>
                  </div>
                ))}
              </div>
              <div style={{fontSize:12, color:'var(--t2)', lineHeight:1.7, padding:'10px 12px', background:'var(--elevated)', borderRadius:8, borderLeft:'3px solid var(--fe-green)'}}>
                <strong style={{color:'var(--t1)'}}>Alcance:</strong> {selV.alcance}
              </div>
            </div>
          </div>

          {/* Diff view */}
          {selV.diffs.length > 0 && cmpV && (
            <div className="panel" style={{marginTop:10}}>
              <div className="panel-header">
                <div className="panel-title">
                  <i className="ti ti-file-diff"></i>Cambios: {selV.rev} vs {compareRev}
                </div>
                <span style={{fontSize:11, color:'var(--t3)'}}>
                  {selV.diffs.length} modificaciones · {selV.diffs.filter(d=>!d.rem).length} adiciones
                </span>
              </div>
              <div className="panel-body">
                <div className="diff-view">
                  {selV.diffs.map((d, i) => (
                    <React.Fragment key={i}>
                      {(i === 0 || selV.diffs[i-1].tag !== d.tag) && (
                        <DiffLine type="head" text={`${d.tag} · ${d.fn} · Zona ${d.zona}`} />
                      )}
                      {d.rem && <DiffLine type="rem" text={d.rem} />}
                      {d.add && <DiffLine type="add" text={d.add} />}
                      {(i === selV.diffs.length - 1 || selV.diffs[i+1].tag !== d.tag) && (
                        <div style={{height:6}}></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <div style={{marginTop:12, fontSize:11, color:'var(--t3)', lineHeight:1.6}}>
                  <i className="ti ti-info-circle" style={{marginRight:4, color:'var(--info)'}}></i>
                  Razón del cambio — {selV.rev}: {selV.alcance}
                </div>
              </div>
            </div>
          )}

          {selV.diffs.length === 0 && (
            <div className="panel" style={{marginTop:10}}>
              <div className="panel-body" style={{textAlign:'center', padding:'32px', color:'var(--t3)'}}>
                <i className="ti ti-git-branch" style={{fontSize:32, display:'block', marginBottom:8, opacity:0.4}}></i>
                <div style={{fontSize:13}}>Esta es la revisión base inicial</div>
                <div style={{fontSize:11, marginTop:4}}>No hay diferencias — es el estudio de referencia ({selV.cambios} dispositivos registrados)</div>
              </div>
            </div>
          )}

          {/* Device list in this revision */}
          <div className="panel" style={{marginTop:10}}>
            <div className="panel-header">
              <div className="panel-title"><i className="ti ti-list"></i>Dispositivos incluidos — {selV.rev}</div>
              <button className="btn-ghost" onClick={() => navigate('dispositivos')}>Ver inventario completo</button>
            </div>
            <div className="panel-body">
              <div style={{display:'flex', flexWrap:'wrap', gap:6}}>
                {window.CPE6_DATA.devices.map(d => (
                  <span key={d.id} className="mono-tag" style={{
                    opacity: parseInt(d.rev) <= parseInt(selV.rev.replace('Rev.','')) ? 1 : 0.3,
                    cursor:'pointer',
                    background: d.rev === selV.rev.replace('Rev.','') ? 'var(--fe-green-bg)' : undefined,
                    borderColor: d.rev === selV.rev.replace('Rev.','') ? 'var(--fe-green)' : undefined,
                  }}>{d.id}</span>
                ))}
              </div>
              <div style={{fontSize:10, color:'var(--t3)', marginTop:8}}>
                Resaltados: dispositivos modificados/añadidos en {selV.rev}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { VersionesScreen });
