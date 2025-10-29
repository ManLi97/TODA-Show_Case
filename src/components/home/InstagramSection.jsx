import { Instagram, Play } from 'lucide-react'
import Card from '../common/Card'
import Button from '../common/Button'
import { useRef, useEffect, useState } from 'react'

// Video component used by the feed
const VideoPost = ({ id, src, isActive, onSelect }) => {
  const ref = useRef(null)

  // Attach the source once on mount so browser can fetch metadata (thumbnail frame)
  useEffect(() => {
    const vid = ref.current
    if (!vid) return
    vid.src = src
  }, [src])

  // Handle play / pause depending on active state
  useEffect(() => {
    const vid = ref.current
    if (!vid) return

    if (isActive) {
      vid.play().catch(() => {})
    } else {
      vid.pause()
      vid.currentTime = 0 // ensure first frame remains visible
    }
  }, [isActive])

  return (
    <div
      className="relative w-full h-full cursor-pointer"
      onClick={() => onSelect(id)}
    >
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover rounded-lg"
      />

      {/* Play overlay when inactive */}
      {!isActive && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <Play size={40} className="text-white" />
        </div>
      )}
    </div>
  )
}

const InstagramSection = () => {

  // Instagram highlight videos (exactly 4)
  const highlights = [
    {
      id: 1,
      src: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/f2be8dddbaf84117b9de27cf825f1541.MOV',
      poster: '/placeholder_poster.jpg',
    },
    {
      id: 2,
      src: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/b1a40918971f483da8c45c9e9a9c707e.MOV',
      poster: '/placeholder_poster.jpg',
    },
    {
      id: 3,
      src: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/836290824b8549fab8edfc3e897f8cb1.MOV',
      poster: '/placeholder_poster.jpg',
    },
    {
      id: 4,
      src: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/2b2462c7e0fd4ab29ceb8d1982b5987c.MOV',
      poster: '/placeholder_poster.jpg',
    },
  ]

  return (
    <section className="container-custom mt-12">
      <Card>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-accent-gold">Folge mir auf Instagram</h2>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-body hover:text-link-hover transition-colors"
          >
            <Instagram size={20} />
            <span>@dein_handle</span>
          </a>
        </div>
        
        {/* track active video */}
        <InstagramFeed highlights={highlights} />
        
      </Card>
    </section>
  )
}

// Separate component to encapsulate feed logic
const InstagramFeed = ({ highlights }) => {
  const sectionRef = useRef(null)
  const [activeId, setActiveId] = useState(null)

  // Play first video when section enters viewport
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveId(highlights[0]?.id ?? null)
        } else {
          setActiveId(null)
        }
      },
      { threshold: 0.3 }
    )
    io.observe(section)
    return () => io.disconnect()
  }, [highlights])

  return (
    <>
      <div
        ref={sectionRef}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {highlights.map(({ id, src }) => (
          <div
            key={id}
            className="relative aspect-[9/16] overflow-hidden rounded-lg bg-bg-secondary/20"
          >
            <VideoPost
              id={id}
              src={src}
              isActive={activeId === id}
              onSelect={setActiveId}
            />
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <Button
          to="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
        >
          Jetzt Instagram ansehen
        </Button>
      </div>
    </>
  )
}

export default InstagramSection
