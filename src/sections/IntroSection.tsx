import LineIcon from '../components/LineIcon'
import { highlights } from '../data/landing'

export default function IntroSection() {
  return (
    <section className="intro-section section-pad" id="tentang">
      <div className="container">
        <div className="intro-topline"><span className="eyebrow">TENTANG SINWA STUDIO</span><span className="intro-topline__index">01 — 03</span></div>
        <div className="intro-layout">
          <div className="intro-statement">
            <h2>Akademik yang tertata, dimulai dari <em>sistem yang terhubung.</em></h2>
          </div>
          <div className="intro-description">
            <p>SINWA STUDIO adalah fondasi sistem informasi akademik yang dikembangkan untuk membantu aktivitas kampus berjalan dalam alur informasi yang lebih jelas.</p>
            <p>Bukan sekadar kumpulan menu. Setiap modul akan dirancang agar dapat saling mendukung, dengan pengembangan yang terukur dan berkelanjutan.</p>
            <a className="text-link text-link--blue" href="#ruang-lingkup">Lihat ruang lingkup pengembangan <span aria-hidden="true">→</span></a>
          </div>
        </div>

        <div className="highlight-grid">
          {highlights.map((item, index) => (
            <article className="highlight-card" key={item.title}>
              <div className="highlight-card__top"><span className="icon-tile"><LineIcon name={item.icon} /></span><span className="card-index">0{index + 1}</span></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
