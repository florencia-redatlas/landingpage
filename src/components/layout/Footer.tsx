'use client'

import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { type Country } from '@/contexts/LanguageContext'
import { useIsMobile } from '@/hooks/useIsMobile'

type PropType = 'residential' | 'commercial'

const CITIES: Record<Country, string[]> = {
  PR: [
    'Adjuntas', 'Aguada', 'Aguadilla', 'Aguas Buenas', 'Aibonito', 'Añasco', 'Arecibo', 'Arroyo',
    'Barceloneta', 'Barranquitas', 'Bayamón', 'Cabo Rojo', 'Caguas', 'Camuy', 'Canóvanas', 'Carolina',
    'Cataño', 'Cayey', 'Ceiba', 'Ciales', 'Cidra', 'Coamo', 'Comerío', 'Corozal', 'Culebra', 'Dorado',
    'Fajardo', 'Florida', 'Guánica', 'Guayama', 'Guayanilla', 'Guaynabo', 'Gurabo', 'Hatillo',
    'Hormigueros', 'Humacao', 'Isabela', 'Jayuya', 'Juana Díaz', 'Juncos', 'Lajas', 'Lares',
    'Las Marías', 'Las Piedras', 'Loíza', 'Luquillo', 'Manatí', 'Maricao', 'Maunabo', 'Mayagüez',
    'Moca', 'Morovis', 'Naguabo', 'Naranjito', 'Orocovis', 'Patillas', 'Peñuelas', 'Ponce',
    'Quebradillas', 'Rincón', 'Río Grande', 'Sabana Grande', 'Salinas', 'San Germán', 'San Juan',
    'San Lorenzo', 'San Sebastián', 'Santa Isabel', 'Toa Alta', 'Toa Baja', 'Trujillo Alto',
    'Utuado', 'Vega Alta', 'Vega Baja', 'Vieques', 'Villalba', 'Yabucoa', 'Yauco',
  ],
  CO: [
    'Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena', 'Cúcuta', 'Bucaramanga', 'Pereira',
    'Manizales', 'Santa Marta', 'Ibagué', 'Pasto', 'Montería', 'Villavicencio', 'Valledupar',
    'Armenia', 'Soledad', 'Sincelejo', 'Popayán', 'Neiva', 'Riohacha', 'Quibdó', 'Tunja',
    'Florencia', 'Arauca', 'Yopal', 'Mocoa', 'Mitú', 'Puerto Carreño', 'San José del Guaviare',
    'Leticia', 'Inírida', 'Bello', 'Itagüí', 'Envigado', 'Sabaneta', 'La Estrella', 'Copacabana',
    'Girardota', 'Barbosa', 'Soacha', 'Facatativá', 'Zipaquirá', 'Chía', 'Fusagasugá', 'Mosquera',
    'Madrid', 'Funza', 'Palmira', 'Buenaventura', 'Tulúa', 'Buga', 'Cartago', 'Floridablanca',
    'Girón', 'Piedecuesta', 'Barrancabermeja', 'Maicao', 'Lorica', 'Turbo', 'Apartadó',
  ],
}

const TYPES: Record<PropType, string[]> = {
  residential: ['Houses', 'Apartments', 'Multi-Family', 'Lands'],
  commercial:  ['Commercial Property', 'Land', 'Offices', 'Industrial Property'],
}

const VISIBLE_COUNT = 12

function buildColumns(types: string[], cities: string[]) {
  return types.map((type) => ({
    header: type,
    links: cities.map((city) => `${type} in ${city}`),
  }))
}

const SEO: Record<Country, Record<PropType, ReturnType<typeof buildColumns>>> = {
  PR: { residential: buildColumns(TYPES.residential, CITIES.PR), commercial: buildColumns(TYPES.commercial, CITIES.PR) },
  CO: { residential: buildColumns(TYPES.residential, CITIES.CO), commercial: buildColumns(TYPES.commercial, CITIES.CO) },
}

function ChevronDown() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}
function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20.06 12 20.06 12 20.06s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
  )
}
function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

const SOCIAL = [
  { Icon: InstagramIcon, label: 'Instagram', href: '#' },
  { Icon: LinkedInIcon,  label: 'LinkedIn',  href: '#' },
  { Icon: FacebookIcon,  label: 'Facebook',  href: '#' },
  { Icon: YouTubeIcon,   label: 'YouTube',   href: '#' },
  { Icon: EmailIcon,     label: 'Email',     href: 'mailto:info@redatlas.com' },
]

