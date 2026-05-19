
// Dispositivos.jsx — Device inventory with filters and table
// Exports: DispositivosScreen

const ESTADO_CFG = {
  'Implementado': { cls:'chip-ok',   icon:'ti-check',   label:'Implementado' },
  'Pendiente':    { cls:'chip-warn', icon:'ti-clock',   label:'Pendiente' },
  'En revisión':  { cls:'chip-info', icon:'ti-refresh', label:'En revisión' },
};
const PRIO_CFG = {
  'Crítica': { cls:'chip-crit', icon:'ti-alert-triangle' },
  'Alta':    { cls:'chip-info', icon:'ti-arrow-up' },
  'Media':   { cls:'chip-default', icon:'ti-minus' },
};

function Chip({ estado }) {
  const c = ESTADO_CFG[estado] || { cls:'chip-default', icon:'ti-question-mark', label:estado };
  return <span className={`chip ${c.cls}`}><i className={`ti ${c.icon}`}></i>{c.label}</span>;
}
function PrioChip({ p }) {
  const c = PRIO_CFG[p] || { cls:'chip-default', icon:'ti-minus' };
  return <span className={`chip ${c.cls}`} style={{fontSize:10}}><i className={`ti ${c.icon}`}></i>{p}</span>;
}

function DevRow({ d, onSelect }) {
  const overdue = d.nextRev === 'Vencido';
  return (
    <tr className="tbl-row" onClick={() => onSelect(d)}>
      <td><span className="mono-tag">{d.id}</span></td>
      <td><span className="fn-tag">{d.fn}</span></td>
      <td style={{color:'var(--t2)', maxWidth:160}}>{d.desc}</td>
      <td>
        <span className={`zone-pill zone-${d.zona.toLowerCase()}`}>{d.zona}</span>
      </td>
      <td className="mono-sm">{d.barra}</td>
      <td><span className="mono-sm" style={{color:'var(--t2)'}}>{d.fab}</span></td>
      <td className="mono-sm">{d.modelo}</td>
      <td style={{color:'var(--fe-green-l)', fontFamily:'monospace', fontSize:11}}>Rev.{d.rev}</td>
      <td><Chip estado={d.estado} /></td>
      <td style={{color: overdue ? 'var(--crit)' : 'var(--t2)', fontSize:11}}>{d.nextRev}</td>
      <td style={{fontSize:11, color:'var(--t3)'}}>{d.resp}</td>
      <td>
        <button className="btn-xs" onClick={e => { e.stopPropagation(); onSelect(d); }}>
          <i className="ti ti-eye"></i> Ver
        </button>
      </td>
    </tr>
  );
}

