import { useState } from 'react';
import { Factory } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  contain?: boolean;
}

export function SmartImage({ src, alt, className = '', contain = false }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-zinc-50 text-zinc-400 border border-zinc-200 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Factory className="w-7 h-7 mb-1.5 opacity-40" />
        <span className="text-[11px] font-medium px-3 text-center line-clamp-2 text-zinc-500">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${contain ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
}
