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
      src:
        'https://v5.airtableusercontent.com/v3/u/45/45/1758816000000/YRouQc1qiJGXsnT-Czbpog/jYo41h04Pi1TpA4QqJ2OyeTBNoqPsR7h6coh1HjY_2dHSaN90q5mlrM9K4rozCHrjHeIkxYHsAcaSyR7J-eRiNUA6cqQzZGOCYkYT5AmFpE6NSXRCc4pURFxDqvOCztQUoxXnDNfVoTQ6EtEFe5J2JfI4dHXQECpLqbFvxY5LNIwnDWgtIoCtr39K-xAbbCn/041x34dOYUjnadvdENCR3eiQFF6tKoufh4vw_Sy8y34',
      poster: '/placeholder_poster.jpg',
    },
    // Duplicate the same source for placeholders until additional links provided
    {
      id: 2,
      src:
        'https://v5.airtableusercontent.com/v3/u/45/45/1758816000000/DHwmP3Gfom2QUrMIjoXqEw/uULaJG7NedwX4FsWktYs0si0I54pCS3glABdm8AxDA6lc6o1YV_7zjm5cPViuo23wA8-ia3UQuCzLGa4twucaTqFb0-WnyoowVT6CBWfcXZJ1UBdKvzOAyRziuS0S288CGPErgCLfy4lNIdAbLo7BFkm-ZDIr8pAA11EeW_y_bqkz8ZC_gfbWj0m7XCYpXzs/nY130sKnKPd2OVjbBUZJqq1Fz4BeCCIw8R406vPn2oY',
      poster: '/placeholder_poster.jpg',
    },
    {
      id: 3,
      src:
        'https://v5.airtableusercontent.com/v3/u/45/45/1758816000000/ydbpbEWuNpC_hgMWjAJ2gQ/6tft7Ff8cilMWioE6S4_CJyOzqeHkoXTSDr-3YKkNJwvmte66kzrTvzUEC9HhfT7k5Bs1pCqufpdvt0ZedcdAAWSn1tIJVRt7pmMijRdl6b2Azx20FT3Ibmj3wpaLVTod5P-uqFxtr79slYhTWF-6qZZg-HTeKUNr9-coALxl1_ueCY5M1DFsA0rV3clOuFv/Rl_sTaitcihX1L5I0YeKJG9LteKC1Ho2Q3iZDC6GOD8',
      poster: '/placeholder_poster.jpg',
    },
    {
      id: 4,
      src:
        'https://v5.airtableusercontent.com/v3/u/45/45/1758816000000/Y3bsC7uhZhdSDkMHDmtyFA/7iFE709MpdbAhckLUDHD9iUIhP304VnqQY1BJhaO9TeXS0cB4lFwqqEw3SGMis16kEQKWr4fsX0UL3LddvhLpEDcKBXCPD4vDN5Q3zDhYd-b7SiBjthBnyRs2vY3f4_GIUBkm92HswuSFbLKxkUzLRZajCsL1nswzMyh-yXmZdGlsadHsNsHuBnahumB_q-v/uLVVuSEnfoBVPFYbnF5Dbtk-zBbPb1gTDQGbDKkZj2s',
      poster: '/placeholder_poster.jpg',
    },
  ]

  return (
    <section className="container-custom mt-12">
      <Card>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-accent-purple">Dana auf Instagram</h2>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-body hover:text-link-hover transition-colors"
          >
            <Instagram size={20} />
            <span>@dana_ink</span>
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
