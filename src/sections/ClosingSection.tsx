import BrandMark from '../components/BrandMark'

export default function ClosingSection() {
  return (
    <>
      <section className="closing-section" id="kontak">
        <div className="container closing-panel">
          <div className="closing-orb closing-orb--one" />
          <div className="closing-orb closing-orb--two" />
          <div className="closing-content">
            <span className="eyebrow eyebrow--light">LANGKAH PERTAMA</span>
            <h2>Mulai dari fondasi.<br /><em>Kembangkan bersama.</em></h2>
            <p>Kita mulai dengan fondasi yang rapi. Identitas institusi, kanal kontak, dan modul akademik dapat ditambahkan setelah arahan pengembangan ditetapkan.</p>
            <a className="button button--light" href="#ruang-lingkup">Lihat rencana modul <span aria-hidden="true">↗</span></a>
            <small className="contact-note">Kanal kontak resmi dapat ditambahkan pada tahap berikutnya.</small>
          </div>
          <div className="closing-mark" aria-hidden="true"><span>S</span><small>SINWA<br />STUDIO</small></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand-block">
            <BrandMark light />
            <p>Sistem Informasi Akademik<br />Dirancang untuk terus berkembang.</p>
          </div>
          <div className="footer-links">
            <span>JELAJAHI</span>
            <a href="#beranda">Beranda</a>
            <a href="#tentang">Tentang</a>
            <a href="#ruang-lingkup">Ruang Lingkup</a>
          </div>
          <div className="footer-meta">
            <span>PLATFORM</span>
            <p>Akademik dalam satu ekosistem.</p>
            <span className="footer-status"><i /> LANDING PAGE · TAHAP 01</span>
          </div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} SINWA STUDIO</span><span>BUILT MODULAR, GROWN TOGETHER.</span></div>
      </footer>
    </>
  )
}
