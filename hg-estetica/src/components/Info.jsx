import { address, hours, mapEmbedUrl, mapLinkUrl } from '../site.js'

function Info() {
  return (
    <section className="info" id="horario">
      <div className="shell info-grid">
        <div className="panel reveal" style={{ '--i': 0 }}>
          <h3>Horários</h3>
          <dl className="hours">
            {hours.map((row) => (
              <div className="hours-row" key={row.days}>
                <dt>{row.days}</dt>
                <dd className={row.closed ? 'closed' : undefined}>{row.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="panel panel-alt reveal" style={{ '--i': 1 }}>
          <h3>Onde estamos</h3>
          <address className="address">
            {address.street}
            <br />
            {address.city}
          </address>
          <iframe
            className="map-embed"
            src={mapEmbedUrl}
            title="Localização da HG Estética Automotiva no Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            className="map-link"
            href={mapLinkUrl}
            target="_blank"
            rel="noreferrer"
          >
            Abrir no Google Maps →
          </a>
        </div>
      </div>
    </section>
  )
}

export default Info
