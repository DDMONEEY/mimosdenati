import type { CSSProperties } from "react";
import type { Photo } from "@/config/images";
import { cn } from "@/lib/utils";

interface MagnetProps {
  photo: Photo;
  className?: string;
  style?: CSSProperties;
  /** Carrega imediatamente (use apenas na primeira dobra). */
  priority?: boolean;
  /** Oculta a imagem de leitores de tela quando for apenas ilustrativa. */
  decorative?: boolean;
}

/** Representação de um fotoímã 5×5 cm: foto quadrada com acabamento brilhante. */
export function Magnet({ photo, className, style, priority, decorative }: MagnetProps) {
  return (
    <div
      className={cn(
        "relative aspect-square overflow-hidden rounded-[8%] bg-sand shadow-magnet",
        className,
      )}
      style={style}
    >
      <img
        src={photo.square}
        alt={decorative ? "" : photo.alt}
        width={480}
        height={480}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className="size-full object-cover"
      />
      {/* Brilho sutil do acabamento */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-linear-to-br from-white/25 via-transparent to-transparent ring-1 ring-white/30 ring-inset"
      />
    </div>
  );
}
