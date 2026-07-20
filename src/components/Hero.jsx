import { whatsappUrl } from '../site.js'

function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="hero-slideshow" aria-hidden="true">
        <div
          className="hero-slide"
          style={{ backgroundImage: 'url(/hero1.webp)' }}
        />
        <div
          className="hero-slide"
          style={{ backgroundImage: 'url(/hero2.webp)' }}
        />
        <div
          className="hero-slide"
          style={{ backgroundImage: 'url(/hero3.webp)' }}
        />
      </div>
      <div className="hero-glow" aria-hidden="true" />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-bar hero-anim" style={{ '--i': 0 }}>
            Cascavel · PR
          </p>
          <h1 className="hero-anim" style={{ '--i': 1 }}>
            Seu carro
            <br />
            com brilho de
            <br />
            <span className="accent">concessionária.</span>
          </h1>
          <p className="hero-text hero-anim" style={{ '--i': 2 }}>
            Estética automotiva premium: lavagem, polimento, vitrificação e
            proteção de pintura com produtos de alto padrão e acabamento de
            detalhista.
          </p>
          <div className="hero-actions hero-anim" style={{ '--i': 3 }}>
            <a
              className="btn btn-green btn-lg"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir orçamento no WhatsApp
            </a>
            <a className="btn btn-ghost btn-lg" href="#serv">
              Ver serviços
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
