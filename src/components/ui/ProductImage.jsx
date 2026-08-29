import React, { useState } from 'react';

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100"%3E%3Crect width="80" height="100" fill="%23f1f0ec"/%3E%3Cpath d="M24 77V39l16-12 16 12v38" fill="none" stroke="%239b8251" stroke-width="1.5"/%3E%3Cpath d="M32 27h16" stroke="%239b8251" stroke-width="1.5"/%3E%3C/svg%3E';

export default function ProductImage({ src, alt, className = '' }) {
  const [imageSource, setImageSource] = useState(src || fallbackImage);
  return <img src={imageSource} alt={alt} loading="lazy" onError={() => setImageSource(fallbackImage)} className={`bg-[#f1f0ec] object-cover ${className}`} />;
}
