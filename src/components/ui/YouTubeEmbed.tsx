'use client';

import { Play } from 'lucide-react';
import { useState } from 'react';
import styles from './YouTubeEmbed.module.css';

type YouTubeEmbedProps = {
  youtubeId: string;
  title: string;
  thumbnailSrc: string;
  thumbnailFallbackSrc?: string;
  caption?: string;
};

export function YouTubeEmbed({
  youtubeId,
  title,
  thumbnailSrc,
  thumbnailFallbackSrc,
  caption,
}: YouTubeEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const [thumb, setThumb] = useState(thumbnailSrc);

  return (
    <div className={styles.wrap}>
      <div className={styles.frame}>
        {loaded ? (
          <iframe
            className={styles.iframe}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className={styles.poster}>
            <img
              src={thumb}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => {
                if (thumbnailFallbackSrc && thumb !== thumbnailFallbackSrc) {
                  setThumb(thumbnailFallbackSrc);
                }
              }}
            />
            <div className={styles.scrim}>
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="cta-primary focus-ring"
                aria-label={`Load ${title}`}
              >
                <Play size={15} fill="currentColor" aria-hidden="true" />
                Load official trailer
              </button>
            </div>
          </div>
        )}
      </div>
      {caption && <p className={styles.caption}>{caption}</p>}
      <p className={styles.notice}>
        Hosted on YouTube. Loading the player may allow YouTube/Google to process technical data under their policies.
      </p>
    </div>
  );
}
