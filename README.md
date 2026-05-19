# ProtecGest CPE-6 — Gestión de Protecciones

Sistema de gestión de protecciones eléctricas para el Campo CPE-6.  
Desarrollado para **Frontera Energy × CEN&T Ingenieros Consultores**.

---

## Descripción

Aplicación web para la gestión integral de dispositivos de protección eléctrica: relés, disyuntores y celdas MT del Campo CPE-6. Incluye módulos de ajustes, alertas, aprobación de cambios, diagrama unifilar, calendario de mantenimiento e historial de versiones.

## Prerrequisitos

Solo se requiere un navegador moderno (Chrome, Edge, Firefox). No hay dependencias de instalación.

> **Nota:** El archivo `index.html` debe abrirse a través de un servidor HTTP local, no directamente como `file://`, ya que los módulos JSX se cargan con `src="..."` y los browsers bloquean este acceso por CORS.

## Cómo ejecutar

**Opción 1 — Python (recomendado):**
```bash
cd Gestion_Protecciones
python -m http.server 8080
# Abrir http://localhost:8080
```

**Opción 2 — VS Code Live Server:**
Clic derecho en `index.html` → "Open with Live Server"

**Opción 3 — Node http-server:**
```bash
npx http-server . -p 8080
```

## Estructura del proyecto

```
Gestion_Protecciones/
├── index.html                  # Punto de entrada
├── assets/
│   ├── css/
│   │   └── styles.css          # Estilos (variables CSS, layout, componentes)
│   └── img/
│       └── LOGO-CENYT.png
├── src/
│   ├── data.js                 # Capa de datos CPE-6 (window.CPE6_DATA)
│   ├── App.jsx                 # Root component y routing
│   ├── Sidebar.jsx             # Navegación lateral colapsable
│   └── screens/
│       ├── Dashboard.jsx       # Resumen ejecutivo
│       ├── Dispositivos.jsx    # Catálogo de dispositivos
│       ├── AjusteDetalle.jsx   # Detalle y edición de ajustes
│       ├── Alertas.jsx         # Gestión de alertas
│       ├── Aprobacion.jsx      # Flujo de aprobación de cambios
│       ├── Diagrama.jsx        # Diagrama unifilar interactivo
│       ├── Calendario.jsx      # Calendario de mantenimiento
│       ├── Versiones.jsx       # Historial de revisiones
│       └── OtrosModulos.jsx    # Módulos adicionales
├── lib/
│   └── tweaks-panel.jsx        # Panel de ajustes de diseño (desarrollo)
└── reference/
    ├── prototipo_original.html # Prototipo standalone original (referencia)
    └── dashboard_alternativo.html
```

## Arquitectura

La app usa **React 18 vía CDN** + **Babel standalone** para transpilación JSX en el browser. No requiere npm ni proceso de build.

Los componentes se comunican a través de globals `window.*`:
- `window.CPE6_DATA` — datos del campo (dispositivos, alertas, versiones)
- `window.DashboardScreen`, `window.DispositivosScreen`, etc. — screens registradas

## Módulos implementados

| Módulo | Estado |
|---|---|
| Dashboard | Completo |
| Dispositivos | Completo |
| Ajuste / Detalle | Completo |
| Alertas | Completo |
| Aprobación | Completo |
| Diagrama unifilar | Completo |
| Calendario | Completo |
| Versiones | Completo |
| Coordinación, Pruebas, Reportes, Usuarios | En construcción |
