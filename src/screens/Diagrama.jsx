
// Diagrama.jsx — Interactive SVG single-line diagram for CPE-6
// Exports: DiagramaScreen

const DIAGRAM_DEVICES = {
  'REL-001': { x:160, y:280, label:'REL-001\n50/51', estado:'Implementado' },
  'REL-005': { x:160, y:320, label:'REL-005\n50/51N', estado:'Implementado' },
  'REL-006': { x:160, y:380, label:'REL-006\n79', estado:'Pendiente' },
  'REL-016': { x:160, y:200, label:'REL-016\n87T', estado:'Implementado' },
  'DIS-001': { x:160, y:230, label:'DIS-001', estado:'Implementado' },
  'REL-004': { x:380, y:280, label:'REL-004\n21', estado:'En revisión' },
  'REL-007': { x:380, y:200, label:'REL-007\n87T', estado:'Implementado' },
  'REL-008': { x:380, y:340, label:'REL-008\n50/51', estado:'Implementado' },
  'REL-012': { x:380, y:280, label:'REL-012\n51N', estado:'Implementado' },
  'DIS-002': { x:380, y:230, label:'DIS-002', estado:'Implementado' },
  'REL-002': { x:600, y:200, label:'REL-002\n87T', estado:'Implementado' },
  'REL-003': { x:600, y:280, label:'REL-003\n67', estado:'Pendiente' },
  'REL-009': { x:600, y:340, label:'REL-009\n67N', estado:'En revisión' },
  'FUS-001': { x:600, y:400, label:'FUS-001', estado:'Implementado' },
  'FUS-002': { x:660, y:400, label:'FUS-002', estado:'Pendiente' },
  'CEL-002': { x:600, y:160, label:'CEL-002', estado:'Pendiente' },
};

function EstadoColor(estado) {
  if (estado === 'Implementado') return 'var(--ok)';
  if (estado === 'Pendiente')    return 'var(--warn)';
  if (estado === 'En revisión')  return 'var(--info)';
  return 'var(--t3)';
}

// SVG electrical symbols
function Breaker({ x, y, estado, id, onClick, selected }) {
  const col = EstadoColor(estado);
  const sel = selected === id;
  return (
    <g onClick={() => onClick(id)} style={{cursor:'pointer'}} transform={`translate(${x},${y})`}>
      <rect x={-10} y={-10} width={20} height={20} rx={3}
        fill={sel ? col : 'var(--elevated)'}
        stroke={col} strokeWidth={sel ? 2 : 1}
        opacity={sel ? 1 : 0.8}
      />
      <line x1={-6} y1={-6} x2={6} y2={6} stroke={sel ? 'white' : col} strokeWidth={1.5}/>
      <line x1={-6} y1={0}  x2={6} y2={0}  stroke={sel ? 'white' : col} strokeWidth={1.5}/>
    </g>
  );
}
function Relay({ x, y, fn, estado, id, onClick, selected }) {
  const col = EstadoColor(estado);
  const sel = selected === id;
  return (
    <g onClick={() => onClick(id)} style={{cursor:'pointer'}} transform={`translate(${x},${y})`}>
      <circle cx={0} cy={0} r={11}
        fill={sel ? col : 'var(--elevated)'}
        stroke={col} strokeWidth={sel ? 2.5 : 1.5}
      />
      <text x={0} y={4} textAnchor="middle" fontSize={8} fontWeight={700}
        fill={sel ? 'white' : col} fontFamily="monospace">{fn.split('/')[0]}</text>
    </g>
  );
}
function Transformer({ x, y, label }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <circle cx={0} cy={-10} r={12} fill="none" stroke="var(--fe-green)" strokeWidth={2}/>
      <circle cx={0} cy={10}  r={12} fill="none" stroke="var(--fe-green)" strokeWidth={2}/>
      <text x={0} y={35} textAnchor="middle" fontSize={9} fill="var(--fe-green-l)" fontWeight={600}>{label}</text>
    </g>
  );
}
function Bus({ x1, y, x2, label }) {
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="var(--fe-green-l)" strokeWidth={4} strokeLinecap="round"/>
      <text x={x1-8} y={y+4} textAnchor="end" fontSize={10} fill="var(--fe-green-l)" fontWeight={600}>{label}</text>
    </g>
  );
}
function Wire({ x1, y1, x2, y2, dashed }) {
  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2}
      stroke="var(--border-s)" strokeWidth={1.5}
      strokeDasharray={dashed ? '4 3' : undefined}
      opacity={0.7}
    />
  );
}
function FuseSymbol({ x, y, estado, id, onClick, selected }) {
  const col = EstadoColor(estado);
  const sel = selected === id;
  return (
    <g onClick={() => onClick(id)} style={{cursor:'pointer'}} transform={`translate(${x},${y})`}>
      <rect x={-12} y={-6} width={24} height={12} rx={3}
        fill={sel ? col : 'var(--elevated)'}
        stroke={col} strokeWidth={sel ? 2 : 1}/>
      <line x1={-8} y1={0} x2={8} y2={0} stroke={sel ? 'white' : col} strokeWidth={1.5}/>
      <text x={0} y={18} textAnchor="middle" fontSize={8} fill={col}>FUS</text>
    </g>
  );
}

