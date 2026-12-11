import { ImageOff } from 'lucide-react';
import { useState, type ImgHTMLAttributes } from 'react';

/** Imagen con respaldo elegante si no hay fuente o falla la carga (p. ej. sin conexión). */
export function SmartImage({ src, alt = '', className = '', ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState<string | undefined>();

  if (!src || failed === src) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-gradient-to-br from-forest-700 via-forest to-obsidian text-champagne/40 ${className}`}>
        <ImageOff className="h-8 w-8" />
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setFailed(src)} {...rest} />;
}
