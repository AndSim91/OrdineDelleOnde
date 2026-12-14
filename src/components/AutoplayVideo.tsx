import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons'

type AutoplayVideoProps = {
  src: string
  poster: string
  title: string
  variant?: 'hero' | 'band' | 'gallery' | 'event'
  suspended?: boolean
}

export function AutoplayVideo({ src, poster, title, variant = 'gallery', suspended = false }: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const manualPause = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (suspended) {
      video.pause()
      return
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const saveData = variant === 'event' && connection?.saveData
    let visible = false
    function update() {
      if (!video) return
      if (motion.matches || saveData || manualPause.current || !visible || document.hidden) {
        video.pause()
      } else {
        void video.play().catch(() => undefined)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(video)
    motion.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [suspended, variant])

  function toggle() {
    const video = videoRef.current
    if (!video) return
    manualPause.current = !video.paused
    if (video.paused) void video.play().catch(() => undefined)
    else video.pause()
  }

  return (
    <div className={`video-frame ${variant}-video`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="video-toggle"
        aria-label={`${playing ? 'Metti in pausa' : 'Riproduci'} il video · ${title}`}
        onClick={toggle}
      >
        <Icon name={playing ? 'pause' : 'play'} />
      </button>
    </div>
  )
}
