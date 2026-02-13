'use client';

interface PropertyMapProps {
  lat: number;
  lng: number;
  address: string;
}

export function PropertyMap({ lat, lng, address }: PropertyMapProps) {
  return (
    <div className="w-full h-96 rounded-2xl overflow-hidden bg-neutral-200 relative">
      {/* Placeholder for Google Maps */}
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="text-center">
          <svg className="h-16 w-16 mx-auto text-primary/40 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p className="text-neutral-600 font-medium">{address}</p>
          <p className="text-neutral-500 text-sm mt-1">
            Lat: {lat}, Lng: {lng}
          </p>
        </div>
      </div>

      {/* In production, replace with actual Google Maps iframe */}
      {/* <iframe
        src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d${lat}!2d${lng}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0!2z${address}!5e0!3m2!1ses!2scl`}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      /> */}
    </div>
  );
}
