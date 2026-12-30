import LineIcon from '../components/LineIcon'
import { highlights } from '../data/landing'

export default function IntroSection() {
  return (
    <section className="intro-section section-pad" id="tentang">
      <div className="container">
        <div className="section-topline" data-reveal><span>01 — MENGENAL SINWA</span><span>PLATFORM AKADEMIK</span></div>
        <div className="intro-layout">
          <div className="intro-statement" data-reveal>
            <span className="eyebrow">LEBIH DARI SEKADAR PORTAL</span>
            <h2>Ruang kerja akademik yang <em>bergerak bersama.</em></h2>
          </div>
          <div className="intro-description" data-reveal>
            <p>SINWA STUDIO dirancang sebagai satu ruang digital untuk menyatukan informasi dan layanan akademik dalam alur yang lebih jelas.</p>
            <p>Setiap bagian dibangun secara modular, sehingga sistem dapat berkembang mengikuti kebutuhan kampus tanpa kehilangan kesederhanaannya.</p>
            <a className="text-link" href="#ruang-lingkup">Lihat ruang lingkup platform <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="highlight-grid">
          {highlights.map((item, index) => (
            <article className="highlight-card" key={item.title} data-reveal>
              <div className="highlight-card__top"><span className="icon-tile"><LineIcon name={item.icon} /></span><span className="card-index">0{index + 1}</span></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="highlight-card__arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
