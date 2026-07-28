'use client'

import { Search } from 'lucide-react'

type FilterState = {
  status: boolean
  location: boolean
  price: boolean
  beds: boolean
}

interface QuickFiltersProps {
  filters: FilterState
  onToggleFilter: (key: keyof FilterState) => void
  onSearch: () => void
}

const filterConfig: {
  key: keyof FilterState
  placeholder: string
  filled: string
  icon: string
}[] = [
  { key: 'status',   placeholder: 'Status',      filled: 'For Sale',   icon: '/status.svg' },
  { key: 'location', placeholder: 'Location',    filled: 'San Juan',   icon: '/location.svg' },
  { key: 'price',    placeholder: 'Price range', filled: '120K – 15M', icon: '/price-range.svg' },
  { key: 'beds',     placeholder: 'Beds',        filled: '2+ Beds',    icon: '/bed.svg' },
]

export default function QuickFilters({ filters, onToggleFilter, onSearch }: QuickFiltersProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      {/* Title */}
      <h1
        style={{
          fontFamily: 'var(--font-nunito-sans)',
          fontWeight: 800,
          fontSize: '49px',
          color: '#1a1a1a',
          margin: 0,
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        Find your next home in Puerto Rico
      </h1>

      {/* Subtitle — tight gap with title via negative margin */}
      <p
        style={{
          fontFamily: 'var(--font-nunito-sans)',
          fontWeight: 400,
          fontSize: '23px',
          color: '#171717',
          margin: 0,
          marginTop: '-8px',
          textAlign: 'center',
        }}
      >
        More Properties. More Data. More Confidence. More Insight
      </p>

      {/* Filter bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          backgroundColor: '#ffffff',
          border: '1px solid #cccccc',
          borderRadius: '5px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
          overflow: 'hidden',
        }}
      >
        {filterConfig.map((item, index) => {
          const isActive = filters[item.key]
          return (
            <div key={item.key} style={{ display: 'flex', alignItems: 'stretch' }}>
              {index > 0 && (
                <div style={{ width: '1px', backgroundColor: '#e0e0e0', alignSelf: 'stretch', flexShrink: 0 }} />
              )}
              <button
                onClick={() => onToggleFilter(item.key)}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = '#f5f5f5' }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = '#ffffff' }}
                style={{
                  padding: '13px 22px',
                  border: 'none',
                  backgroundColor: '#ffffff',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-nunito-sans)',
                  fontWeight: isActive ? 600 : 400,
                  fontSize: '19px',
                  color: isActive ? '#171717' : '#999999',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.icon}
                  alt=""
                  style={{
                    width: '22px',
                    height: '22px',
                    filter: 'brightness(0)',
                    opacity: 0.87,
                  }}
                />
                {isActive ? item.filled : item.placeholder}
              </button>
            </div>
          )
        })}

        {/* Search button */}
        <div style={{ width: '0.5px', backgroundColor: '#e0e0e0', alignSelf: 'stretch' }} />
        <button
          onClick={onSearch}
          style={{
            padding: '13px 26px',
            border: 'none',
            backgroundColor: '#444444',
            cursor: 'pointer',
            fontFamily: 'var(--font-nunito-sans)',
            fontWeight: 400,
            fontSize: '19px',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'background-color 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#171717')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#444444')}
        >
          <Search size={20} />
          Search
        </button>
      </div>
    </div>
  )
}
