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
        <div className="relative aspect-video w-full bg-[#292929] overflow-hidden mb-4">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.videoId.trim()}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
        <p className="text-xs text-[#A58A6A] font-medium mb-1">{video.durationLabel}</p>
        <h3 className="font-serif text-xl text-[#292929] font-normal mb-1">{video.title}</h3>
        <p className="text-sm text-[#292929]/70">{video.subtitle}</p>
      </div>
    );
  }

  return (
    <div className="group flex flex-col">
      {hasEmbedId ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="relative aspect-video w-full overflow-hidden bg-[#292929] mb-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#594638]"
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
            className="absolute inset-0 bg-[#292929]/30 group-hover:bg-[#292929]/45 transition-colors duration-300"
            aria-hidden="true"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-14 h-14 bg-[#F7F5F0]/95 text-[#292929] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <Play className="w-5 h-5 fill-[#292929] ml-0.5" aria-hidden="true" />
            </span>
          </span>
        </button>
      ) : (
        <a
          href={siteConfig.social.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative aspect-video w-full overflow-hidden bg-[#292929] mb-4 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#594638]"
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
            className="absolute inset-0 bg-[#292929]/30 group-hover:bg-[#292929]/45 transition-colors duration-300"
            aria-hidden="true"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-14 h-14 bg-[#F7F5F0]/95 text-[#292929] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <Play className="w-5 h-5 fill-[#292929] ml-0.5" aria-hidden="true" />
            </span>
          </span>
        </a>
      )}

      <p className="text-xs text-[#A58A6A] font-medium mb-1">{video.durationLabel}</p>
      <h3 className="font-serif text-xl text-[#292929] font-normal mb-1">{video.title}</h3>
      <p className="text-sm text-[#292929]/75">{video.subtitle}</p>
    </div>
  );
}

export function YouTubeSection() {
  return (
    <section className="py-20 md:py-28 bg-[#D8C8B3]/25 border-t border-[#292929]/8">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#A58A6A] font-semibold mb-3">
              YouTube · {siteConfig.social.youtubeHandle}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#292929] font-normal">
              See Our Work in Action.
            </h2>
          </div>

          <a
            href={siteConfig.social.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#292929] text-[#FFFFFF] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#594638] transition-colors duration-200 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-[#594638]"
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
