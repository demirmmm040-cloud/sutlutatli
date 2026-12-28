import { useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import type { VideoReel } from '../data/storeData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface VideoCardProps {
  video: VideoReel;
}

export function VideoCard({ video }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setStarted(true);
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    el.currentTime = 0;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback silently if browser blocks sound autoplay
      });
    }
  };

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[9/16] w-full rounded-2xl overflow-hidden bg-[#1F1213] shadow-sm">
        <video
          ref={videoRef}
          src={`${video.src}#t=0.8`}
          playsInline
          preload="metadata"
          controls={started}
          onPlay={() => setStarted(true)}
          aria-label={video.title}
          className="w-full h-full object-cover"
        />

        {!started && (
          <button
            type="button"
            onClick={handleStart}
            aria-label={`${video.title} videosunu oynat`}
            className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/65 via-black/15 to-transparent transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white text-[#BE1018] shadow-xl transition-transform duration-200 group-hover:scale-105">
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </span>
          </button>
        )}
      </div>

      <div className="pt-5 flex flex-col flex-1">
        <p className="text-xs font-semibold text-[#007C85]">{video.kicker}</p>
        <h3 className="mt-1 font-display text-xl font-bold text-[#1F1213]">
          {video.title}
        </h3>
        <p className="mt-2 text-sm text-[#4D3B3C] leading-relaxed flex-1">
          {video.description}
        </p>
        <div className="mt-4 pt-3.5 border-t border-[#E6DDD8]">
          <a
            href={buildWhatsAppUrl(video.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#128C46] hover:underline whitespace-nowrap"
          >
            <span>WhatsApp&apos;tan Sipariş Ver</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
