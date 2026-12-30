import BrandMark from '../components/BrandMark'

export default function ClosingSection() {
  return (
    <>
      <section className="closing-section" id="kontak">
        <div className="container">
          <div className="closing-panel" data-reveal>
            <div className="closing-panel__orb closing-panel__orb--one" />
            <div className="closing-panel__orb closing-panel__orb--two" />
            <div className="closing-content">
              <span className="eyebrow eyebrow--light">03 — LANGKAH SELANJUTNYA</span>
              <h2>Mulai dari satu ruang. <em>Tumbuh tanpa batas.</em></h2>
              <p>Fondasi SINWA STUDIO disiapkan untuk berkembang. Kita bangun setiap modul dengan terarah, satu tahap demi satu tahap.</p>
              <a className="button button--lilac button--large" href="#beranda">Kembali ke beranda <span aria-hidden="true">↑</span></a>
            </div>
            <div className="closing-orbit" aria-hidden="true"><span>S</span><small>SINWA<br />STUDIO</small></div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand-block">
            <BrandMark light />
            <p>Sistem Informasi Akademik<br />Satu ruang untuk perjalanan akademik.</p>
          </div>
          <div className="footer-links">
            <span>JELAJAHI</span>
            <a href="#beranda">Beranda</a>
            <a href="#tentang">Tentang</a>
            <a href="#ruang-lingkup">Ruang lingkup</a>
          </div>
          <div className="footer-meta">
            <span>PLATFORM</span>
            <p>Dibangun modular.<br />Dikembangkan bersama.</p>
            <span className="footer-status"><i /> TAHAP 01 · LANDING PAGE</span>
          </div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} SINWA STUDIO</span><span>SATU RUANG. LEBIH TERHUBUNG.</span></div>
      </footer>
    </>
  )
}
