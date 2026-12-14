import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons'

type AutoplayVideoProps = {
  src: string
  poster: string
  title: string
  variant?: 'hero' | 'band' | 'gallery'
}

export function AutoplayVideo({ src, poster, title, variant = 'gallery' }: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const manualPause = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    function update() {
      if (!video) return
      if (motion.matches || manualPause.current || !visible || document.hidden) {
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
  }, [])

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
