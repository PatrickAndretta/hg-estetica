import {
  instagram,
  instagramHandle,
  phoneLabel,
  whatsappUrl,
} from '../site.js'

function FooterCta() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top reveal">
          <div>
            <h2>
              Bora deixar
              <br />
              ele impecável?
            </h2>
            <p className="footer-text">
              Envie modelo/ano do veículo e o serviço desejado. Retornamos
              rapidinho.
            </p>
          </div>
          <a
            className="btn btn-dark btn-lg"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp · {phoneLabel}
          </a>
        </div>
        <div className="footer-bottom">
          <span>© HG Estética Automotiva</span>
          <a href={instagram}>Instagram {instagramHandle}</a>
        </div>
      </div>
    </footer>
  )
}

export default FooterCta
