'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { useIsMobile } from '@/hooks/useIsMobile'
import HeroSearch from './HeroSearch'

export default function HeroSection2() {
  const { t } = useLanguage()
  const isMobile = useIsMobile()
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const setRate = () => { video.playbackRate = 0.75 }
    setRate()
    video.addEventListener('loadedmetadata', setRate)
    return () => video.removeEventListener('loadedmetadata', setRate)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      style={{
        height: '100vh', minHeight: '600px',
        overflow: 'hidden', position: 'relative',
        backgroundColor: '#000',
      }}
    >
      {/* ── Video background ── */}
      <video
        ref={videoRef}
        src="/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center top',
          display: 'block',
          transform: 'translateZ(0)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 1.2s ease',
        }}
      />

      {/* ── Overlay: white base + gradiente top/bottom ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none',
        background: `linear-gradient(to bottom,
          #ffffff        0%,
          #ffffff        12%,
          rgba(255,255,255,0.82) 22%,
          rgba(255,255,255,0.40) 38%,
          rgba(255,255,255,0.40) 72%,
          rgba(255,255,255,0.60) 88%,
          rgba(255,255,255,0.75) 100%
        )`,
      }} />

      {/* ── Liquid glass — cubre todo el video ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none',
        background: 'rgba(255,255,255,0.22)',
        backdropFilter: 'blur(1.8px)',
        WebkitBackdropFilter: 'blur(1.8px)',
      }} />

      {/* ── Título y subtítulo ── */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '10px',
        padding: isMobile ? '0 16px' : '0 2.222vw',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-16px)',
        transition: 'opacity 0.75s ease 0.35s, transform 0.75s ease 0.35s',
        pointerEvents: 'none',
      }}>
        <h1 style={{
          fontFamily: 'var(--font-nunito-sans)',
          fontWeight: 800,
          fontSize: 'clamp(28px, 3.4vw, 52px)',
          color: '#171717',
          margin: 0,
          textAlign: 'center',
          lineHeight: 1.18,
          maxWidth: '720px',
          textShadow: '0 1px 8px rgba(255,255,255,0.7)',
        }}>
          {t.hero.headline}
        </h1>
        <p style={{
          fontFamily: 'var(--font-nunito-sans)',
          fontWeight: 400,
          fontSize: 'clamp(14px, 1.4vw, 18px)',
          color: '#171717',
          margin: 0,
          textAlign: 'center',
          lineHeight: 1.5,
          maxWidth: '560px',
          textShadow: '0 1px 6px rgba(255,255,255,0.6)',
        }}>
          {t.hero.subheadline}
        </p>

        {/* Search bar */}
        <div style={{ marginTop: isMobile ? '12px' : '24px', width: '100%', maxWidth: '680px', pointerEvents: 'auto' }}>
          <HeroSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        </div>
      </div>
    </section>
  )
}
