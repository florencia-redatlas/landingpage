export type Lang = 'en' | 'es'

export type BillingPeriod = 'monthly' | 'annual'

export const translations = {
  en: {
    nav: {
      platform:     'Platform',
      reports:      'Reports',
      aiConnectors: 'AI Connectors',
      api:          'API',
      plans:        'Plans',
      pricing:      'Pricing',
      signUp:       'Sign Up / Log In',
    },
    hero: {
      headline:    "Puerto Rico's most advanced\nReal Estate Platform",
      subheadline: '5.1M properties. Real-time data. Trusted by brokers across the island.',
      forSale:     'For Sale',
      forLease:    'For Lease',
      placeholder: 'Search by address, neighborhood, city, or MLS number...',
      searchBtn:   'Search',
      stats:       ['50K+ listings', '5.1M properties indexed', 'Updated daily'],
    },
    listings: {
      title: 'New listings, every day.',
      subheading: 'The freshest inventory on the island, updated daily.',
    },
    features: {
      heading:    'Access All Available\nProperty Data',
      subheading: 'Other sites hide critical information. RED Atlas gives you the full picture.',
      comingSoon: 'Coming Soon',
      cards: [
        { title: 'Residential Properties',  description: 'Buy with confidence. 50K+ properties with photos, price history, market data and broker contact info.',              cta: 'View Residential' },
        { title: 'Commercial Properties',   description: 'Grow with confidence. Search by property type, characteristics, and zoning.',                                        cta: 'View Commercial' },
        { title: 'Transaction Records',     description: 'Negotiate with confidence. Owner info, transaction dates, sale amounts, and broker data — all accessible.',         cta: 'View Records' },
        { title: 'Property Documents',      description: 'Invest with confidence. Instant access to deeds, mortgages, liens, and construction permits.',                      cta: 'View Documents' },
        { title: 'Owner Information',         description: 'Know who you\'re dealing with. Verified ownership records, contact details, and transaction history for any property.',  cta: 'View Owner Data' },
      ],
      comingCards: [
        { title: 'Property Portfolio',     description: 'Optimize. Monitor market value, equity, and cash flow for all your properties in one dashboard.' },
        { title: 'Permit Records',          description: 'Stay ahead of development. Search construction permits, approvals, and zoning clearances for any property on the island.', cta: 'View Permit Records' },
      ],
    },
    audiences: {
      heading:    'Who is RED Atlas for?',
      subheading: "Whether you're searching for your next home or closing your next deal, RED Atlas has the data you need.",
      cards: [
        { label: 'Buyers & Renters',       title: 'Find Your Next Home',       description: 'Browse 50K+ active listings, compare prices, and see full property history before you decide.',                                                  cta: 'Get Started Free' },
        { label: 'Real Estate Brokers',    title: 'Close More Deals',          description: 'Access ownership records, transaction history, documents, and valuations — all in one platform.',                                                cta: 'Join Professional' },
        { label: 'Investors',              title: 'Invest With Confidence',    description: 'Identify opportunities before the competition with full transaction records, zoning data, and portfolio tracking.',                             cta: 'Explore Investor Tools' },
        { label: 'Developers',             title: 'Build on Our Data',         description: 'Access our REST API for property lookup, valuations, ownership records, and parcel data — 5.1M properties across Latin America.',               cta: 'View API Docs' },
      ],
    },
    aiConnectors: {
      badge:      'AI Connectors',
      heading:    'Query RED Atlas from\nyour favorite AI assistant',
      subheading: 'Connect RED Atlas to Claude, ChatGPT, Gemini, or Grok and ask any question about Puerto Rico real estate in plain English — no dashboards, no API code required.',
      connectors: [
        { name: 'Claude',  description: 'Ask Claude about any parcel, owner, or valuation in plain English.' },
        { name: 'ChatGPT', description: 'Query property records and market trends directly inside ChatGPT.' },
        { name: 'Gemini',  description: 'Pull ownership, permit, and transaction data into any Gemini chat.' },
        { name: 'Grok',    description: 'Get real-time property answers without leaving your Grok conversation.' },
      ],
    },
    api: {
      badge:      'For Developers',
      heading:    'Property Data API',
      subheading: "5.1M properties across 2+ markets. Real-time valuations, ownership data, parcels, and permits — built for developers who can't afford gaps.",
      endpoints: [
        { title: 'Property Lookup',      description: 'Full profiles with legal descriptions, characteristics, and valuation history.' },
        { title: 'Automated Valuation',  description: 'ML-based AVM with confidence scores. 4+ years of transaction history.' },
        { title: 'Ownership & Contacts', description: 'LexisNexis-enriched ownership records and contact data.' },
        { title: 'Parcel & Permits',     description: 'GeoJSON parcel boundaries, zoning, and construction permits.' },
      ],
      stats: [
        { value: '5.1M+', label: 'properties indexed' },
        { value: '22',    label: 'markets live or launching' },
        { value: '99.9%', label: 'uptime SLA' },
        { value: '4+',    label: 'years of history' },
      ],
      cta: 'View API Docs',
    },
    plans: {
      heading:    'Choose your plan',
      subheading: 'Know your property with one of our advanced subscriptions',
      billingToggle: { monthly: 'Monthly', annual: 'Annual', discount: '-15%' },
      tiers: [
        {
          name:       'Atlas Pro',
          pricing: {
            monthly: { price: '$29',  priceUnit: '/seat /mo' },
            annual:  { price: '$290', priceUnit: '/seat /yr' },
          },
          credits:    '500 credits /month',
          features: [
            { text: 'Search 5.1M+ properties, with live listings and price tracking',        included: true },
            { text: 'Atlas Market Value Estimates and valuation reports',                    included: true },
            { text: 'Full transaction history and tax valuations',                           included: true },
            { text: 'Advanced filters and maps',                                             included: true },
            { text: 'Property documents, permits, and owner contact information',            included: true },
            { text: 'API, terminal, and AI connectors',                                      included: true },
            { text: '200 /year summit event credit',                                         included: false },
          ],
          highlight:         'Personal Use License',
          highlightStarred:  false,
          cta:    'Sign up',
          terms:  'Subject to personal **terms** and **conditions**',
        },
        {
          name:       'Atlas Max',
          pricing: {
            monthly: { price: '$299',   priceUnit: '/seat /mo' },
            annual:  { price: '$2,990', priceUnit: '/seat /yr' },
          },
          credits:    '10,000 credits /month',
          features: [
            { text: 'Search 5.1M+ properties, with live listings and price tracking',        included: true },
            { text: 'Atlas Market Value Estimates and valuation reports',                    included: true },
            { text: 'Full transaction history and tax valuations',                           included: true },
            { text: 'Advanced filters and maps',                                             included: true },
            { text: 'Property documents, permits, and owner contact information',            included: true },
            { text: 'API, terminal, and AI connectors',                                      included: true },
            { text: '200 /year summit event credit',                                         included: { monthly: false, annual: true } },
          ],
          highlight:         'Unlimited publication license for generated reports',
          highlightStarred:  true,
          cta:    'Sign up',
          terms:  'Subject to personal **terms** and **conditions**',
        },
      ],
    },
    footer: {
      tagline:   "Puerto Rico's most advanced real estate platform. 5.1M properties indexed.",
      categories: {
        Product:   ['Features', 'Pricing', 'For Brokers', 'Search'],
        Company:   ['About', 'Careers', 'Contact', 'Investors'],
        Resources: ['API Docs', 'Help Center', 'Blog'],
      },
      copyright: '© 2025 RED Atlas. All rights reserved.',
      privacy:   'Privacy Policy',
      terms:     'Terms of Service',
    },
  },

  es: {
    nav: {
      platform:     'Plataforma',
      reports:      'Reportes',
      aiConnectors: 'Conectores IA',
      api:          'API',
      plans:        'Planes',
      pricing:      'Precios',
      signUp:       'Registrarse / Ingresar',
    },
    hero: {
      headline:    'La plataforma inmobiliaria\nmás avanzada de Puerto Rico',
      subheadline: '5.1M propiedades. Datos en tiempo real. La confianza de los corredores de la isla.',
      forSale:     'En Venta',
      forLease:    'En Alquiler',
      placeholder: 'Buscar por dirección, vecindario, ciudad o número MLS...',
      searchBtn:   'Buscar',
      stats:       ['50K+ propiedades activas', '5.1M propiedades indexadas', 'Actualizado diariamente'],
    },
    listings: {
      title: 'Nuevas propiedades, todos los días.',
      subheading: 'El inventario más actualizado de la isla, renovado a diario.',
    },
    features: {
      heading:    'Accede a todos los\ndatos disponibles',
      subheading: 'Otros portales ocultan información clave. RED Atlas te da el panorama completo.',
      comingSoon: 'Próximamente',
      cards: [
        { title: 'Propiedades Residenciales',   description: 'Compra con confianza. Más de 50K propiedades con fotos, historial de precios y datos de mercado.',                         cta: 'Ver residenciales' },
        { title: 'Propiedades Comerciales',     description: 'Crece con confianza. Busca por tipo de propiedad, características y zonificación.',                                          cta: 'Ver comerciales' },
        { title: 'Registros de Transacciones',  description: 'Negocia con confianza. Datos del propietario, fechas, montos de venta y corredores involucrados.',                         cta: 'Ver registros' },
        { title: 'Documentos de Propiedad',     description: 'Invierte con confianza. Acceso inmediato a escrituras, hipotecas, gravámenes y permisos de construcción.',                 cta: 'Ver documentos' },
        { title: 'Información del Propietario',  description: 'Conoce con quién tratas. Registros de propiedad verificados, datos de contacto e historial de transacciones de cualquier inmueble.', cta: 'Ver propietario' },
      ],
      comingCards: [
        { title: 'Portafolio de Propiedades',   description: 'Optimiza. Monitorea valor de mercado, capital y flujo de caja de todas tus propiedades en un solo lugar.' },
        { title: 'Permisos de Construcción',    description: 'Adelántate al desarrollo. Busca permisos de construcción, aprobaciones y habilitaciones de zonificación para cualquier propiedad.', cta: 'Ver permisos de construcción' },
      ],
    },
    audiences: {
      heading:    '¿Para quién es RED Atlas?',
      subheading: 'Ya sea que busques tu próximo hogar o estés cerrando tu próximo negocio, RED Atlas tiene los datos que necesitas.',
      cards: [
        { label: 'Compradores e Inquilinos',          title: 'Encuentra tu próximo hogar',  description: 'Explora más de 50K propiedades activas, compara precios y consulta el historial completo antes de decidir.',                                    cta: 'Comenzar gratis' },
        { label: 'Corredores de Bienes Raíces',       title: 'Cierra más negocios',         description: 'Accede a registros de propiedad, historial de transacciones, documentos y valuaciones — todo en una plataforma.',                               cta: 'Unirse al plan profesional' },
        { label: 'Inversores',                        title: 'Invierte con confianza',      description: 'Identifica oportunidades antes que la competencia con registros de transacciones, datos de zonificación y seguimiento de portafolios.',          cta: 'Explorar herramientas' },
        { label: 'Desarrolladores',                   title: 'Construye con nuestros datos', description: 'Accede a nuestra API REST para búsqueda de propiedades, valuaciones, registros y datos de parcelas — 5.1M propiedades en América Latina.',     cta: 'Ver documentación' },
      ],
    },
    aiConnectors: {
      badge:      'Conectores IA',
      heading:    'Consulta RED Atlas desde\ntu asistente de IA favorito',
      subheading: 'Conecta RED Atlas con Claude, ChatGPT, Gemini o Grok y haz cualquier pregunta sobre bienes raíces en Puerto Rico en lenguaje natural — sin paneles ni código de API.',
      connectors: [
        { name: 'Claude',  description: 'Pregúntale a Claude sobre cualquier parcela, propietario o valuación en lenguaje natural.' },
        { name: 'ChatGPT', description: 'Consulta registros de propiedad y tendencias de mercado directamente en ChatGPT.' },
        { name: 'Gemini',  description: 'Trae datos de propiedad, permisos y transacciones a cualquier chat de Gemini.' },
        { name: 'Grok',    description: 'Obtén respuestas sobre propiedades en tiempo real sin salir de tu conversación en Grok.' },
      ],
    },
    api: {
      badge:      'Para desarrolladores',
      heading:    'API de datos inmobiliarios',
      subheading: '5.1M propiedades en 2+ mercados. Valuaciones en tiempo real, datos de propiedad, parcelas y permisos — para desarrolladores que necesitan cobertura completa.',
      endpoints: [
        { title: 'Búsqueda de Propiedades',   description: 'Perfiles completos con descripciones legales, características e historial de valuaciones.' },
        { title: 'Valuación Automática',      description: 'AVM basado en ML con puntajes de confianza. Más de 4 años de historial.' },
        { title: 'Propiedad y Contactos',     description: 'Registros de propiedad enriquecidos y datos de contacto.' },
        { title: 'Parcelas y Permisos',       description: 'Límites GeoJSON, zonificación y permisos de construcción.' },
      ],
      stats: [
        { value: '5.1M+', label: 'propiedades indexadas' },
        { value: '22',    label: 'mercados activos o próximos' },
        { value: '99.9%', label: 'SLA de disponibilidad' },
        { value: '4+',    label: 'años de historial' },
      ],
      cta: 'Ver documentación',
    },
    plans: {
      heading:    'Elige tu plan',
      subheading: 'Conoce tu propiedad con una de nuestras suscripciones avanzadas',
      billingToggle: { monthly: 'Mensual', annual: 'Anual', discount: '-15%' },
      tiers: [
        {
          name:       'Atlas Pro',
          pricing: {
            monthly: { price: '$29',  priceUnit: '/asiento /mes' },
            annual:  { price: '$290', priceUnit: '/asiento /año' },
          },
          credits:    '500 créditos /mes',
          features: [
            { text: 'Busca entre más de 5.1M propiedades, con listados en vivo y seguimiento de precios', included: true },
            { text: 'Estimaciones de valor de mercado Atlas e informes de valuación',                      included: true },
            { text: 'Historial completo de transacciones y valuaciones fiscales',                          included: true },
            { text: 'Filtros avanzados y mapas',                                                           included: true },
            { text: 'Documentos de propiedad, permisos e información de contacto del propietario',        included: true },
            { text: 'API, terminal y conectores de IA',                                                    included: true },
            { text: '200 créditos /año para el evento cumbre',                                             included: false },
          ],
          highlight:         'Licencia de uso personal',
          highlightStarred:  false,
          cta:    'Registrarse',
          terms:  'Sujeto a **términos** y **condiciones** personales',
        },
        {
          name:       'Atlas Max',
          pricing: {
            monthly: { price: '$299',   priceUnit: '/asiento /mes' },
            annual:  { price: '$2,990', priceUnit: '/asiento /año' },
          },
          credits:    '10,000 créditos /mes',
          features: [
            { text: 'Busca entre más de 5.1M propiedades, con listados en vivo y seguimiento de precios', included: true },
            { text: 'Estimaciones de valor de mercado Atlas e informes de valuación',                      included: true },
            { text: 'Historial completo de transacciones y valuaciones fiscales',                          included: true },
            { text: 'Filtros avanzados y mapas',                                                           included: true },
            { text: 'Documentos de propiedad, permisos e información de contacto del propietario',        included: true },
            { text: 'API, terminal y conectores de IA',                                                    included: true },
            { text: '200 créditos /año para el evento cumbre',                                             included: { monthly: false, annual: true } },
          ],
          highlight:         'Licencia de publicación ilimitada para informes generados',
          highlightStarred:  true,
          cta:    'Registrarse',
          terms:  'Sujeto a **términos** y **condiciones** personales',
        },
      ],
    },
    footer: {
      tagline:   'La plataforma inmobiliaria más avanzada de Puerto Rico. 5.1M propiedades indexadas.',
      categories: {
        Producto:  ['Funcionalidades', 'Precios', 'Para Corredores', 'Búsqueda'],
        Empresa:   ['Nosotros', 'Empleos', 'Contacto', 'Inversores'],
        Recursos:  ['Documentación API', 'Centro de Ayuda', 'Blog'],
      },
      copyright: '© 2025 RED Atlas. Todos los derechos reservados.',
      privacy:   'Política de Privacidad',
      terms:     'Términos de Servicio',
    },
  },
}

