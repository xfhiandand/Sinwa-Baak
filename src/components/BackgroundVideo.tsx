import { useEffect, useState } from 'react'

export default function BackgroundVideo() {
  const [videoReady, setVideoReady] = useState(false)
  const [motionAllowed, setMotionAllowed] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const updatePreference = () => setMotionAllowed(preference.matches)
    updatePreference()
    preference.addEventListener?.('change', updatePreference)
    return () => preference.removeEventListener?.('change', updatePreference)
  }, [])

  return (
    <div className={`site-background ${videoReady ? 'site-background--ready' : ''}`} aria-hidden="true">
      {motionAllowed && (
        <video
          className="site-background__video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
        >
          <source src="/videos/sinwa-background.mp4" type="video/mp4" />
        </video>
      )}
      <div className="site-background__wash" />
    </div>
  )
}
