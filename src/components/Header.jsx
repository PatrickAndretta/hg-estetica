import { useState } from 'react'
import Logo from './Logo.jsx'
import { nav, whatsappUrl } from '../site.js'
import { useScrolled } from '../hooks/useScrolled.js'

function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  const headerClass = [
    'site-header',
    scrolled ? 'is-scrolled' : '',
    open ? 'is-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClass}>
      <div className="shell header-inner">
        <Logo />

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
        </button>

        <div className="header-menu" id="site-menu">
          <nav className="site-nav" aria-label="Navegação principal">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={close}>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className="btn btn-yellow header-cta"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