function DevInfoPanel({ devId, navigate }) {
  if (!devId) return (
    <div style={{textAlign:'center', padding:'24px 16px', color:'var(--t3)'}}>
      <i className="ti ti-cursor-text" style={{fontSize:28, display:'block', marginBottom:8, opacity:0.4}}></i>
      <div style={{fontSize:12}}>Selecciona un dispositivo en el diagrama</div>
      <div style={{fontSize:11, marginTop:4, opacity:0.7}}>Haz clic sobre cualquier símbolo eléctrico para ver su información</div>
    </div>
  );
  const data = window.CPE6_DATA;
  const dev = data.devices.find(d => d.id === devId);
  if (!dev) return null;
  const col = EstadoColor(dev.estado);
  const adjEntries = Object.entries(dev.ajuste || {}).filter(([k]) => k !== '—' && k !== '——').slice(0,4);
  return (
    <div style={{padding:'12px 14px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10}}>
        <div>
          <div style={{fontSize:18, fontWeight:700, color:'var(--tmono)', fontFamily:'monospace'}}>{dev.id}</div>
          <div style={{fontSize:11, color:'var(--t2)', marginTop:2}}>{dev.desc}</div>
        </div>
        <span style={{fontSize:11, fontWeight:600, color:col, background:'var(--elevated)', padding:'3px 8px', borderRadius:5, border:`1px solid ${col}`, opacity:0.9}}>{dev.estado}</span>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginBottom:10}}>
        {[
          { k:'Función',    v:dev.fn },
          { k:'Zona',       v:dev.zona },
          { k:'Fabricante', v:dev.fab },
          { k:'Modelo',     v:dev.modelo },
          { k:'Revisión',   v:'Rev.'+dev.rev },
          { k:'Próx. rev.', v:dev.nextRev },
        ].map(m => (
          <div key={m.k} style={{background:'var(--surface)', borderRadius:5, padding:'6px 8px', border:'0.5px solid var(--border)'}}>
            <div style={{fontSize:9.5, color:'var(--t3)', textTransform:'uppercase', letterSpacing:'0.04em'}}>{m.k}</div>
            <div style={{fontSize:12, fontWeight:600, color:'var(--t1)', marginTop:2}}>{m.v}</div>
          </div>
        ))}
      </div>
      {adjEntries.length > 0 && (
        <div style={{background:'var(--elevated)', borderRadius:6, padding:'8px 10px', marginBottom:10}}>
          <div style={{fontSize:10, color:'var(--t3)', marginBottom:6, textTransform:'uppercase', letterSpacing:'0.04em'}}>Ajustes vigentes — Rev.{dev.rev}</div>
          {adjEntries.map(([k,v]) => (
            <div key={k} style={{display:'flex', justifyContent:'space-between', fontSize:11, marginBottom:3}}>
              <span style={{color:'var(--t3)'}}>{k}</span>
              <span style={{color:'var(--tmono)', fontFamily:'monospace', fontWeight:600}}>{v}</span>
            </div>
          ))}
        </div>
      )}
      <button className="btn-pri" style={{width:'100%', justifyContent:'center'}} onClick={() => navigate('ajuste')}>
        <i className="ti ti-arrow-right"></i>Ver ajuste completo
      </button>
    </div>
  );
}

