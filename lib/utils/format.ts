export function formatPrice(
  price: number,
  currency: 'CLP' | 'UF' = 'CLP'
): string {
  if (currency === 'UF') {
    return `UF ${price.toLocaleString('es-CL', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(1).replace('.', ',')}M`;
  }

  return `$${price.toLocaleString('es-CL')}`;
}

export function formatArea(area: number): string {
  return `${area.toLocaleString('es-CL')} m²`;
}

export function formatAddress(address: {
  street: string;
  number: string;
  commune: string;
  city: string;
}): string {
  return `${address.street} ${address.number}, ${address.commune}, ${address.city}`;
}

export function formatPhone(phone: string): string {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');

  // Format as +56 X XXXX XXXX for Chilean numbers
  if (cleaned.startsWith('56') && cleaned.length === 11) {
    return `+56 ${cleaned.substring(2, 3)} ${cleaned.substring(3, 7)} ${cleaned.substring(7)}`;
  }

  // Format as (XXX) XXX-XXXX for US numbers
  if (cleaned.length === 10) {
    return `(${cleaned.substring(0, 3)}) ${cleaned.substring(3, 6)}-${cleaned.substring(6)}`;
  }

  return phone;
}

export function getPropertyUrl(id: string, title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `/propiedades/${id}/${slug}`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}
