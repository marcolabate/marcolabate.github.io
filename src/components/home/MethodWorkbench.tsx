'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';
import styles from './home.module.css';

type Stage = {
  id: string;
  label: string;
  title: string;
  summary: string;
  rows: ReadonlyArray<{ key: string; value: string }>;
  anchor: string;
  linkLabel: string;
};

const stages: ReadonlyArray<Stage> = [
  {
    id: 'observe',
    label: 'Observe',
    title: 'Capture the smallest repeatable sequence and its player impact.',
    summary:
      'In this fictional cooperative game scenario ("Project North"), a player disconnects and rejoins a dedicated server while a teammate triggers an objective transition. Camera rotation still works, but character movement is locked.',
    rows: [
      { key: 'Observed vs expected', value: 'Returning client rotates camera but cannot move; observer sees client frozen. Expected full control restoration.' },
      { key: 'Sample repro rate', value: '3/5 during objective transition window; 0/5 once transition completes.' },
      { key: 'Evidence attached', value: 'Synchronized A/B video, timestamps, build version, and client/server log markers.' },
    ],
    anchor: 'report',
    linkLabel: 'Inspect the full bug report',
  },
  {
    id: 'isolate',
    label: 'Isolate',
    title: 'Change one variable at a time instead of guessing the root cause.',
    summary:
      'Rather than speculating about implementation code, I run matched controlled comparisons so engineering receives a clear failure boundary.',
    rows: [
      { key: 'Transition timing', value: '3/5 failures during transition vs 0/5 after completion. Primary lead.' },
      { key: 'Input method', value: 'Reproduces on both keyboard and controller. Rules out a single-device cause.' },
      { key: 'Inventory state', value: 'Reproduces with both empty and populated inventories.' },
      { key: 'Normal reconnect', value: '5/5 passes outside the objective transition window.' },
    ],
    anchor: 'investigation',
    linkLabel: 'Review the isolation matrix',
  },
  {
    id: 'verify',
    label: 'Verify',
    title: 'A fix changes the next set of questions.',
    summary:
      'Confirming the original bug is only step one. I expand verification around the modified state transition and record exact attempt counts and residual risks.',
    rows: [
      { key: 'Direct fix check', value: 'Repeat the transition-window rejoin sequence and adjacent frame timings on the candidate build.' },
      { key: 'Adjacent recovery', value: 'Exercise respawn, other objective transitions, session exit, and late join.' },
      { key: 'State & UI sync', value: 'Compare inventory, objective markers, and remote player visibility across both clients.' },
    ],
    anchor: 'regression',
    linkLabel: 'See the regression checklist',
  },
];

export function MethodWorkbench() {
  const [activeIndex, setActiveIndex] = useState(0);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowLeft':
        nextIndex = (activeIndex + stages.length - 1) % stages.length;
        break;
      case 'ArrowRight':
        nextIndex = (activeIndex + 1) % stages.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = stages.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveIndex(nextIndex);
    const tabs = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs[nextIndex]?.focus();
  }

  return (
    <section id="method" aria-labelledby="method-heading" className={styles.method}>
      <div className={`shell ${styles.methodGrid}`}>
        <div>
          <h2 id="method-heading" className="section-heading">
            From a vague symptom to a build decision.
          </h2>
          <p className={styles.methodCopy}>
            Step through a fictional worked example showing how I structure bug reports, narrow competing hypotheses, and define regression coverage before release.
          </p>
          <div className={styles.methodLinks}>
            <a href="/qa-evidence/" className="text-action focus-ring">
              <span>Read the full QA evidence walkthrough</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="/case-studies/" className="text-action-muted focus-ring">
              <span>Browse methodology archive</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.workbench}>
          <div
            className={styles.segmented}
            role="tablist"
            aria-label="Stages of a worked QA investigation"
            onKeyDown={handleKeyDown}
          >
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                id={`stage-tab-${stage.id}`}
                type="button"
                role="tab"
                className={`focus-ring ${styles.segmentTab}`}
                aria-selected={activeIndex === index}
                aria-controls={`stage-panel-${stage.id}`}
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => setActiveIndex(index)}
              >
                <span className="tabular">{index + 1}.</span>
                <span>{stage.label}</span>
              </button>
            ))}
          </div>

          {stages.map((stage, index) => (
            <div
              key={stage.id}
              id={`stage-panel-${stage.id}`}
              role="tabpanel"
              aria-labelledby={`stage-tab-${stage.id}`}
              hidden={activeIndex !== index}
              className={styles.workbenchPanel}
            >
              <h3 className={styles.workbenchTitle}>{stage.title}</h3>
              <p className={styles.workbenchText}>{stage.summary}</p>
              <dl className={styles.evidenceList}>
                {stage.rows.map((row) => (
                  <div key={row.key} className={styles.evidenceRow}>
                    <dt>{row.key}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className={styles.workbenchFooter}>
                <span>Fictional worked example ("Project North")</span>
                <a href={`/qa-evidence/#${stage.anchor}`} className="text-action focus-ring">
                  <span>{stage.linkLabel}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