function DiagramaScreen({ navigate, setSelectedDeviceId }) {
  const [selected, setSelected] = React.useState(null);
  const [zoom, setZoom] = React.useState(1);

  const handleSelect = id => {
    setSelected(id === selected ? null : id);
    if (setSelectedDeviceId) setSelectedDeviceId(id);
  };

  const relayProps = (id) => ({
    estado: (window.CPE6_DATA.devices.find(d=>d.id===id)||{}).estado || 'Implementado',
    id, onClick: handleSelect, selected
  });
  const breakerProps = (id) => relayProps(id);

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Diagrama Unifilar</div>
          <div className="screen-sub">Sistema eléctrico Campo CPE-6 · 115 kV / 13.8 kV / 2.4 kV</div>
        </div>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <button className="btn-ghost" onClick={() => setZoom(z => Math.max(0.6, z-0.15))}><i className="ti ti-zoom-out"></i></button>
          <span style={{fontSize:11, color:'var(--t2)', minWidth:36, textAlign:'center'}}>{Math.round(zoom*100)}%</span>
          <button className="btn-ghost" onClick={() => setZoom(z => Math.min(1.6, z+0.15))}><i className="ti ti-zoom-in"></i></button>
          <button className="btn-ghost" onClick={() => setZoom(1)}><i className="ti ti-maximize"></i>1:1</button>
        </div>
      </div>

      {/* Legend */}
      <div className="diag-legend">
        {[
          { col:'var(--ok)',   label:'Implementado' },
          { col:'var(--warn)', label:'Pendiente' },
          { col:'var(--info)', label:'En revisión' },
          { col:'var(--fe-green-l)', label:'Bus / Transformador' },
        ].map(l => (
          <div key={l.label} style={{display:'flex', alignItems:'center', gap:5, fontSize:11, color:'var(--t2)'}}>
            <div style={{width:10, height:10, borderRadius:'50%', background:l.col}}></div>{l.label}
          </div>
        ))}
      </div>

      <div className="diag-layout">
        {/* SVG diagram */}
        <div className="diag-svg-wrap" style={{overflow:'auto'}}>
          <svg
            width={Math.round(800*zoom)} height={Math.round(560*zoom)}
            viewBox="0 0 800 560"
            style={{display:'block', fontFamily:'inherit'}}
          >
            {/* ─── 115kV INCOMING ─── */}
            <text x={390} y={22} textAnchor="middle" fontSize={10} fill="var(--t3)" fontWeight={600}>LÍNEA 115 kV — INTERCONEXIÓN NACIONAL</text>
            <line x1={390} y1={26} x2={390} y2={55} stroke="var(--t3)" strokeWidth={2} strokeDasharray="4 3"/>

            {/* Main transformer */}
            <Transformer x={390} y={75} label="TR-01 · 115/13.8kV · 20MVA"/>
            <line x1={390} y1={96} x2={390} y2={118} stroke="var(--fe-green)" strokeWidth={2}/>

            {/* 13.8kV MAIN BUS */}
            <Bus x1={80} y={118} x2={700} y={118} label="13.8kV"/>

            {/* ─── ZONA CENTRAL (left branch) ─── */}
            <text x={160} y={148} textAnchor="middle" fontSize={10} fill="var(--fe-orange)" fontWeight={600}>ZONA CENTRAL</text>
            <Wire x1={160} y1={118} x2={160} y2={160}/>
            <Breaker x={160} y={170} {...breakerProps('DIS-001')}/>
            <Wire x1={160} y1={182} x2={160} y2={200}/>
            {/* TR-CEN-01 */}
            <Transformer x={100} y={210} label="TR-CEN-01"/>
            <Wire x1={160} y1={182} x2={100} y2={200}/>
            <Relay x={100} y={250} fn="87T" {...relayProps('REL-016')}/>
            {/* F-CEN-01 */}
            <Wire x1={160} y1={200} x2={160} y2={260}/>
            <Relay x={190} y={265} fn="50/51" {...relayProps('REL-001')}/>
            <Relay x={130} y={265} fn="51N" {...relayProps('REL-005')}/>
            {/* Sub bus Central */}
            <Bus x1={100} y1={300} x2={220} y2={300} label="" />
            <Wire x1={160} y1={278} x2={160} y2={300}/>
            {/* F-CEN-02 */}
            <Wire x1={200} y1={300} x2={200} y2={340}/>
            <Relay x={200} y={350} fn="79" {...relayProps('REL-006')}/>
            <Wire x1={200} y1={362} x2={200} y2={385}/>
            <text x={200} y={400} textAnchor="middle" fontSize={9} fill="var(--t3)">CARGAS CEN</text>

            {/* ─── ZONA NORTE (center-right branch) ─── */}
            <text x={390} y={148} textAnchor="middle" fontSize={10} fill="var(--fe-orange)" fontWeight={600}>ZONA NORTE</text>
            <Wire x1={390} y1={118} x2={390} y2={160}/>
            <Breaker x={390} y={170} {...breakerProps('DIS-002')}/>
            <Wire x1={390} y1={182} x2={390} y2={200}/>
            {/* TR-NOR-01 */}
            <Transformer x={330} y={210} label="TR-NOR-01"/>
            <Wire x1={390} y1={182} x2={330} y2={200}/>
            <Relay x={330} y={250} fn="87T" {...relayProps('REL-007')}/>
            <Relay x={330} y={280} fn="51N" {...relayProps('REL-015')}/>
            {/* F-NOR-01 + F-NOR-02 */}
            <Wire x1={390} y1={200} x2={390} y2={260}/>
            <Relay x={420} y={265} fn="21" {...relayProps('REL-004')}/>
            <Relay x={360} y={265} fn="51N" {...relayProps('REL-012')}/>
            <Bus x1={330} y1={300} x2={450} y2={300} label="" />
            <Wire x1={390} y1={278} x2={390} y2={300}/>
            {/* Motors */}
            <Wire x1={390} y1={300} x2={390} y2={340}/>
            <Relay x={390} y={350} fn="87M" {...relayProps('REL-013')}/>
            <Relay x={430} y={350} fn="46" {...relayProps('REL-014')}/>
            <Wire x1={390} y1={363} x2={390} y2={385}/>
            <text x={390} y={400} textAnchor="middle" fontSize={9} fill="var(--t3)">MOTORES / BOMBAS NOR</text>
            {/* F-NOR-02 */}
            <Wire x1={430} y1={300} x2={430} y2={330}/>
            <Relay x={430} y={340} fn="50/51" {...relayProps('REL-008')}/>
            <Wire x1={430} y1={353} x2={430} y2={380}/>
            <text x={430} y={395} textAnchor="middle" fontSize={9} fill="var(--t3)">F-NOR-02</text>

            {/* ─── ZONA SUR (right branch) ─── */}
            <text x={600} y={148} textAnchor="middle" fontSize={10} fill="var(--fe-orange)" fontWeight={600}>ZONA SUR</text>
            <Wire x1={600} y1={118} x2={600} y2={160}/>
            {/* CEL-002 */}
            <Relay x={640} y={165} fn="CEL" {...relayProps('CEL-002')}/>
            <Wire x1={600} y1={160} x2={600} y2={192}/>
            {/* TR-SUR-01 */}
            <Transformer x={550} y={210} label="TR-SUR-01"/>
            <Wire x1={600} y1={182} x2={550} y2={200}/>
            <Relay x={550} y={250} fn="87T" {...relayProps('REL-002')}/>
            {/* F-SUR-02 with directional relays */}
            <Wire x1={600} y1={200} x2={600} y2={260}/>
            <Relay x={630} y={265} fn="67" {...relayProps('REL-003')}/>
            <Relay x={570} y={265} fn="67N" {...relayProps('REL-009')}/>
            <Bus x1={545} y1={300} x2={670} y2={300} label="" />
            <Wire x1={600} y1={278} x2={600} y2={300}/>
            {/* Fuses */}
            <Wire x1={600} y1={300} x2={600} y2={340}/>
            <FuseSymbol x={600} y={350} {...relayProps('FUS-001')}/>
            <Wire x1={660} y1={300} x2={660} y2={340}/>
            <FuseSymbol x={660} y={350} {...relayProps('FUS-002')}/>
            <Wire x1={600} y1={363} x2={600} y2={388}/>
            <text x={600} y={402} textAnchor="middle" fontSize={9} fill="var(--t3)">CARGAS SUR / 2.4kV</text>
            {/* DIS-003 */}
            <Breaker x={660} y={388} {...breakerProps('DIS-003')}/>
            <text x={660} y={410} textAnchor="middle" fontSize={8} fill="var(--t3)">DIS-003</text>

            {/* Generator feed */}
            <text x={700} y={148} textAnchor="middle" fontSize={10} fill="var(--t3)">GEN (HFO)</text>
            <line x1={700} y1={152} x2={700} y2={118} stroke="var(--t3)" strokeWidth={1.5} strokeDasharray="3 2"/>

            {/* Selected device highlight overlay */}
            {selected && (() => {
              const dev = window.CPE6_DATA.devices.find(d=>d.id===selected);
              return dev ? (
                <text x={400} y={545} textAnchor="middle" fontSize={11} fill="var(--tmono)" fontFamily="monospace">
                  {selected} · {dev.fn} · {dev.zona} · {dev.estado}
                </text>
              ) : null;
            })()}
          </svg>
        </div>

        {/* Info side panel */}
        <div className="diag-info-panel">
          <div style={{fontSize:11, fontWeight:600, color:'var(--t3)', textTransform:'uppercase', letterSpacing:'0.06em', padding:'12px 14px 0', borderBottom:'0.5px solid var(--border)', paddingBottom:10, marginBottom:0}}>
            {selected ? 'Dispositivo seleccionado' : 'Información del diagrama'}
          </div>
          {!selected && (
            <div style={{padding:'12px 14px'}}>
              <div style={{fontSize:11, color:'var(--t2)', marginBottom:10}}>Campo CPE-6 · Sistema de protecciones</div>
              {[
                { label:'Nivel de tensión', val:'115 kV / 13.8 kV / 2.4 kV' },
                { label:'Total dispositivos', val:'22 registrados' },
                { label:'Transformadores principales', val:'3 unidades' },
                { label:'Relés de protección', val:'16 relés' },
                { label:'Estudio vigente', val:'Rev.3 · 28 Abr 2025' },
              ].map(m => (
                <div key={m.label} style={{display:'flex', justifyContent:'space-between', fontSize:11, marginBottom:6, paddingBottom:6, borderBottom:'0.5px solid var(--border)'}}>
                  <span style={{color:'var(--t3)'}}>{m.label}</span>
                  <span style={{color:'var(--t1)', fontWeight:500}}>{m.val}</span>
                </div>
              ))}
            </div>
          )}
          <DevInfoPanel devId={selected} navigate={navigate} />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DiagramaScreen });
