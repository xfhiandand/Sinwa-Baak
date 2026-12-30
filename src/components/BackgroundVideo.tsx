import { useEffect, useState } from 'react'

type BackgroundVideoProps = {
  source?: string
  fallbackSource?: string
}

const DEFAULT_SOURCE = '/videos/sinwa-background.mp4'

export default function BackgroundVideo({
  source = DEFAULT_SOURCE,
  fallbackSource = DEFAULT_SOURCE,
}: BackgroundVideoProps) {
  const [videoReady, setVideoReady] = useState(false)
  const [motionAllowed, setMotionAllowed] = useState(false)
  const [activeSource, setActiveSource] = useState(source)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const updatePreference = () => setMotionAllowed(preference.matches)
    updatePreference()
    preference.addEventListener?.('change', updatePreference)
    return () => preference.removeEventListener?.('change', updatePreference)
  }, [])

  useEffect(() => {
    setVideoReady(false)
    setActiveSource(source)
  }, [source])

  const handleVideoError = () => {
    if (activeSource !== fallbackSource) {
      setVideoReady(false)
      setActiveSource(fallbackSource)
      return
    }
    setVideoReady(false)
  }

  return (
    <div className={`site-background ${videoReady ? 'site-background--ready' : ''}`} aria-hidden="true">
      {motionAllowed && (
        <video
          key={activeSource}
          className="site-background__video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          onCanPlay={() => setVideoReady(true)}
          onError={handleVideoError}
        >
          <source src={activeSource} type="video/mp4" />
        </video>
      )}
      <div className="site-background__wash" />
    </div>
  )
}
