'use client'

import { useRef, type ReactNode } from 'react'
import { Search } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface HeroSearchProps {
  searchQuery: string
  onSearchChange: (q: string) => void
  leftSection?: ReactNode
}

export default function HeroSearch({ searchQuery, onSearchChange, leftSection }: HeroSearchProps) {
  const { t } = useLanguage()
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'stretch',
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.16)',
        overflow: 'hidden',
        border: '1px solid #e8e8e8',
      }}
    >
      {leftSection && (
        <>
          {leftSection}
          {/* Vertical divider */}
          <div style={{ width: '1px', backgroundColor: '#e8e8e8', flexShrink: 0 }} />
        </>
      )}

      {/* Search input */}
      <input
        ref={inputRef}
        type="text"
        placeholder={t.hero.placeholder}
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          flex: 1,
          fontFamily: 'var(--font-nunito-sans)',
          fontWeight: 400,
          fontSize: '15px',
          color: '#171717',
          border: 'none',
          outline: 'none',
          padding: '0 20px',
          height: '56px',
          backgroundColor: 'transparent',
          borderRadius: 0,
          minWidth: 0,
        }}
      />

      {/* Search button */}
      <button
        onClick={() => inputRef.current?.focus()}
        style={{
          fontFamily: 'var(--font-nunito-sans)',
          fontWeight: 600,
          fontSize: '15px',
          color: '#ffffff',
          backgroundColor: '#444444',
          border: 'none',
          padding: '0 28px',
          height: '56px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexShrink: 0,
          borderRadius: '0 10px 10px 0',
          transition: 'background-color 0.2s',
          outline: 'none',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#171717')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#444444')}
      >
        <Search size={18} />
        {t.hero.searchBtn}
      </button>
    </div>
  )
}
