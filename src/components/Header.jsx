import { useState } from 'react'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#categories', label: 'Categories' },
  { href: '#about', label: 'About' },
  { href: '#popular', label: 'Popular Food' },
  { href: '#testimonials', label: 'Testimonials' },
]

export default function Header({ totalItems, onOpenLogin, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky-top bg-white">
      <nav className="navbar navbar-expand-md ck-navbar">
        <a href="#home" className="navbar-brand logo m-0">
          <i className="fa-solid fa-utensils" />
          Crave<span>Kart</span>
        </a>

        <ul className={`navbar-nav nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV_LINKS.map((item) => (
            <li className="nav-item" key={item.href}>
              <a
                className="nav-link p-0"
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions d-flex align-items-center">
          <button
            type="button"
            className="btn login-btn"
            onClick={onOpenLogin}
          >
            <i className="fa-regular fa-user" /> Login
          </button>
          <button type="button" className="btn cart-btn" onClick={onOpenCart}>
            <i className="fa-solid fa-cart-shopping" />
            Cart
            <span className="badge rounded-pill">{totalItems}</span>
          </button>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} />
        </button>
      </nav>
    </header>
  )
}
