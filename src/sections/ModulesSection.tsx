import LineIcon from '../components/LineIcon'
import SectionHeading from '../components/SectionHeading'
import { modules } from '../data/landing'

export default function ModulesSection() {
  return (
    <section className="modules-section section-pad" id="ruang-lingkup">
      <div className="container">
        <div className="modules-heading-row" data-reveal>
          <SectionHeading
            eyebrow="02 — RUANG LINGKUP"
            title="Satu ekosistem. Setiap kebutuhan punya ruang."
            description="Gambaran modul yang disiapkan untuk dikembangkan secara bertahap. Bagian-bagian ini merupakan arah pengembangan SINWA STUDIO, bukan fitur yang sudah aktif."
          />
          <div className="modules-side-note"><span className="modules-side-note__dot" /> MODULAR BY DESIGN <span>↗</span></div>
        </div>

        <div className="module-grid">
          {modules.map((module, index) => (
            <article className={`module-card module-card--${index + 1}`} key={module.number} data-reveal>
              <div className="module-card__top">
                <span className="module-icon"><LineIcon name={module.icon} size={22} /></span>
                <span className="module-number">{module.number} / 06</span>
              </div>
              <div className="module-card__body">
                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </div>
              <div className="module-card__foot"><span>RENCANA MODUL</span><span aria-hidden="true">↗</span></div>
            </article>
          ))}
        </div>
        <div className="modules-footnote" data-reveal><span className="modules-footnote__spark">✳</span><span>Modul akan diaktifkan satu per satu setelah fondasi dan alur datanya siap.</span></div>
      </div>
    </section>
  )
}