function DispositivosScreen({ navigate, setSelectedDeviceId }) {
  const data = window.CPE6_DATA;
  const [zona, setZona] = React.useState('');
  const [estado, setEstado] = React.useState('');
  const [fn, setFn] = React.useState('');
  const [tipo, setTipo] = React.useState('');
  const [search, setSearch] = React.useState('');
  const [sort, setSort] = React.useState({ col:'id', dir:1 });

  const filtered = React.useMemo(() => {
    let devs = data.devices;
    if (zona)   devs = devs.filter(d => d.zona === zona);
    if (estado) devs = devs.filter(d => d.estado === estado);
    if (fn)     devs = devs.filter(d => d.fn.includes(fn));
    if (tipo)   devs = devs.filter(d => d.tipo === tipo);
    if (search) {
      const q = search.toLowerCase();
      devs = devs.filter(d =>
        d.id.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q) ||
        d.fn.toLowerCase().includes(q) ||
        d.fab.toLowerCase().includes(q) ||
        d.modelo.toLowerCase().includes(q)
      );
    }
    return [...devs].sort((a, b) => {
      const av = a[sort.col] || '', bv = b[sort.col] || '';
      return av < bv ? -sort.dir : av > bv ? sort.dir : 0;
    });
  }, [zona, estado, fn, tipo, search, sort, data.devices]);

  const handleSort = col => setSort(s => ({ col, dir: s.col === col ? -s.dir : 1 }));
  const SortIcon = ({ col }) => sort.col === col
    ? <i className={`ti ti-sort-${sort.dir > 0 ? 'ascending' : 'descending'}`} style={{fontSize:11, marginLeft:3}}></i>
    : <i className="ti ti-selector" style={{fontSize:10, marginLeft:3, opacity:0.3}}></i>;

  const handleSelect = d => {
    setSelectedDeviceId(d.id);
    navigate('ajuste');
  };

  const zones = ['Central', 'Norte', 'Sur'];
  const estados = ['Implementado', 'Pendiente', 'En revisión'];
  const fns = ['50/51', '87T', '67', '21', '79', '51N', '67N', '27/59', '81U/O', 'Fusible', 'Disyuntor', 'Celda MT'];
  const tipos = ['Relé', 'Fusible', 'Disyuntor', 'Celda'];

  const stats = React.useMemo(() => {
    const impl = filtered.filter(d => d.estado === 'Implementado').length;
    const pend = filtered.filter(d => d.estado === 'Pendiente').length;
    const rev  = filtered.filter(d => d.estado === 'En revisión').length;
    return { impl, pend, rev };
  }, [filtered]);

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Dispositivos de Protección</div>
          <div className="screen-sub">Campo CPE-6 · Registro completo de relés, fusibles y disyuntores</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn-pri"><i className="ti ti-plus"></i>Nuevo</button>
          <button className="btn-sec"><i className="ti ti-download"></i>Exportar</button>
        </div>
      </div>

      {/* Summary chips */}
      <div className="filter-summary">
        <span className="sum-chip sum-ok"><i className="ti ti-check"></i>{stats.impl} Implementados</span>
        <span className="sum-chip sum-warn"><i className="ti ti-clock"></i>{stats.pend} Pendientes</span>
        <span className="sum-chip sum-info"><i className="ti ti-refresh"></i>{stats.rev} En revisión</span>
        <span style={{fontSize:11, color:'var(--t3)', marginLeft:'auto', alignSelf:'center'}}>
          {filtered.length} de {data.devices.length} dispositivos
        </span>
      </div>

      {/* Filters */}
      <div className="filter-row">
        <div className="search-wrap">
          <i className="ti ti-search search-icon"></i>
          <input
            className="search-input"
            placeholder="Buscar por TAG, función, fabricante..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className="search-clear" onClick={() => setSearch('')}><i className="ti ti-x"></i></button>}
        </div>
        <select className="fsel" value={zona} onChange={e => setZona(e.target.value)}>
          <option value="">Todas las zonas</option>
          {zones.map(z => <option key={z}>{z}</option>)}
        </select>
        <select className="fsel" value={estado} onChange={e => setEstado(e.target.value)}>
          <option value="">Todos los estados</option>
          {estados.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="fsel" value={fn} onChange={e => setFn(e.target.value)}>
          <option value="">Todas las funciones</option>
          {fns.map(f => <option key={f}>{f}</option>)}
        </select>
        <select className="fsel" value={tipo} onChange={e => setTipo(e.target.value)}>
          <option value="">Todos los tipos</option>
          {tipos.map(t => <option key={t}>{t}</option>)}
        </select>
        {(zona || estado || fn || tipo || search) && (
          <button className="btn-ghost" onClick={() => { setZona(''); setEstado(''); setFn(''); setTipo(''); setSearch(''); }}>
            <i className="ti ti-x"></i>Limpiar
          </button>
        )}
      </div>

      {/* Table */}
      <div className="panel" style={{marginTop:0}}>
        <div style={{overflowX:'auto'}}>
          <table className="tbl">
            <thead>
              <tr>
                {[
                  {col:'id',       label:'TAG'},
                  {col:'fn',       label:'Función'},
                  {col:'desc',     label:'Descripción'},
                  {col:'zona',     label:'Zona'},
                  {col:'barra',    label:'Barra'},
                  {col:'fab',      label:'Fabricante'},
                  {col:'modelo',   label:'Modelo'},
                  {col:'rev',      label:'Rev.'},
                  {col:'estado',   label:'Estado'},
                  {col:'nextRev',  label:'Próx. revisión'},
                  {col:'resp',     label:'Responsable'},
                  {col:null,       label:''},
                ].map(h => (
                  <th key={h.label} onClick={() => h.col && handleSort(h.col)}
                    style={{cursor: h.col ? 'pointer' : 'default', userSelect:'none'}}>
                    {h.label}{h.col && <SortIcon col={h.col} />}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={12} style={{textAlign:'center', padding:'24px', color:'var(--t3)'}}>
                  <i className="ti ti-search" style={{fontSize:20, display:'block', marginBottom:6}}></i>
                  Sin resultados para los filtros seleccionados
                </td></tr>
              ) : (
                filtered.map(d => <DevRow key={d.id} d={d} onSelect={handleSelect} />)
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DispositivosScreen });
