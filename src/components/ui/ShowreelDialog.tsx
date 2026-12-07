'use client';

import { Play, X } from 'lucide-react';
import { useRef } from 'react';
import styles from './ShowreelDialog.module.css';

type ShowreelDialogProps = {
  buttonLabel?: string;
  className?: string;
};

export function ShowreelDialog({ buttonLabel = 'Watch QA showreel', className }: ShowreelDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function openDialog() {
    dialogRef.current?.showModal();
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.volume = 1;
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        // Native video controls remain available if autoplay is prevented.
      });
    }
  }

  function handleClose() {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    triggerRef.current?.focus();
  }

  function handleBackdropClick(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      dialogRef.current.close();
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openDialog}
        className={`focus-ring ${styles.trigger} ${className ?? ''}`}
        aria-haspopup="dialog"
      >
        <span className={styles.playMark} aria-hidden="true">
          <Play size={14} fill="currentColor" />
        </span>
        <span>{buttonLabel}</span>
      </button>

      <dialog
        ref={dialogRef}
        className="cinema-dialog"
        aria-labelledby="showreel-dialog-title"
        onClose={handleClose}
        onClick={handleBackdropClick}
      >
        <div className={styles.dialogHeader}>
          <h2 id="showreel-dialog-title" className={styles.dialogTitle}>
            Game QA showreel
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className={`focus-ring ${styles.closeButton}`}
            aria-label="Close showreel"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <video
          ref={videoRef}
          className={styles.video}
          controls
          playsInline
          preload="metadata"
          poster="/videos/portfolio-trailer-poster.webp"
          aria-label="42-second Game QA showreel featuring RuneScape: Dragonwilds, Possessor(s), and Don't Stop, Girlypop!"
        >
          <source src="/videos/portfolio-trailer.webm" type="video/webm" />
          <source src="/videos/portfolio-trailer.mp4" type="video/mp4" />
        </video>
        <p className={styles.dialogCaption}>
          Selected footage from RuneScape: Dragonwilds, Possessor(s), and Don&apos;t Stop, Girlypop! Game footage and trademarks belong to their respective owners. Credited QA via DAQA.
        </p>
      </dialog>
    </>
  );
}
