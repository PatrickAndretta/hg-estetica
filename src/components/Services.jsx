import SectionHead from './SectionHead.jsx'
import { services, whatsappUrl, whatsappForService } from '../site.js'

function Services() {
  return (
    <section className="services" id="serv">
      <div className="shell">
        <SectionHead
          eyebrow="O que fazemos"
          title="Nossos serviços"
          note="Cada serviço com produtos premium e acabamento conferido peça por peça."
        />
        <div className="service-grid">
          {services.map((service, i) => (
            <a
              className="service-card reveal"
              key={service.id}
              href={whatsappForService(service.title)}
              target="_blank"
              rel="noopener noreferrer"
              style={{ '--i': i }}
            >
              <div
                className={`service-photo${service.image ? '' : ' plc'}`}
                style={{ borderBottomColor: service.accent }}
              >
                {service.image ? (
                  <img src={service.image} alt={service.title} loading="lazy" />
                ) : (
                  <span className="plc-label">[ foto: {service.photo} ]</span>
                )}
              </div>
              <div className="service-body">
                <p className="service-num">{service.id}</p>
                <h3>{service.title}</h3>
                <p className="service-text">{service.text}</p>
                <span className="service-link">Pedir no WhatsApp →</span>
              </div>
            </a>
          ))}

          <article
            className="service-cta reveal"
            style={{ '--i': services.length }}
          >
            <h3>Não sabe qual escolher?</h3>
            <a
              className="btn btn-dark"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale conosco
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Services
