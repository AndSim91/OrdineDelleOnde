import { useEffect, useRef, useState } from 'react'

type AutoplayVideoProps = {
  videoId: string
  title: string
}

export function AutoplayVideo({ videoId, title }: AutoplayVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        setPlaying(entries[0].isIntersecting)
      },
      { threshold: 0.35 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="gallery-video" ref={containerRef}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <img src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt={title} loading="lazy" />
      )}
    </div>
  )
}
