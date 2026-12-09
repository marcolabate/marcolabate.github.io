'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { UpdateSlide } from '@/data/portfolioV3';
import styles from './UpdateShowcaseCarousel.module.css';

type UpdateShowcaseCarouselProps = {
  slides: ReadonlyArray<UpdateSlide>;
  carouselLabel?: string;
  tablistLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
};

export function UpdateShowcaseCarousel({
  slides,
  carouselLabel = 'Project visual showcase',
  tablistLabel = 'Select a highlight',
  prevLabel = 'Previous slide',
  nextLabel = 'Next slide',
}: UpdateShowcaseCarouselProps) {
  const [active, setActive] = useState(0);
  const current = slides[active];
  const thumbStripStyle = {
    '--thumb-cols': slides.length,
    '--thumb-cols-tablet': slides.length <= 4 ? 2 : 3,
  } as CSSProperties;

  function goTo(index: number) {
    setActive((index + slides.length) % slides.length);
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let next: number;
    switch (event.key) {
      case 'ArrowLeft':
        next = (active + slides.length - 1) % slides.length;
        break;
      case 'ArrowRight':
        next = (active + 1) % slides.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = slides.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(next);
    const tabs = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs[next]?.focus();
  }

  return (
    <div className={styles.carousel} aria-roledescription="carousel" aria-label={carouselLabel}>
      <div className={styles.stage}>
        <div className={styles.frame}>
          <img
            key={current.id}
            src={current.imageSrc}
            alt={current.imageAlt}
            width={1440}
            height={810}
            className={styles.artwork}
          />
          <div className={styles.navOverlay}>
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              className={`focus-ring ${styles.arrowButton}`}
              aria-label={prevLabel}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              className={`focus-ring ${styles.arrowButton}`}
              aria-label={nextLabel}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          id={`update-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`update-tab-${current.id}`}
          className={styles.captionBar}
        >
          <div>
            <p className={styles.slideMeta}>
              <span className="tabular">{current.date}</span>
              <span className={styles.sep} aria-hidden="true">·</span>
              <span>{current.phase}</span>
              <span className={styles.sep} aria-hidden="true">·</span>
              <span className="tabular">
                {active + 1} / {slides.length}
              </span>
            </p>
            <h3 className={styles.slideTitle}>{current.title}</h3>
            <p className={styles.slideSummary}>{current.summary}</p>
          </div>

          <ul className={`editorial-list ${styles.highlights}`}>
            {current.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={styles.thumbStrip}
        style={thumbStripStyle}
        role="tablist"
        aria-label={tablistLabel}
        onKeyDown={handleTabKeyDown}
      >
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            id={`update-tab-${slide.id}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`update-panel-${slide.id}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            className={`focus-ring ${styles.thumbTab}`}
          >
            <span className={styles.thumbMedia}>
              <img src={slide.imageSrc} alt="" width={320} height={180} loading="lazy" />
            </span>
            <span className={styles.thumbText}>
              <span className={styles.thumbDate}>{slide.date}</span>
              <span className={styles.thumbName}>{slide.shortTitle}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