export type Translations = {
  nav: { platform: string; reports: string; aiConnectors: string; api: string; plans: string; pricing: string; signUp: string }
  hero: { headline: string; subheadline: string; forSale: string; forLease: string; placeholder: string; searchBtn: string; stats: string[] }
  listings: { title: string; subheading: string }
  features: {
    heading: string
    subheading: string
    comingSoon: string
    cards: { title: string; description: string; cta: string; badge?: string }[]
    comingCards: { title: string; description: string; cta?: string }[]
  }
  audiences: {
    heading: string
    subheading: string
    cards: { label: string; title: string; description: string; cta: string }[]
  }
  aiConnectors: {
    badge: string
    heading: string
    subheading: string
    connectors: { name: string; description: string }[]
  }
  api: {
    badge: string
    heading: string
    subheading: string
    endpoints: { title: string; description: string }[]
    stats: { value: string; label: string }[]
    cta: string
  }
  plans: {
    heading: string
    subheading: string
    billingToggle: { monthly: string; annual: string; discount: string }
    tiers: {
      name: string
      // Prices vary by billing period; everything else in the tier is shared.
      pricing: Record<BillingPeriod, { price: string; priceUnit: string }>
      credits: string
      // `included` is a plain boolean when the feature is offered (or not) on both
      // billing periods, or a per-period map when it differs — e.g. the summit event
      // credit, which Atlas Max only includes on the annual plan.
      features: { text: string; included: boolean | Record<BillingPeriod, boolean> }[]
      highlight: string
      highlightStarred: boolean
      cta: string
    }[]
    // Shown once, centred below the cards — it applies to the whole section
    // rather than to an individual tier.
    terms: string
  }
  footer: {
    tagline: string
    categories: Record<string, string[]>
    copyright: string
    privacy: string
    terms: string
  }
}

