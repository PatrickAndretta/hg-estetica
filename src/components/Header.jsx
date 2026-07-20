import Logo from './Logo.jsx'
import { nav, whatsappUrl } from '../site.js'
import { useScrolled } from '../hooks/useScrolled.js'

function Header() {
  const scrolled = useScrolled()

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="shell header-inner">
        <Logo />
        <nav className="site-nav" aria-label="Navegação principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="btn btn-yellow header-cta"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Falar no WhatsApp
        </a>
      </div>
    </header>
  )
}

export default Header
