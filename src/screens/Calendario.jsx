
// Calendario.jsx — Maintenance calendar view
// Exports: CalendarioScreen

const MONTHS = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const DIAS   = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];

const TIPO_CFG = {
  campo:       { color:'var(--fe-green-l)', bg:'var(--fe-green-bg)', icon:'ti-map-pin' },
  revision:    { color:'var(--info)',       bg:'var(--info-bg)',     icon:'ti-git-branch' },
  prueba:      { color:'var(--pend)',       bg:'var(--pend-bg)',     icon:'ti-flask' },
  vencimiento: { color:'var(--warn)',       bg:'var(--warn-bg)',     icon:'ti-clock' },
  auditoria:   { color:'var(--ok)',         bg:'var(--ok-bg)',       icon:'ti-clipboard-check' },
  publicacion: { color:'var(--fe-orange)',  bg:'var(--fe-orange-bg)',icon:'ti-file-check' },
};

const ESTADO_CLR = {
  confirmado:  'var(--ok)',
  planificado: 'var(--info)',
  vence:       'var(--warn)',
  objetivo:    'var(--fe-orange)',
};

function EventBadge({ tipo }) {
  const cfg = TIPO_CFG[tipo] || { color:'var(--t3)', icon:'ti-calendar' };
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:3,
      background:cfg.bg, color:cfg.color,
      border:`0.5px solid ${cfg.color}30`,
      borderRadius:4, padding:'2px 6px', fontSize:10, fontWeight:500
    }}>
      <i className={`ti ${cfg.icon}`} style={{fontSize:11}}></i>
      {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
    </span>
  );
}

function CalDayCell({ day, events, onSelect, today, selected }) {
  if (!day) return <div className="cal-cell cal-cell-empty"></div>;
  const isToday   = today.getDate() === day && today.getMonth() === today.getMonth();
  const isSel     = selected === day;
  const hasEvents = events.length > 0;
  const hasCrit   = events.some(e => e.tipo === 'vencimiento');
  return (
    <div
      className={`cal-cell${isToday ? ' cal-today' : ''}${isSel ? ' cal-selected' : ''}${hasEvents ? ' cal-has-events' : ''}`}
      onClick={() => onSelect(day)}
    >
      <span className="cal-day-num">{day}</span>
      {hasEvents && (
        <div className="cal-dots">
          {events.slice(0,3).map((e, i) => {
            const cfg = TIPO_CFG[e.tipo] || { color:'var(--t3)' };
            return <span key={i} className="cal-dot" style={{background:cfg.color}}></span>;
          })}
        </div>
      )}
      {hasCrit && <span className="cal-crit-dot"></span>}
    </div>
  );
}

