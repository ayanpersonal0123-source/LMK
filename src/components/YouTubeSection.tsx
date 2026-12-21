import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Play, Youtube } from 'lucide-react';
import { siteConfig, YouTubeVideoItem } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

function VideoCard({ video }: { video: YouTubeVideoItem }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const hasEmbedId = Boolean(video.videoId && video.videoId.trim().length > 0);

  const thumbnailSrc = hasEmbedId
    ? `https://i.ytimg.com/vi/${video.videoId.trim()}/hqdefault.jpg`
    : video.thumbnail;

  if (hasEmbedId && isPlaying) {
    return (
      <div className="flex flex-col">
        <div className="relative aspect-video w-full rounded-md bg-[#263C32] overflow-hidden mb-4">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.videoId.trim()}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#747653] font-semibold mb-1">{video.durationLabel}</p>
        <h3 className="font-serif text-xl text-[#37382F] font-normal mb-1">{video.title}</h3>
        <p className="text-sm text-[#37382F]/78">{video.subtitle}</p>
      </div>
    );
  }

  return (
    <div className="group flex flex-col">
      {hasEmbedId ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="relative aspect-video w-full rounded-md overflow-hidden bg-[#263C32] mb-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263C32]"
          aria-label={`Play video: ${video.title}`}
        >
          <SafeImage
            src={thumbnailSrc}
            alt={video.title}
            loading="lazy"
            containerClassName="w-full h-full"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            fallbackTitle={video.title}
          />
          <div
            className="absolute inset-0 bg-[#263C32]/30 group-hover:bg-[#263C32]/45 transition-colors duration-300"
            aria-hidden="true"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-14 h-14 rounded-full bg-[#FFF9F1]/95 text-[#263C32] flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:bg-[#747653] group-hover:text-[#FFF9F1]">
              <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </span>
        </button>
      ) : (
        <a
          href={siteConfig.social.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative aspect-video w-full rounded-md overflow-hidden bg-[#263C32] mb-4 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263C32]"
          aria-label={`Watch ${video.title} on YouTube`}
        >
          <SafeImage
            src={thumbnailSrc}
            alt={video.title}
            loading="lazy"
            containerClassName="w-full h-full"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            fallbackTitle={video.title}
          />
          <div
            className="absolute inset-0 bg-[#263C32]/30 group-hover:bg-[#263C32]/45 transition-colors duration-300"
            aria-hidden="true"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-14 h-14 rounded-full bg-[#FFF9F1]/95 text-[#263C32] flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:bg-[#747653] group-hover:text-[#FFF9F1]">
              <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </span>
        </a>
      )}

      <p className="text-[11px] uppercase tracking-[0.14em] text-[#747653] font-semibold mb-1">{video.durationLabel}</p>
      <h3 className="font-serif text-xl text-[#37382F] font-normal mb-1">{video.title}</h3>
      <p className="text-sm text-[#37382F]/80">{video.subtitle}</p>
    </div>
  );
}

export function YouTubeSection() {
  return (
    <section className="py-20 md:py-28 bg-[#F5EEE4] border-t border-[#999B82]/25">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-[#747653] font-semibold mb-3 flex items-center gap-3">
              <span className="inline-block w-5 h-[1.5px] bg-[#B68A60]" aria-hidden="true" />
              <span>YouTube · {siteConfig.social.youtubeHandle}</span>
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#37382F] font-normal">
              See Our Work in Action.
            </h2>
          </div>

          <a
            href={siteConfig.social.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#747653] text-[#FFF9F1] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#263C32] transition-colors duration-200 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-[#263C32]"
          >
            <Youtube className="w-4 h-4" aria-hidden="true" />
            <span>Subscribe on YouTube</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {siteConfig.youtubeVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
