
// Sidebar.jsx — Navigation panel for ProtecGest CPE-6
// Exports: Sidebar

function FronteraLogotype({ collapsed }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, padding: collapsed ? '0 0 0 4px' : '0' }}>
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" style={{flexShrink:0}}>
        <rect width="34" height="34" rx="7" fill="#1A4A35"/>
        <rect x="9" y="9" width="14" height="3" rx="1.5" fill="white"/>
        <rect x="9" y="9" width="3" height="16" rx="1.5" fill="white"/>
        <rect x="9" y="16" width="10" height="2.5" rx="1.2" fill="white"/>
        <rect x="18" y="21" width="7" height="2.5" rx="1.2" fill="rgba(255,255,255,0.5)"/>
      </svg>
      {!collapsed && (
        <div style={{lineHeight:1}}>
          <div style={{fontSize:13, fontWeight:700, letterSpacing:'0.06em', color:'var(--sidebar-t1)'}}>FRONTERA</div>
          <div style={{fontSize:9.5, fontWeight:500, letterSpacing:'0.10em', color:'var(--sidebar-t2)', marginTop:2}}>ENERGY</div>
        </div>
      )}
    </div>
  );
}

function CentLogotype({ collapsed }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:8, padding: collapsed ? '0' : '0' }}>
      {!collapsed && (
        <img
          src="uploads/LOGO-CENYT.png"
          alt="CEN&T"
          style={{ height:22, width:'auto', filter:'brightness(0) invert(1)', opacity:0.75 }}
        />
      )}
      {collapsed && (
        <div style={{
          width:32, height:22, borderRadius:4,
          background:'rgba(255,255,255,0.12)',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:9, fontWeight:700, color:'rgba(255,255,255,0.7)', letterSpacing:'0.05em'
        }}>C&T</div>
      )}
    </div>
  );
}

const NAV_GROUPS = [
  { label:'GENERAL', items:[
    { id:'dashboard',    icon:'ti-layout-dashboard',   label:'Dashboard' },
  ]},
  { label:'GESTIÓN', items:[
    { id:'dispositivos', icon:'ti-cpu',                label:'Dispositivos',    badge:22 },
    { id:'ajuste',       icon:'ti-adjustments-alt',    label:'Ajuste / Detalle' },
    { id:'versiones',    icon:'ti-git-branch',         label:'Versiones',       badge:'Rev.3', badgeType:'version' },
    { id:'aprobacion',   icon:'ti-clipboard-check',    label:'Aprobación',      badge:4, badgeType:'warn' },
  ]},
  { label:'OPERACIÓN', items:[
    { id:'alertas',      icon:'ti-bell',               label:'Alertas',         badge:2, badgeType:'crit' },
    { id:'diagrama',     icon:'ti-topology-ring-2',    label:'Diagrama Unifilar' },
    { id:'calendario',   icon:'ti-calendar-event',     label:'Calendario' },
  ]},
  { label:'ANÁLISIS', items:[
    { id:'coordinacion', icon:'ti-chart-line',         label:'Coordinación TCC' },
    { id:'pruebas',      icon:'ti-flask',              label:'Pruebas / Comis.' },
  ]},
  { label:'ADMINISTRACIÓN', items:[
    { id:'reportes',     icon:'ti-file-analytics',     label:'Reportes' },
    { id:'usuarios',     icon:'ti-users',              label:'Usuarios' },
  ]},
];

const SCREEN_LABELS = {
  dashboard:'Dashboard', dispositivos:'Dispositivos', ajuste:'Ajuste / Detalle',
  versiones:'Versiones', aprobacion:'Aprobación', alertas:'Alertas',
  diagrama:'Diagrama Unifilar', calendario:'Calendario', coordinacion:'Coordinación TCC',
  pruebas:'Pruebas / Comisionamiento', reportes:'Reportes', usuarios:'Usuarios',
};

function Sidebar({ currentScreen, onNavigate }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const data = window.CPE6_DATA;

  return (
    <div className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Top logos */}
      <div className="sidebar-header">
        <FronteraLogotype collapsed={collapsed} />
        {!collapsed && <div className="sidebar-logo-divider" />}
        <CentLogotype collapsed={collapsed} />
      </div>

      {/* Field tag */}
      {!collapsed && (
        <div className="sidebar-field-tag">
          <i className="ti ti-map-pin" style={{fontSize:11}}></i>
          <span>Campo CPE-6 · {data.field.estudioVigente}</span>
        </div>
      )}

      {/* Navigation */}
      <nav className="sidebar-nav">
        {NAV_GROUPS.map(group => (
          <div key={group.label} className="nav-group">
            {!collapsed && <div className="nav-group-label">{group.label}</div>}
            {group.items.map(item => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  className={`nav-item${isActive ? ' active' : ''}`}
                  onClick={() => onNavigate(item.id)}
                  title={collapsed ? item.label : undefined}
                >
                  <i className={`ti ${item.icon} nav-icon`}></i>
                  {!collapsed && (
                    <>
                      <span className="nav-label">{item.label}</span>
                      {item.badge !== undefined && (
                        <span className={`nav-badge ${item.badgeType ? 'badge-'+item.badgeType : 'badge-default'}`}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {collapsed && item.badge !== undefined && item.badgeType === 'crit' && (
                    <span className="nav-dot-crit"></span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        {!collapsed && (
          <div className="sidebar-user">
            <div className="user-avatar-s">AT</div>
            <div style={{flex:1, minWidth:0}}>
              <div className="user-name-s">A. Torres</div>
              <div className="user-role-s">Ing. Protecciones · CEN&T</div>
            </div>
          </div>
        )}
        <button
          className="sidebar-collapse-btn"
          onClick={() => setCollapsed(c => !c)}
          title={collapsed ? 'Expandir' : 'Colapsar'}
        >
          <i className={`ti ${collapsed ? 'ti-chevron-right' : 'ti-chevron-left'}`}></i>
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { Sidebar, SCREEN_LABELS });
