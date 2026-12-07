import { publicCvPath, publicCvDownloadName } from '@/lib/site';
import styles from './Layout.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="shell">
        <div className={styles.footerTop}>
          <div>
            <p className={styles.footerBrand}>Marco Labate</p>
            <p className={styles.footerSummary}>
              Senior Game QA and Embedded DevQA Analyst based in Italy, working remotely with international game studios and software engineering teams.
            </p>
          </div>

          <div>
            <p className={styles.footerHeading}>Portfolio</p>
            <ul className={styles.footerLinks}>
              <li><a className="focus-ring" href="/selected-work/">Selected work</a></li>
              <li><a className="focus-ring" href="/qa-evidence/">QA evidence</a></li>
              <li><a className="focus-ring" href="/beyond-game-qa/">Enterprise software QA</a></li>
              <li><a className="focus-ring" href="/case-studies/">Methodology archive</a></li>
            </ul>
          </div>

          <div>
            <p className={styles.footerHeading}>Background</p>
            <ul className={styles.footerLinks}>
              <li><a className="focus-ring" href="/about/">About</a></li>
              <li><a className="focus-ring" href="/certifications/">Certifications</a></li>
              <li><a className="focus-ring" href="/skills/">Skills</a></li>
              <li><a className="focus-ring" href={publicCvPath} download={publicCvDownloadName}>Download public CV (PDF)</a></li>
              <li><a className="focus-ring" href="https://www.linkedin.com/in/marco-labate/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className="tabular">© {new Date().getFullYear()} Marco Labate</p>
          <a className="focus-ring" href="/privacy/">Privacy and cookie notice</a>
        </div>
        <p className={styles.footerDisclaimer}>
          Game artwork, titles, company logos, and trademarks belong to their respective owners and are used strictly for project identification.
        </p>
      </div>
    </footer>
  );
}
