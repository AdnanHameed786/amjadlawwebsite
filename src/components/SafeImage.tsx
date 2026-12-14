"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";

/** Shows the photo, or a tasteful placeholder until the file is uploaded to /public/images. */
export default function SafeImage({
  src,
  alt,
  className = "",
  label,
}: {
  src: string;
  alt: string;
  className?: string;
  label?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`grain flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-forest to-forest-2 p-6 text-center text-gold-2 ${className}`}
      >
        <ImageOff className="h-7 w-7 opacity-70" aria-hidden />
        <span className="font-display text-base leading-snug text-cream/90">{label ?? alt}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
  );
}
