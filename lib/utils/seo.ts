import { Metadata } from 'next';

export interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
  canonical?: string;
}

const defaultMetadata: Metadata = {
  title: {
    default: 'Inmobiliaria - Corredora de Propiedades',
    template: '%s | Inmobiliaria',
  },
  description: 'Encuentra tu propiedad ideal con nosotros. Venta y arriendo de propiedades residenciales y comerciales en Chile.',
  keywords: ['inmobiliaria', 'propiedades', 'venta', 'arriendo', 'casas', 'departamentos'],
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: 'https://inmobiliaria.cl',
    siteName: 'Inmobiliaria',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inmobiliaria - Corredora de Propiedades',
    description: 'Encuentra tu propiedad ideal con nosotros.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function generateSEO(props?: SEOProps): Metadata {
  if (!props) return defaultMetadata;

  const {
    title,
    description,
    image,
    keywords,
    noIndex,
    canonical,
  } = props;

  const metadata: Metadata = {
    ...defaultMetadata,
  };

  if (title) {
    metadata.title = {
      absolute: title,
    };
    metadata.openGraph = {
      ...metadata.openGraph,
      title,
    };
    metadata.twitter = {
      ...metadata.twitter,
      title,
    };
  }

  if (description) {
    metadata.description = description;
    metadata.openGraph = {
      ...metadata.openGraph,
      description,
    };
    metadata.twitter = {
      ...metadata.twitter,
      description,
    };
  }

  if (image) {
    metadata.openGraph = {
      ...metadata.openGraph,
      images: [image],
    };
    metadata.twitter = {
      ...metadata.twitter,
      card: 'summary_large_image',
      images: [image],
    };
  }

  if (keywords && keywords.length > 0) {
    metadata.keywords = keywords;
  }

  if (noIndex) {
    metadata.robots = {
      index: false,
      follow: false,
    };
  }

  if (canonical) {
    metadata.alternates = {
      canonical,
    };
  }

  return metadata;
}

export function getPropertySEO(
  title: string,
  description: string,
  images: string[],
  price: number,
  operation: 'venta' | 'arriendo'
): Metadata {
  return generateSEO({
    title: `${title} - ${operation === 'venta' ? 'Venta' : 'Arriendo'}`,
    description,
    image: images[0],
    keywords: [
      title,
      operation,
      'propiedad',
      'inmobiliaria',
      'chile',
    ],
  });
}
