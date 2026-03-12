import type { VideoSectionConfig } from "@/types/sections";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { HeadingBlock } from "@/components/ui/HeadingBlock";

interface Props {
  config: VideoSectionConfig;
}

function getEmbedUrl(url: string): string | null {
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;

  return null;
}

export function VideoSection({ config }: Props) {
  const embedUrl = getEmbedUrl(config.videoUrl);

  return (
    <SectionContainer id={config.id} style={config.style} visibility={config.visibility}>
      <HeadingBlock
        title={config.title}
        subtitle={config.subtitle}
        alignment={config.style?.alignment ?? "center"}
        textStyle={config.style?.typography}
      />
      <div className="max-w-4xl mx-auto">
        {embedUrl ? (
          <div className="relative w-full aspect-video rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-lg)]">
            <iframe
              src={`${embedUrl}${config.autoplay ? "?autoplay=1" : ""}`}
              title={config.title ?? "Video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="relative w-full aspect-video rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-lg)]">
            <video
              src={config.videoUrl}
              poster={config.poster}
              controls={config.controls !== false}
              autoPlay={config.autoplay}
              muted={config.autoplay}
              playsInline
              className="w-full h-full object-cover"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>
    </SectionContainer>
  );
}