const BOTTOM_LINKS = [
  { label: 'RED Atlas Inc ®', href: '#' },
  { label: 'Investors',            href: '#' },
  { label: 'Contact',              href: '#' },
  { label: 'Pricing',              href: '#' },
  { label: 'Notices and Policies', href: '#' },
]

interface DropdownProps {
  value: string
  options: { value: string; label: string }[]
  onChange: (v: string) => void
}

function InlineDropdown({ value, options, onChange }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const label = options.find((o) => o.value === value)?.label ?? value

  useEffect(() => {
    if (!open) return
    const handle = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [open])

  return (
    <div ref={ref} style={{ display: 'inline-block', position: 'relative' }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '4px',
          fontFamily: 'var(--font-nunito-sans)', fontWeight: 700,
          fontSize: '18px', color: '#14141a',
          background: 'none', border: 'none', borderBottom: 'none',
          cursor: 'pointer', padding: '0 0 1px', lineHeight: 1.3,
        }}
      >
        {label}
        <ChevronDown />
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 8px)', left: 0,
          backgroundColor: '#ffffff',
          boxShadow: '0 4px 20px rgba(0,0,0,0.13)',
          borderRadius: '10px', padding: '6px',
          minWidth: '180px', zIndex: 100,
        }}>
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false) }}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                fontFamily: 'var(--font-nunito-sans)',
                fontWeight: opt.value === value ? 700 : 400,
                fontSize: '14px', color: '#14141a',
                background: opt.value === value ? '#f5f5f5' : 'none',
                border: 'none', borderRadius: '6px', cursor: 'pointer',
                padding: '9px 12px', transition: 'background 0.12s',
              }}
              onMouseEnter={(e) => { if (opt.value !== value) (e.currentTarget as HTMLButtonElement).style.background = '#f9f9f9' }}
              onMouseLeave={(e) => { if (opt.value !== value) (e.currentTarget as HTMLButtonElement).style.background = 'none' }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Footer() {
  const { country, setCountry } = useLanguage()
  const isMobile = useIsMobile()
  const [propType, setPropType] = useState<PropType>('residential')
  const [expandedCols, setExpandedCols] = useState<Record<string, boolean>>({})

  const columns = SEO[country][propType]

  const toggleCol = (header: string) =>
    setExpandedCols((prev) => ({ ...prev, [header]: !prev[header] }))

  return (
    <footer id="footer" style={{
      backgroundColor: '#ffffff',
      fontFamily: 'var(--font-nunito-sans)',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
    }}>

      {/* ── SEO link section — flex:1 fills space so bottom bar stays at viewport bottom ── */}
      <div style={{
        flex: 1,
        padding: isMobile ? '56px 16px 32px' : '72px 2.222vw 40px',
        boxSizing: 'border-box',
      }}>

        {/* "Find [X] properties by municipality in [Y]" */}
        <div style={{
          display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '6px',
          marginBottom: '28px',
        }}>
          <span style={{ fontSize: isMobile ? '16px' : '18px', fontWeight: 400, color: '#14141a', lineHeight: 1.4 }}>Find</span>
          <InlineDropdown
            value={propType}
            options={[
              { value: 'residential', label: 'Residential' },
              { value: 'commercial',  label: 'Commercial'  },
            ]}
            onChange={(v) => { setPropType(v as PropType); setExpandedCols({}) }}
          />
          <span style={{ fontSize: isMobile ? '16px' : '18px', fontWeight: 400, color: '#14141a', lineHeight: 1.4 }}>properties by municipality in</span>
          <InlineDropdown
            value={country}
            options={[
              { value: 'PR', label: 'Puerto Rico' },
              { value: 'CO', label: 'Colombia'    },
            ]}
            onChange={(v) => { setCountry(v as Country); setExpandedCols({}) }}
          />
        </div>

        {/* Divider */}
        <div style={{ height: '1px', backgroundColor: '#e0e0e5', marginBottom: isMobile ? '24px' : '40px' }} />

        {/* Link grid: 2 cols on mobile, 4 on desktop */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
          gap: isMobile ? '20px 16px' : '32px',
        }}>
          {columns.map((col) => {
            const isExpanded = expandedCols[col.header] ?? false
            const shown = isExpanded ? col.links : col.links.slice(0, VISIBLE_COUNT)
            const hasMore = col.links.length > VISIBLE_COUNT
            return (
              <div key={col.header}>
                <h3 style={{
                  fontFamily: 'var(--font-nunito-sans)', fontWeight: 700,
                  fontSize: '14px', color: '#14141a',
                  margin: '0 0 12px', textTransform: 'none',
                }}>
                  {col.header}
                </h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {shown.map((link) => (
                    <li key={link}>
                      <a
                        href={`/search?type=${encodeURIComponent(col.header.toLowerCase())}&location=${encodeURIComponent(link.split(' in ')[1])}`}
                        style={{
                          fontFamily: 'var(--font-nunito-sans)', fontWeight: 400,
                          fontSize: '13px', color: '#666666',
                          textDecoration: 'none', transition: 'color 0.2s',
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#14141a' }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#666666' }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                  {hasMore && (
                    <li>
                      <button
                        onClick={() => toggleCol(col.header)}
                        style={{
                          fontFamily: 'var(--font-nunito-sans)', fontWeight: 600,
                          fontSize: '13px', color: '#d31216',
                          background: 'none', border: 'none', cursor: 'pointer',
                          padding: 0, textDecoration: 'underline', transition: 'opacity 0.2s',
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.7' }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }}
                      >
                        {isExpanded ? 'View less' : `View more (${col.links.length - VISIBLE_COUNT} more)`}
                      </button>
                    </li>
                  )}
                </ul>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{ height: '1px', backgroundColor: '#e0e0e5' }} />

      {/* ── Bottom bar ── */}
      {isMobile ? (
        <div style={{ padding: '20px 16px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          {/* Social icons */}
          <nav aria-label="Social media" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {SOCIAL.map(({ Icon, label, href }) => (
              <a key={label} href={href} aria-label={label}
                style={{ display: 'flex', alignItems: 'center', color: '#888888', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#14141a' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#888888' }}
              >
                <Icon />
              </a>
            ))}
          </nav>

          {/* Nav links — wrapping row */}
          <nav aria-label="Footer navigation" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', gap: '0' }}>
            {BOTTOM_LINKS.map((link, i) => (
              <span key={link.label} style={{ display: 'flex', alignItems: 'center' }}>
                {i > 0 && <span style={{ color: '#cccccc', margin: '0 8px', userSelect: 'none', fontSize: '12px' }}>|</span>}
                <a href={link.href}
                  style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: '12px', color: '#666666', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#14141a' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#666666' }}
                >
                  {link.label}
                </a>
              </span>
            ))}
          </nav>

          {/* ATLAS API */}
          <p style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: '13px', color: '#666666', margin: 0 }}>
            Looking for{' '}
            <a href="#" style={{ fontWeight: 700, color: '#14141a', textDecoration: 'none', transition: 'opacity 0.2s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.6' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
            >
              ATLAS API
            </a>?
          </p>
        </div>
      ) : (
        <div style={{
          padding: '20px 2.222vw',
          display: 'flex', alignItems: 'center',
          flexWrap: 'wrap', gap: '16px',
          justifyContent: 'space-between',
          position: 'relative',
        }}>
          {/* Nav links */}
          <nav aria-label="Footer navigation" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0' }}>
            {BOTTOM_LINKS.map((link, i) => (
              <span key={link.label} style={{ display: 'flex', alignItems: 'center' }}>
                {i > 0 && <span style={{ color: '#cccccc', margin: '0 10px', userSelect: 'none', fontSize: '12px' }}>|</span>}
                <a href={link.href}
                  style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: '13px', color: '#666666', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#14141a' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#666666' }}
                >
                  {link.label}
                </a>
              </span>
            ))}
          </nav>

          {/* Social icons — centered */}
          <nav aria-label="Social media" style={{ display: 'flex', alignItems: 'center', gap: '16px', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
            {SOCIAL.map(({ Icon, label, href }) => (
              <a key={label} href={href} aria-label={label}
                style={{ display: 'flex', alignItems: 'center', color: '#888888', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#14141a' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#888888' }}
              >
                <Icon />
              </a>
            ))}
          </nav>

          {/* ATLAS API */}
          <p style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: '13px', color: '#666666', margin: 0, flexShrink: 0 }}>
            Looking for{' '}
            <a href="#"
              style={{ fontWeight: 700, color: '#14141a', textDecoration: 'none', transition: 'opacity 0.2s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.6' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
            >
              ATLAS API
            </a>?
          </p>
        </div>
      )}
    </footer>
  )
}