// Country-specific hero overrides — merged over base translations in LanguageContext
export const countryHero: Record<'PR' | 'CO', Record<Lang, Translations['hero']>> = {
  PR: {
    en: {
      headline:    "Puerto Rico's most advanced\nReal Estate Platform",
      subheadline: '5.1M properties. Real-time data. Trusted by brokers across the island.',
      forSale:     'For Sale',
      forLease:    'For Lease',
      placeholder: 'Search by address, neighborhood, city, or MLS number...',
      searchBtn:   'Search',
      stats:       ['50K+ listings', '5.1M properties indexed', 'Updated daily'],
    },
    es: {
      headline:    'La plataforma inmobiliaria\nmás avanzada de Puerto Rico',
      subheadline: '5.1M propiedades. Datos en tiempo real. La confianza de los corredores de la isla.',
      forSale:     'En Venta',
      forLease:    'En Alquiler',
      placeholder: 'Buscar por dirección, vecindario, ciudad o número MLS...',
      searchBtn:   'Buscar',
      stats:       ['50K+ propiedades activas', '5.1M propiedades indexadas', 'Actualizado diariamente'],
    },
  },
  CO: {
    en: {
      headline:    "Colombia's most advanced\nReal Estate Platform",
      subheadline: '3.2M properties. Real-time data. Trusted by brokers nationwide.',
      forSale:     'For Sale',
      forLease:    'For Lease',
      placeholder: 'Search by address, neighborhood, city, or MLS number...',
      searchBtn:   'Search',
      stats:       ['80K+ listings', '3.2M properties indexed', 'Updated daily'],
    },
    es: {
      headline:    'La plataforma inmobiliaria\nmás avanzada de Colombia',
      subheadline: '3.2M propiedades. Datos en tiempo real. La confianza de los corredores del país.',
      forSale:     'En Venta',
      forLease:    'En Alquiler',
      placeholder: 'Buscar por dirección, barrio, ciudad o número MLS...',
      searchBtn:   'Buscar',
      stats:       ['80K+ propiedades activas', '3.2M propiedades indexadas', 'Actualizado diariamente'],
    },
  },
}
