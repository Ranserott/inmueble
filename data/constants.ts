// Company Information
export const COMPANY_INFO = {
  name: 'Inmobiliaria',
  tagline: 'Corredora de Propiedades',
  address: 'Av. Las Condes 12345, Oficina 501, Las Condes, Santiago',
  phone: '+56 2 2345 6789',
  email: 'contacto@inmobiliaria.cl',
  whatsapp: '+56 9 1234 5678',
  website: 'https://inmobiliaria.cl',
  foundingYear: 2008,
} as const;

// Social Media Links
export const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://facebook.com/inmobiliaria', icon: 'facebook' },
  { name: 'Instagram', href: 'https://instagram.com/inmobiliaria', icon: 'instagram' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/inmobiliaria', icon: 'linkedin' },
] as const;

// SEO Default Metadata
export const DEFAULT_SEO = {
  title: 'Inmobiliaria - Corredora de Propiedades',
  description: 'Encuentra tu propiedad ideal con nosotros. Venta y arriendo de propiedades residenciales y comerciales en Chile.',
  keywords: ['inmobiliaria', 'propiedades', 'venta', 'arriendo', 'casas', 'departamentos', 'chile', 'santiago'],
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: 'https://inmobiliaria.cl',
    siteName: 'Inmobiliaria',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Inmobiliaria',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inmobiliaria - Corredora de Propiedades',
    description: 'Encuentra tu propiedad ideal con nosotros.',
  },
} as const;

// API Configuration
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://api.inmobiliaria.cl',
  timeout: 10000,
} as const;

// Map Configuration
export const MAP_CONFIG = {
  defaultCenter: { lat: -33.4378, lng: -70.6505 }, // Santiago
  defaultZoom: 12,
  mapId: process.env.NEXT_PUBLIC_GOOGLE_MAP_ID || '',
} as const;

// Pagination
export const PAGINATION_CONFIG = {
  defaultPageSize: 12,
  pageSizeOptions: [12, 24, 48],
} as const;

// Contact Form Configuration
export const CONTACT_FORM = {
  recipientEmail: 'contacto@inmobiliaria.cl',
  subjectPrefix: '[Contacto Web]',
} as const;