function CalendarioScreen({ navigate }) {
  const data = window.CPE6_DATA;
  const [viewYear,  setViewYear]  = React.useState(2025);
  const [viewMonth, setViewMonth] = React.useState(4); // May = index 4
  const [selDay,    setSelDay]    = React.useState(null);

  const today = new Date(2025, 4, 13); // May 13, 2025

  // Build calendar grid
  const firstDay    = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth+1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  // Map events to days
  const eventsByDay = {};
  data.calendarEvents.forEach(ev => {
    const d = new Date(ev.fecha);
    if (d.getFullYear() === viewYear && d.getMonth() === viewMonth) {
      const day = d.getDate();
      if (!eventsByDay[day]) eventsByDay[day] = [];
      eventsByDay[day].push(ev);
    }
  });

  const selectedEvents = selDay ? (eventsByDay[selDay] || []) : [];

  // All upcoming events sorted
  const upcoming = [...data.calendarEvents]
    .filter(ev => new Date(ev.fecha) >= today)
    .sort((a,b) => new Date(a.fecha) - new Date(b.fecha));

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y-1); setViewMonth(11); }
    else setViewMonth(m => m-1);
    setSelDay(null);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y+1); setViewMonth(0); }
    else setViewMonth(m => m+1);
    setSelDay(null);
  };

  return (
    <div className="screen">
      <div className="screen-header">
        <div>
          <div className="screen-title">Calendario de Mantenimiento</div>
          <div className="screen-sub">Programación de actividades · Campo CPE-6</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn-pri"><i className="ti ti-plus"></i>Nueva actividad</button>
          <button className="btn-sec"><i className="ti ti-download"></i>Exportar</button>
        </div>
      </div>

      <div className="cal-layout">
        {/* Calendar */}
        <div style={{flex:'0 0 auto', minWidth:320, maxWidth:380}}>
          <div className="panel">
            {/* Month nav */}
            <div className="panel-header" style={{justifyContent:'space-between'}}>
              <button className="btn-ghost btn-icon" onClick={prevMonth}><i className="ti ti-chevron-left"></i></button>
              <div style={{fontWeight:700, fontSize:14, color:'var(--t1)'}}>
                {MONTHS[viewMonth]} {viewYear}
              </div>
              <button className="btn-ghost btn-icon" onClick={nextMonth}><i className="ti ti-chevron-right"></i></button>
            </div>
            <div className="panel-body" style={{padding:'8px 12px 12px'}}>
              {/* Day headers */}
              <div className="cal-grid-header">
                {DIAS.map(d => <div key={d} className="cal-header-cell">{d}</div>)}
              </div>
              {/* Day cells */}
              <div className="cal-grid">
                {cells.map((day, i) => (
                  <CalDayCell
                    key={i} day={day}
                    events={day ? (eventsByDay[day] || []) : []}
                    onSelect={setSelDay}
                    today={today}
                    selected={selDay}
                  />
                ))}
              </div>
              {/* Legend */}
              <div style={{display:'flex', flexWrap:'wrap', gap:'4px 10px', marginTop:10}}>
                {Object.entries(TIPO_CFG).slice(0,4).map(([tipo, cfg]) => (
                  <div key={tipo} style={{display:'flex', alignItems:'center', gap:4, fontSize:10, color:'var(--t3)'}}>
                    <span style={{width:8, height:8, borderRadius:'50%', background:cfg.color, flexShrink:0}}></span>
                    {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selected day events */}
          {selDay && (
            <div className="panel" style={{marginTop:10}}>
              <div className="panel-header">
                <div className="panel-title">
                  <i className="ti ti-calendar-event"></i>
                  {selDay} de {MONTHS[viewMonth]}
                </div>
              </div>
              <div className="panel-body">
                {selectedEvents.length === 0 ? (
                  <div style={{color:'var(--t3)', fontSize:12, textAlign:'center', padding:'8px 0'}}>
                    Sin actividades programadas este día
                  </div>
                ) : (
                  selectedEvents.map(ev => (
                    <div key={ev.id} className="cal-event-detail">
                      <div style={{display:'flex', gap:8, alignItems:'flex-start', marginBottom:4}}>
                        <EventBadge tipo={ev.tipo} />
                        <span style={{fontSize:11, fontWeight:600, color:'var(--t1)'}}>{ev.titulo}</span>
                      </div>
                      <div style={{fontSize:11, color:'var(--t2)', marginBottom:4}}>{ev.desc}</div>
                      <div style={{fontSize:10, color:'var(--t3)', display:'flex', gap:10}}>
                        <span><i className="ti ti-user" style={{marginRight:3}}></i>{ev.resp}</span>
                        <span style={{color:ESTADO_CLR[ev.estado] || 'var(--t3)'}}>● {ev.estado}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Upcoming events list */}
        <div style={{flex:1, minWidth:0}}>
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title"><i className="ti ti-list-check"></i>Próximas actividades</div>
              <span style={{fontSize:11, color:'var(--t3)'}}>{upcoming.length} programadas</span>
            </div>
            <div className="panel-body" style={{padding:0}}>
              {upcoming.map((ev, i) => {
                const cfg = TIPO_CFG[ev.tipo] || { color:'var(--t3)', icon:'ti-calendar', bg:'var(--elevated)' };
                const d = new Date(ev.fecha);
                const diffDays = Math.ceil((d - today) / 86400000);
                const isUrgent = diffDays <= 14;
                return (
                  <div key={ev.id} className={`cal-list-item${isUrgent ? ' cal-list-urgent' : ''}`}
                    style={{borderLeft:`3px solid ${cfg.color}`}}>
                    <div className="cal-list-date">
                      <div style={{fontSize:20, fontWeight:700, color:cfg.color, lineHeight:1}}>{d.getDate()}</div>
                      <div style={{fontSize:10, color:'var(--t3)'}}>{MONTHS[d.getMonth()].slice(0,3)}</div>
                      <div style={{fontSize:10, color:'var(--t3)'}}>{d.getFullYear()}</div>
                    </div>
                    <div className="cal-list-content">
                      <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:3}}>
                        <EventBadge tipo={ev.tipo} />
                        <span style={{fontSize:12, fontWeight:600, color:'var(--t1)'}}>{ev.titulo}</span>
                        {isUrgent && <span className="chip chip-warn" style={{fontSize:10, padding:'2px 6px'}}>
                          <i className="ti ti-clock"></i>{diffDays}d
                        </span>}
                      </div>
                      <div style={{fontSize:11, color:'var(--t2)', marginBottom:4}}>{ev.desc}</div>
                      <div style={{display:'flex', gap:12, fontSize:10, color:'var(--t3)'}}>
                        <span><i className="ti ti-user" style={{marginRight:3}}></i>{ev.resp}</span>
                        <span style={{color:ESTADO_CLR[ev.estado]||'var(--t3)'}}>● {ev.estado}</span>
                      </div>
                    </div>
                    <div style={{display:'flex', gap:6, alignSelf:'center'}}>
                      <button className="btn-xs"><i className="ti ti-edit"></i></button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CalendarioScreen });
