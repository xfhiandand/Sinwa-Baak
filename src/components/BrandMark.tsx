type BrandMarkProps = { compact?: boolean; light?: boolean }

export default function BrandMark({ compact = false, light = false }: BrandMarkProps) {
  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href="#beranda" aria-label="SINWA STUDIO, kembali ke beranda">
      <span className="brand__symbol" aria-hidden="true">S</span>
      {!compact && (
        <span className="brand__wordmark">
          <strong>SINWA</strong>
          <span>STUDIO</span>
        </span>
      )}
    </a>
  )
}
