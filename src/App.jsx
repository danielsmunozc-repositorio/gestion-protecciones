
// App.jsx — Main application, routing, theme management
// Renders directly to DOM

function TopBar({ screen, dark, onToggleDark }) {
  const data = window.CPE6_DATA;
  const label = window.SCREEN_LABELS ? window.SCREEN_LABELS[screen] : screen;
  const [notifOpen, setNotifOpen] = React.useState(false);

  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="topbar-breadcrumb">
          <span className="topbar-field">
            <i className="ti ti-map-pin" style={{fontSize:11}}></i>
            Campo CPE-6
          </span>
          <i className="ti ti-chevron-right" style={{fontSize:11, color:'var(--t3)'}}></i>
          <span style={{color:'var(--t1)', fontWeight:600, fontSize:13}}>{label}</span>
        </div>
      </div>
      <div className="topbar-right">
        <div className="hdr-badge hdr-badge-green">
          <i className="ti ti-circle-dot"></i>
          {data.field.estudioVigente} · {data.field.fechaEstudio}
        </div>
        <div className="hdr-badge hdr-badge-orange">
          <i className="ti ti-map-pin"></i>
          {data.field.location.split(',')[0]}
        </div>
        <div style={{position:'relative'}}>
          <button className="topbar-icon-btn" onClick={() => setNotifOpen(v=>!v)}>
            <i className="ti ti-bell"></i>
            <span className="notif-dot"></span>
          </button>
          {notifOpen && (
            <div className="notif-dropdown">
              <div style={{padding:'10px 14px', borderBottom:'0.5px solid var(--border)', fontSize:12, fontWeight:600, color:'var(--t1)'}}>
                Notificaciones
              </div>
              {data.alerts.filter(a=>a.nivel!=='ok').slice(0,3).map(a => (
                <div key={a.id} style={{padding:'8px 14px', borderBottom:'0.5px solid var(--border)', cursor:'pointer'}} onClick={() => setNotifOpen(false)}>
                  <div style={{fontSize:11, fontWeight:600, color: a.nivel==='critico' ? 'var(--crit)' : 'var(--warn)'}}>
                    <i className={`ti ${a.nivel==='critico' ? 'ti-alert-triangle' : 'ti-alert-circle'}`} style={{marginRight:4}}></i>
                    {a.titulo}
                  </div>
                  <div style={{fontSize:10, color:'var(--t3)', marginTop:2}}>{a.fecha}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <button className="topbar-icon-btn" title="Cambiar tema" onClick={onToggleDark}>
          <i className={`ti ${dark ? 'ti-sun' : 'ti-moon'}`}></i>
        </button>
        <div className="topbar-user">
          <div className="user-avatar-s" style={{width:30, height:30, fontSize:11}}>AT</div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = React.useState('dashboard');
  const [selectedDeviceId, setSelectedDeviceId] = React.useState('REL-001');

  // Apply theme
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', t.dark ? 'dark' : 'light');
  }, [t.dark]);

  const navigate = React.useCallback((screenName, params) => {
    if (params && params.deviceId) setSelectedDeviceId(params.deviceId);
    setScreen(screenName);
    window.scrollTo(0, 0);
  }, []);

  const SCREENS = {
    dashboard:    window.DashboardScreen,
    dispositivos: window.DispositivosScreen,
    ajuste:       window.AjusteDetalleScreen,
    versiones:    window.VersionesScreen,
    aprobacion:   window.AprobacionScreen,
    alertas:      window.AlertasScreen,
    diagrama:     window.DiagramaScreen,
    calendario:   window.CalendarioScreen,
    coordinacion: window.CoordinacionScreen,
    pruebas:      window.PruebasScreen,
    reportes:     window.ReportesScreen,
    usuarios:     window.UsuariosScreen,
  };

  const CurrentScreen = SCREENS[screen] || (() => (
    <div className="screen">
      <div style={{textAlign:'center', padding:'60px 20px', color:'var(--t3)'}}>
        <i className="ti ti-tools" style={{fontSize:40, display:'block', marginBottom:12, opacity:0.4}}></i>
        <div style={{fontSize:16, fontWeight:600}}>Módulo en construcción</div>
        <div style={{fontSize:12, marginTop:4}}>Esta pantalla estará disponible próximamente</div>
      </div>
    </div>
  ));

  const screenProps = { navigate, selectedDeviceId, setSelectedDeviceId, tweaks: t };

  return (
    <div className="app-shell" data-theme={t.dark ? 'dark' : 'light'}>
      <Sidebar currentScreen={screen} onNavigate={navigate} />
      <div className="main-area">
        <TopBar screen={screen} dark={t.dark} onToggleDark={() => setTweak('dark', !t.dark)} />
        <div className="main-content">
          <CurrentScreen {...screenProps} />
        </div>
      </div>

      <TweaksPanel>
        <TweakSection label="Apariencia" />
        <TweakToggle label="Tema oscuro" value={t.dark} onChange={v => setTweak('dark', v)} />
        <TweakSection label="Campo activo" />
        <TweakSelect label="Estudio vigente"
          value={t.estudio}
          options={['Rev.3 (vigente)','Rev.2 (archivada)','Rev.1 (archivada)']}
          onChange={v => setTweak('estudio', v)} />
        <TweakSection label="Vista" />
        <TweakToggle label="Vista compacta" value={t.compacto} onChange={v => setTweak('compacto', v)} />
        <TweakSection label="Módulo de inicio" />
        <TweakSelect label="Pantalla inicial"
          value={t.pantalla}
          options={['dashboard','dispositivos','alertas','diagrama','calendario']}
          onChange={v => setTweak('pantalla', v)} />
      </TweaksPanel>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
