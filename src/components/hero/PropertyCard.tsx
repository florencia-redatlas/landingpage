import { Share2, Bookmark } from 'lucide-react'
import { Property } from '@/data/properties'

interface PropertyCardProps {
  property: Property
  style?: React.CSSProperties
  isFiltered?: boolean
  isHighlighted?: boolean
}

function getStatusBadge(property: Property): { label: string; bg: string; color: string } {
  if (property.status === 'sold') {
    return { label: 'Sold', bg: '#999999', color: '#ffffff' }
  }
  if (property.status === 'leased') {
    return { label: 'Leased', bg: '#999999', color: '#ffffff' }
  }
  if (property.type === 'sale') {
    return { label: 'For Sale', bg: '#d31216', color: '#ffffff' }
  }
  return { label: 'For Lease', bg: '#115fcc', color: '#ffffff' }
}

function getForeclosureBadge(property: Property): { label: string; bg: string; color: string } | null {
  if (!property.isForeclosure) return null
  if (property.status === 'sold' || property.status === 'leased') {
    return { label: 'Foreclosure', bg: '#fbfbfb', color: '#999999' }
  }
  if (property.type === 'sale') {
    return { label: 'Foreclosure', bg: '#fffafa', color: '#d31216' }
  }
  return { label: 'Foreclosure', bg: '#f9fbfe', color: '#115fcc' }
}

export default function PropertyCard({
  property,
  style,
  isFiltered = false,
  isHighlighted = false,
}: PropertyCardProps) {
  const statusBadge = getStatusBadge(property)
  const foreclosureBadge = getForeclosureBadge(property)

  return (
    <div
      style={{
        position: 'absolute',
        width: '160px',
        borderRadius: '5px',
        boxShadow: '0 0 20px rgba(23, 23, 23, 0.25)',
        overflow: 'hidden',
        transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: isFiltered ? 0 : 1,
        transform: isFiltered
          ? `${style?.transform ?? ''} translateX(${property.id % 2 === 0 ? '300px' : '-300px'}) rotate(${property.id % 2 === 0 ? '45deg' : '-45deg'}) scale(0.6)`
          : style?.transform ?? '',
        ...style,
        ...(isFiltered ? { transform: undefined } : {}),
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', width: '160px', height: '220px' }}>
        <img
          src={property.imageUrl}
          alt={`Property in ${property.location}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />

        {/* Top badges */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            right: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span
              style={{
                fontFamily: 'var(--font-nunito-sans)',
                fontWeight: 400,
                fontSize: '12px',
                padding: '4px 8px',
                borderRadius: '20px',
                backgroundColor: statusBadge.bg,
                color: statusBadge.color,
                whiteSpace: 'nowrap',
              }}
            >
              {statusBadge.label}
            </span>
            {foreclosureBadge && (
              <span
                style={{
                  fontFamily: 'var(--font-nunito-sans)',
                  fontWeight: 400,
                  fontSize: '12px',
                  padding: '4px 8px',
                  borderRadius: '20px',
                  backgroundColor: foreclosureBadge.bg,
                  color: foreclosureBadge.color,
                  whiteSpace: 'nowrap',
                }}
              >
                {foreclosureBadge.label}
              </span>
            )}
          </div>

          {/* Days on market */}
          <span
            style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 400,
              fontSize: '12px',
              padding: '4px 8px',
              borderRadius: '20px',
              backgroundColor: 'rgba(15, 15, 15, 0.55)',
              color: '#ffffff',
              whiteSpace: 'nowrap',
            }}
          >
            {property.daysOnMarket}d
          </span>
        </div>

        {/* Footer gradient */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(23,23,23,0.80) 0%, transparent 100%)',
            padding: '12px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 800,
              fontSize: '20px',
              color: '#ffffff',
              lineHeight: 1,
            }}
          >
            {property.price}
          </span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Share2 size={18} color="#ffffff" />
            <Bookmark size={18} color="#ffffff" />
          </div>
        </div>
      </div>
    </div>
  )
}
