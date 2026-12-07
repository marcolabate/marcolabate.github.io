import { ArrowDown } from 'lucide-react';
import { ShowreelDialog } from '@/components/ui/ShowreelDialog';
import styles from './home.module.css';

export function HeroStage() {
  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <div className={styles.heroBackdrop} aria-hidden="true">
        <img
          src="/videos/hero-ambient-poster.webp"
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          className={styles.heroMedia}
        />
        <video
          className={styles.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/hero-ambient-poster.webp"
        >
          <source src="/videos/hero-ambient.webm" type="video/webm" />
          <source src="/videos/hero-ambient.mp4" type="video/mp4" />
        </video>
      </div>
      <div className={styles.heroScrim} aria-hidden="true" />

      <div className={`shell ${styles.heroContent}`}>
        <div className={styles.heroMain}>
          <h1 id="hero-heading" className={styles.heroTitle}>
            Inside the build before the player arrives.
          </h1>
          <p className={styles.heroCopy}>
            I am Marco Labate, a Senior Game QA and Embedded DevQA Analyst bridging large-scale game testing and enterprise data validation.
          </p>
          <div className={styles.heroActions}>
            <a href="#journey" className={`cta-primary focus-ring ${styles.heroPrimary}`}>
              <span>Follow the journey</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.heroReelSlot}>
          <ShowreelDialog buttonLabel="Watch QA showreel" />
        </div>
      </div>
    </section>
  );
}
