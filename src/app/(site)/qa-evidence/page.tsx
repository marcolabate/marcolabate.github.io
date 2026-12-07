import { ArrowUpRight } from 'lucide-react';
import {
  ClosingBand,
  EditorialTable,
  PageLead,
  StepSequence,
} from '@/components/editorial/EditorialPrimitives';
import { pageMeta } from '@/lib/site';
import styles from '@/components/case-studies/caseStudies.module.css';

export const metadata = pageMeta({
  title: 'QA Evidence',
  description:
    'Fictional worked QA examples demonstrating actionable bug reporting, feature test design, controlled defect isolation, and regression thinking.',
  path: '/qa-evidence/',
});

export default function QaEvidencePage() {
  return (
    <>
      <PageLead title="From a symptom to useful evidence." backHref="/" backLabel="Back to story">
        <p>
          How I make elusive defects reproducible, prioritize risk-based test coverage, and hand development teams findings they can act on immediately.
        </p>
      </PageLead>

      <section className="page-section">
        <div className="shell">
          <p className="hairline-callout">
            <strong>Fictional worked example:</strong> &ldquo;Project North&rdquo; is an invented cooperative game. Every build number, environment detail, and sample run below is illustrative and does not come from any client or shipped title.
          </p>

          <nav className={styles.jumpNav} style={{ marginTop: '1.5rem' }} aria-label="QA evidence sections">
            <a href="#report" className="focus-ring"><span className={styles.jumpIndex}>1.</span> Bug reporting</a>
            <a href="#design" className="focus-ring"><span className={styles.jumpIndex}>2.</span> Test design</a>
            <a href="#investigation" className="focus-ring"><span className={styles.jumpIndex}>3.</span> Defect isolation</a>
            <a href="#regression" className="focus-ring"><span className={styles.jumpIndex}>4.</span> Regression coverage</a>
          </nav>

          <article id="report" className={styles.storySection}>
            <h2 className="section-heading">A report a developer can act on.</h2>
            <div className="editorial-split" style={{ marginTop: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="surface-panel">
                  <p className={styles.accentLabel}>Weak report</p>
                  <h3>&ldquo;Player sometimes gets stuck.&rdquo;</h3>
                  <p>
                    No session state, environment, or recovery path. Engineering has to rediscover the failure before anyone can investigate it.
                  </p>
                </div>
                <div className="prose-stack">
                  <h3 className={styles.subHeading}>Make uncertainty explicit</h3>
                  <p>
                    Separate what was observed from what is suspected. Record passing control runs too: the contrast between a passing run and a failing run is often the fastest clue.
                  </p>
                  <p>
                    Player impact drives severity. Here, loss of movement blocks active play until another reconnect, while the underlying root cause remains unconfirmed.
                  </p>
                </div>
              </div>

              <div className={`surface-panel ${styles.outcomePanel}`}>
                <p className={styles.accentLabel}>Strong report (fictional)</p>
                <h3>[Multiplayer][Dedicated Server] Client loses movement after rejoining during an objective transition</h3>
                <dl className={styles.reportDl}>
                  <div>
                    <dt>Environment</dt>
                    <dd>Project North · example build 0.8.12 · Windows PC · dedicated server · two clients · keyboard input</dd>
                  </div>
                  <div>
                    <dt>Preconditions</dt>
                    <dd>Clients A and B share a session. Objective &ldquo;Activate relay&rdquo; is active and B moves normally.</dd>
                  </div>
                  <div>
                    <dt>Reproduction steps</dt>
                    <dd>
                      <ol>
                        <li>Disconnect B before A activates the relay.</li>
                        <li>Have A activate the relay.</li>
                        <li>Rejoin B while the objective transition is still running.</li>
                        <li>Attempt movement with B and compare A&apos;s view.</li>
                      </ol>
                    </dd>
                  </div>
                  <div>
                    <dt>Observed and expected</dt>
                    <dd>B rotates the camera but cannot move; A sees B stationary. Expected: B regains movement in the restored session state.</dd>
                  </div>
                  <div>
                    <dt>Frequency and recovery</dt>
                    <dd className="tabular">3/5 transition-window attempts; 0/5 after completion. A second reconnect restores movement in these sample runs.</dd>
                  </div>
                  <div>
                    <dt>Impact and evidence</dt>
                    <dd>Active play is blocked for B. Capture synchronized A/B video, timestamps, and client/server logs.</dd>
                  </div>
                  <div>
                    <dt>Unconfirmed hypothesis</dt>
                    <dd>Movement restoration may depend on transition timing. Observations narrow the boundary without claiming root cause.</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>

          <article id="design" className={styles.storySection}>
            <h2 className="section-heading">Turn a requirement into a coverage decision.</h2>
            <p className="prose-stack" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
              Example requirement: a returning player resumes a playable session with the correct objective state. Prioritize blocked recovery and lost progress ahead of minor cosmetic issues.
            </p>
            <StepSequence
              steps={[
                'Define the expected authoritative state',
                'Identify high-impact failure risks',
                'Vary boundaries and transition timing',
                'Check persistence and player feedback',
                'Select the surrounding regression surface',
              ]}
            />
            <div style={{ marginTop: '2rem' }}>
              <EditorialTable
                caption="Fictional feature matrix: session rejoin"
                headers={['Coverage dimension', 'Test condition', 'Expected oracle']}
                rows={[
                  ['Happy path', 'Rejoin a stable session', 'Player moves; objective agrees with server'],
                  ['Negative case', 'Attempt rejoin to an unavailable session', 'Clear failure message and usable retry path'],
                  ['Boundary and timing', 'Rejoin before, during, and after transition', 'No blocked intermediate state'],
                  ['State persistence', 'Reconnect with known inventory and progress', 'Expected values restore cleanly'],
                  ['UI feedback', 'Observe prompts during session recovery', 'No stale objective or misleading status'],
                  ['Multiplayer sync', 'Compare returning player and observer views', 'Both clients reflect authoritative state'],
                  ['Save and load', 'Save, restart dedicated server, and rejoin', 'Saved progression restores accurately'],
                  ['Regression surface', 'Respawn, input swap, and adjacent objectives', 'Neighboring recovery paths stay intact'],
                ]}
              />
            </div>
          </article>

          <article id="investigation" className={styles.storySection}>
            <h2 className="section-heading">Change one variable. Keep the evidence.</h2>
            <p className="prose-stack" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
              Candidate explanations for movement loss include gameplay state, inventory, network recovery, save state, input method, and transition timing. Matched comparisons isolate which factor actually tracks the failure.
            </p>
            <EditorialTable
              caption="Fictional comparison log (small samples, not statistical proof)"
              headers={['Variable', 'Controlled comparison', 'Sample observation', 'Next step']}
              rows={[
                ['Timing', 'Transition window vs completed objective', '3/5 vs 0/5 failures', 'Primary lead; expand sample size'],
                ['Input device', 'Matched transition on keyboard vs controller', 'Reproduces on both', 'Device-only cause is unlikely'],
                ['Inventory', 'Matched transition with empty vs populated inventory', 'Reproduces in both states', 'Inventory contents do not explain failure'],
                ['Network recovery', 'Reconnect outside transition under identical setup', '5/5 passes', 'Reconnection alone is insufficient'],
                ['Save state', 'Fresh save vs existing save', 'Not tested yet', 'Keep hypothesis explicitly open'],
              ]}
            />
            <div className="editorial-split" style={{ marginTop: '2rem' }}>
              <div className={`surface-panel ${styles.outcomePanel}`}>
                <h3>The transition window is the lead</h3>
                <p>
                  Failure tracks timing across input devices and inventory states. That narrows reproduction for engineering without jumping to an unproven code diagnosis.
                </p>
              </div>
              <div className="surface-panel">
                <h3>Share the boundary, not a guess</h3>
                <p>
                  Deliver the smallest repeatable sequence, both client perspectives, passing controls, and failed attempts, then request targeted state-transition logging.
                </p>
              </div>
            </div>
          </article>

          <article id="regression" className={styles.storySection}>
            <h2 className="section-heading">A fix changes the next set of questions.</h2>
            <p className="prose-stack" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
              First repeat the original reproduction on the candidate build. Then expand around the modified systems, recording build version, state, attempt count, and outcome.
            </p>
            <div className={styles.gridThree}>
              {[
                ['Direct behavior', 'Repeat the transition-window reproduction and nearby frame timings.'],
                ['Related systems', 'Exercise respawn, other objective transitions, and session exit.'],
                ['UI feedback', 'Verify objective, input, and connection prompts agree with actual state.'],
                ['Persistence', 'Compare inventory and progression before and after recovery.'],
                ['Multiplayer and restarts', 'Check both clients, late join, and dedicated server restarts.'],
                ['Platform and input', 'Repeat across supported builds and input devices, noting any coverage gaps.'],
              ].map(([title, body]) => (
                <div key={title} className="surface-panel">
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>

            <p className="hairline-callout" style={{ marginTop: '2rem' }}>
              <strong>Verification record:</strong> Original reproduction, candidate build outcome, adjacent coverage, and remaining risk. &ldquo;Could not reproduce&rdquo; without preconditions and attempt counts is incomplete.
            </p>
          </article>

          <div style={{ marginTop: '3rem' }}>
            <h2 className="section-heading">Further methodology notes</h2>
            <p className="prose-stack" style={{ marginTop: '0.85rem' }}>
              Read standalone QA methodology notes covering live patch monitoring, progression balance, UI/UX readability, and dedicated server regression.
            </p>
            <a href="/case-studies/" className="text-action focus-ring" style={{ marginTop: '0.75rem' }}>
              <span>Browse methodology archive</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
