import CompareSlider from './CompareSlider.jsx'
import SectionHead from './SectionHead.jsx'
import { comparisons } from '../site.js'

function BeforeAfter() {
  return (
    <section className="before-after" id="antesdepois">
      <div className="shell">
        <SectionHead
          eyebrow="Resultados reais"
          title="Antes & Depois"
          note="Arraste o cursor sobre a imagem para comparar o antes e o depois de cada serviço."
        />
        <div className="compare-grid">
          {comparisons.map((item, i) => (
            <div className="reveal" key={item.key} style={{ '--i': i }}>
              <CompareSlider
                label={item.label}
                before={item.before}
                after={item.after}
              />
              <h3 className="compare-title">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BeforeAfter
