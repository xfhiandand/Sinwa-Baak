import LineIcon from '../components/LineIcon'
import SectionHeading from '../components/SectionHeading'
import { modules } from '../data/landing'

export default function ModulesSection() {
  return (
    <section className="modules-section section-pad" id="ruang-lingkup">
      <div className="container">
        <div className="modules-heading-row">
          <SectionHeading
            eyebrow="RUANG LINGKUP PENGEMBANGAN"
            title="Satu ekosistem. Banyak kemungkinan."
            description="Berikut gambaran modul yang dapat kita bangun secara bertahap. Daftar ini adalah arah pengembangan, bukan fitur yang sudah aktif."
          />
          <div className="modules-side-note"><span className="modules-side-note__dot" /> ARSITEKTUR MODULAR <span>•</span> TAHAP 01</div>
        </div>

        <div className="module-grid">
          {modules.map((module) => (
            <article className="module-card" key={module.number}>
              <div className="module-card__top">
                <span className="module-icon"><LineIcon name={module.icon} size={21} /></span>
                <span className="module-number">{module.number}</span>
              </div>
              <div className="module-card__body">
                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </div>
              <div className="module-card__foot"><span>RENCANA MODUL</span><span aria-hidden="true">↗</span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
