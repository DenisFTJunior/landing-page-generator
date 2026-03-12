import Image from "next/image";
import type { MediaItem } from "@/types/sections";

interface SmartImageProps {
  media: MediaItem;
  className?: string;
  sizes?: string;
}

export function SmartImage({ media, className, sizes }: SmartImageProps) {
  const defaultSizes = sizes ?? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

  if (media.width && media.height) {
    return (
      <Image
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        className={className}
        sizes={defaultSizes}
        loading={media.priority ? "eager" : "lazy"}
        priority={media.priority}
      />
    );
  }

  return (
    <div className={`relative w-full aspect-video ${className ?? ""}`}>
      <Image
        src={media.src}
        alt={media.alt}
        fill
        className="object-cover"
        sizes={defaultSizes}
        loading={media.priority ? "eager" : "lazy"}
        priority={media.priority}
      />
    </div>
  );
}
