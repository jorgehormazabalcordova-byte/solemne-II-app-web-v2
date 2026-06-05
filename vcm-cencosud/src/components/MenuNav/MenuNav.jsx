import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './MenuNav.scss'

/**
 * <MenuNav />
 * Barra de navegación principal del sistema VCM Cencosud.
 *
 * Props:
 *   links — array de { label: string, path: string }
 */
export default function MenuNav({ links = [] }) {
  const [abierto, setAbierto] = useState(false)

  return (
    <nav className="menu-nav" aria-label="Menú principal de navegación">

      {/* Botón hamburguesa — solo visible en móvil */}
      <button
        className={`menu-nav__toggle ${abierto ? 'menu-nav__toggle--open' : ''}`}
        onClick={() => setAbierto(p => !p)}
        aria-expanded={abierto}
        aria-controls="menu-nav-lista"
        aria-label={abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
        type="button"
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      {/* Lista de links — Flexbox para distribución horizontal */}
      <ul
        id="menu-nav-lista"
        className={`menu-nav__lista ${abierto ? 'menu-nav__lista--abierta' : ''}`}
        role="list"
      >
        {links.map(({ label, path }) => (
          <li key={path} className="menu-nav__item">
            <NavLink
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `menu-nav__link${isActive ? ' menu-nav__link--activo' : ''}`
              }
              onClick={() => setAbierto(false)}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
