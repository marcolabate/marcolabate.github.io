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
    videoRef.current?.play().catch(() => {
      // Native video controls remain available if autoplay is prevented.
    });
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
          preload="none"
          poster="/videos/qa-reel-cover.webp"
          aria-label="Gameplay montage of RuneScape: Dragonwilds, Possessor(s), and Don't Stop, Girlypop!"
        >
          <source src="/videos/portfolio-trailer.webm" type="video/webm" />
          <source src="/videos/portfolio-trailer.mp4" type="video/mp4" />
        </video>
        <p className={styles.dialogCaption}>
          Selected footage from RuneScape: Dragonwilds, Possessor(s), and Don&apos;t Stop, Girlypop! (QA delivered via DAQA).
        </p>
      </dialog>
    </>
  );
}
