export default function HeroSection() {
  return (
    <section className="hero-section" id="beranda">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="status-dot" /> SISTEM INFORMASI AKADEMIK</div>
          <h1>Satu ruang untuk <span>perjalanan</span> akademik.</h1>
          <p className="hero-description">
            SINWA STUDIO dirancang sebagai ekosistem digital yang menyatukan informasi dan layanan akademik agar lebih terstruktur, mudah diakses, dan terus berkembang.
          </p>
          <div className="hero-actions">
            <a className="button button--dark" href="#ruang-lingkup">Jelajahi ruang lingkup <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#tentang">Kenali SINWA STUDIO <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-note">
            <span className="hero-note__icon" aria-hidden="true">✳</span>
            <span>Dibangun bertahap. Disiapkan untuk jangka panjang.</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Ilustrasi tampilan sistem akademik">
          <div className="visual-orbit visual-orbit--one" />
          <div className="visual-orbit visual-orbit--two" />
          <div className="dashboard-preview">
            <div className="preview-topbar">
              <div className="preview-brand"><span className="preview-brand__mark">S</span><span>SINWA <b>STUDIO</b></span></div>
              <span className="preview-menu-dots">•••</span>
            </div>
            <div className="preview-content">
              <div className="preview-greeting">
                <div>
                  <span className="preview-label">PUSAT INFORMASI AKADEMIK</span>
                  <h2>Ruang akademik<br />yang terhubung.</h2>
                </div>
                <div className="preview-avatar">S</div>
              </div>
              <div className="preview-stats">
                <div className="preview-stat preview-stat--accent">
                  <span className="preview-stat__icon">▦</span>
                  <span className="preview-stat__label">Data akademik</span>
                  <strong>Terpusat</strong>
                  <span className="preview-stat__foot">Satu sumber informasi</span>
                </div>
                <div className="preview-stat">
                  <span className="preview-stat__icon">⌘</span>
                  <span className="preview-stat__label">Layanan</span>
                  <strong>Terintegrasi</strong>
                  <span className="preview-stat__foot">Dirancang bertahap</span>
                </div>
              </div>
              <div className="preview-lower">
                <div className="preview-activity">
                  <div className="preview-section-title"><b>Ruang lingkup sistem</b><span>01 — 06</span></div>
                  <div className="preview-progress"><i /><i /><i /><i /><i /><i /></div>
                  <div className="preview-activity-foot"><span>Pengembangan modular</span><span className="preview-pill">Preview</span></div>
                </div>
                <div className="preview-stamp"><span>SS</span><small>ACADEMIC<br />WORKSPACE</small></div>
              </div>
            </div>
            <div className="preview-bottomline"><span /> SINWA STUDIO <span className="preview-bottomline__right">SISTEM INFORMASI AKADEMIK</span></div>
          </div>
          <div className="floating-chip floating-chip--top"><span className="floating-chip__symbol">✦</span><span><b>Terstruktur</b><small>Informasi dalam satu ruang</small></span></div>
          <div className="floating-chip floating-chip--bottom"><span className="floating-chip__check">✓</span><span><b>Modular</b><small>Mudah dikembangkan</small></span></div>
        </div>
      </div>
      <div className="container hero-bottom"><span>01 / PLATFORM AKADEMIK</span><span className="hero-bottom__line" /><a href="#tentang">GULIR UNTUK MENJELAJAHI ↓</a></div>
    </section>
  )
}
