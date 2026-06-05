import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MenuNav from './components/MenuNav/MenuNav.jsx'
import Homepage from './pages/Homepage/Homepage.jsx'
import Contacto from './pages/Contacto/Contacto.jsx'

// Links que recibe <MenuNav /> por props
const NAV_LINKS = [
  { label: 'Inicio',    path: '/' },
  { label: 'Mapa de Calor', path: '/mapa' },
  { label: 'Zonas',     path: '/zonas' },
  { label: 'Reportes',  path: '/reportes' },
  { label: 'Contacto',  path: '/contacto' },
]

function Layout() {
  return (
    <div className="app-wrapper">

      {/* ── HEADER ── */}
      <header className="app-header" role="banner">
        <div className="app-header__brand">
          <img
            src="/logo-cencosud.svg"
            alt="Logotipo Cencosud"
            className="app-header__logo"
            onError={e => { e.currentTarget.style.display = 'none' }}
          />
          <div className="app-header__titles">
            <span className="app-header__name">VCM Cencosud</span>
            <span className="app-header__sub">Mapa de Calor · Tránsito en Tienda</span>
          </div>
        </div>

        {/* Componente <MenuNav /> recibe links por props */}
        <MenuNav links={NAV_LINKS} />

        <div className="app-header__meta" aria-label="Estado del sistema">
          <span className="pulse-dot" aria-hidden="true"></span>
          <span className="app-header__live">EN VIVO</span>
        </div>
      </header>

      {/* ── CONTENIDO PRINCIPAL + ASIDE ── CSS Grid */}
      <div className="app-body">
        <main className="app-main" id="contenido-principal" role="main" tabIndex={-1}>
          <Routes>
            <Route path="/"         element={<Homepage />} />
            <Route path="/contacto" element={<Contacto />} />
            {/* Rutas pendientes del avance 2 */}
            <Route path="/mapa"     element={<PlaceholderPage titulo="Mapa de Calor" />} />
            <Route path="/zonas"    element={<PlaceholderPage titulo="Gestión de Zonas" />} />
            <Route path="/reportes" element={<PlaceholderPage titulo="Reportes" />} />
            <Route path="*"         element={<PlaceholderPage titulo="404 · Página no encontrada" />} />
          </Routes>
        </main>

        <aside className="app-aside" aria-label="Panel de estado de tienda">
          <div className="aside-bloque">
            <h2 className="aside-bloque__titulo">Tienda activa</h2>
            <p className="aside-bloque__valor">Jumbo Providencia</p>
            <p className="aside-bloque__meta">Sucursal #0142</p>
          </div>

          <div className="aside-bloque">
            <h2 className="aside-bloque__titulo">Sensores</h2>
            <ul className="aside-sensores" role="list">
              <li><span className="sensor sensor--ok"  aria-label="Sensor activo"></span> Sector A <strong>Activo</strong></li>
              <li><span className="sensor sensor--ok"  aria-label="Sensor activo"></span> Sector B <strong>Activo</strong></li>
              <li><span className="sensor sensor--warn" aria-label="Sensor con advertencia"></span> Sector C <strong>Fluctuante</strong></li>
              <li><span className="sensor sensor--ok"  aria-label="Sensor activo"></span> Sector D <strong>Activo</strong></li>
              <li><span className="sensor sensor--off" aria-label="Sensor inactivo"></span> Sector E <strong>Sin señal</strong></li>
            </ul>
          </div>

          <div className="aside-bloque aside-bloque--leyenda">
            <h2 className="aside-bloque__titulo">Leyenda de Calor</h2>
            <ul className="leyenda" role="list">
              <li><span className="leyenda__muestra leyenda__muestra--caliente" aria-hidden="true"></span> Zona Caliente</li>
              <li><span className="leyenda__muestra leyenda__muestra--templada" aria-hidden="true"></span> Zona Templada</li>
              <li><span className="leyenda__muestra leyenda__muestra--fria"     aria-hidden="true"></span> Zona Fría</li>
            </ul>
          </div>

          <div className="aside-bloque aside-bloque--accesos">
            <h2 className="aside-bloque__titulo">Acceso rápido</h2>
            <nav aria-label="Atajos del panel">
              <ul role="list">
                <li><a href="/mapa">→ Ver mapa en vivo</a></li>
                <li><a href="/reportes">→ Descargar reporte</a></li>
                <li><a href="/contacto">→ Soporte técnico</a></li>
              </ul>
            </nav>
          </div>
        </aside>
      </div>

      {/* ── FOOTER ── */}
      <footer className="app-footer" role="contentinfo">
        <p>© {new Date().getFullYear()} Cencosud S.A. — Sistema VCM · Datos simulados con fines académicos</p>
        <p className="app-footer__stack">React · SCSS · Vite · React Router v6</p>
      </footer>

    </div>
  )
}

// Placeholder para rutas del avance 2
function PlaceholderPage({ titulo }) {
  return (
    <section className="placeholder-page">
      <h1>{titulo}</h1>
      <p>Esta sección estará disponible en el próximo avance.</p>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
