export type QAStory = {
  id: string;
  title: string;
  status: string;
  outcome: string;
  risk: string;
  signal: string;
  steps: string[];
  evidenceTitle: string;
  headers: string[];
  rows: string[][];
  verification: string;
};

export type ProjectMilestone = {
  period: string;
  phase: string;
  title: string;
  detail: string;
};

export type ContributionArea = {
  area: string;
  detail: string;
};

export const gameplayStills: Record<string, string> = {
  'runescape-dragonwilds': '/videos/qa-reel-cover.webp',
  possessors: '/videos/possessors-qa-still.webp',
  'dont-stop-girlypop': '/videos/girlypop-qa-still.webp',
};

export const workCopy: Record<string, { role: string; proof: string }> = {
  'runescape-dragonwilds': {
    role: 'Embedded Development QA via DAQA',
    proof:
      'Embedded QA from Early Access through the 1.0 launch, live patches, and continuing into 2027 across future updates and expansions. Owned Windows GDK release validation and executed checks across all PC storefronts and console platforms.',
  },
  possessors: {
    role: 'Gameplay QA via DAQA',
    proof:
      'Following the full player journey to investigate combat, traversal, and progression friction on PC and Steam Deck.',
  },
  'dont-stop-girlypop': {
    role: 'Gameplay and UX QA via DAQA',
    proof:
      'Turning onboarding and controller usability friction into actionable player-experience feedback supported by GUESS-18.',
  },
};

export const dragonContributionAreas: ReadonlyArray<ContributionArea> = [
  {
    area: 'WinGDK & multi-platform QA',
    detail:
      'Owned Windows GDK (WinGDK) release validation, plus functional and release checks across Steam, Epic Games Store, Jagex Launcher, PlayStation, Xbox Series, and Nintendo Switch 2.',
  },
  {
    area: 'Early Access to 2027 roadmap',
    detail:
      'Continuous QA from Early Access through the 1.0 launch, hotfixes, 1.0.1/1.0.2/1.1 release candidates, and ongoing into 2027 across upcoming patches and future expansions.',
  },
  {
    area: 'Multiplayer',
    detail: 'Dedicated-server gameplay, shared-world progression, and stability checks.',
  },
  {
    area: 'Feature QA',
    detail: 'Equipment, crafting and vendor data, DLC entitlements, Journal content, UI/UX, and combat.',
  },
  {
    area: 'Technical investigation',
    detail: 'Crash logs, storefront startup and entitlement failures, build-specific anomalies, and reproducible evidence.',
  },
];

export const dragonMilestones: ReadonlyArray<ProjectMilestone> = [
  {
    period: '2025 – September 2026',
    phase: 'Early Access to 1.0 launch',
    title: 'From Early Access builds to full multi-platform release',
    detail:
      'Supported active Early Access development, regression coverage, and release validation leading into the 15 September 2026 full 1.0 launch (Scorned Wilderness) across PC storefronts and console platforms.',
  },
  {
    period: '6–16 October 2026',
    phase: '1.0.1 and hotfixes',
    title: 'Multi-platform release checks and storefront investigation',
    detail:
      'Executed release verification across Steam, Epic Games Store, WinGDK, and supported platforms, reporting UI and gameplay defects. Investigated a storefront startup failure and separated entitlement and access validation from a conventional application crash, alongside ongoing WinGDK hotfix coverage.',
  },
  {
    period: '19–20 October 2026',
    phase: 'Feature and regression QA',
    title: 'Equipment, crafting, and interface coverage',
    detail:
      'Validated upcoming equipment and vendor/crafting data, including weapons, armour, recipes, costs, and upgrade items. Expanded checks to Journal entries, descriptions, icons, and images; rechecked a crafting-menu overlap fix in Staging and reviewed controller interaction fixes.',
  },
  {
    period: '2–20 November 2026',
    phase: 'Live maintenance and DLC',
    title: 'Dedicated servers and multi-store validation',
    detail:
      'Performed dedicated-server gameplay and progression checks and reported reproducible findings. Completed release validation across all four PC distribution environments on 4 November, alongside Fog of War regression, DLC entitlement checks, and WinGDK installation and package preparation.',
  },
  {
    period: '24–27 November 2026',
    phase: '1.1 Release preparation',
    title: 'Release candidates, combat, and stability',
    detail:
      'Contributed to Luminance (1.1) release-candidate checks, Staging fix verification, and functional/regression testing. Participated in a combat playtest, reviewed gameplay, UI, and controller issues, and verified additional fixes for upcoming updates.',
  },
  {
    period: 'Continuing into 2027',
    phase: 'Ongoing patches & future expansions',
    title: 'Long-term embedded QA on live updates and upcoming content',
    detail:
      'My embedded QA role continues into 2027, supporting ongoing live patches, multi-platform regression across PC and consoles, and future expansions and content updates as they are publicly announced.',
  },
];

export const dragonStories: QAStory[] = [
  {
    id: 'wingdk-storefronts',
    title: 'Windows GDK and multi-platform QA',
    status: 'Owned WinGDK workflow · PC storefronts & console release checks',
    outcome:
      'Took ownership of Windows GDK (WinGDK) validation activities, including build and installation/package preparation, DLC entitlement verification, and hotfix checks, while also executing release, functional, and regression checks across Steam, Epic Games Store, the Jagex Launcher, PlayStation, Xbox Series, and Nintendo Switch 2.',
    risk:
      'Storefront packaging, console platform differences, account authentication, or DLC entitlement failures can block players from launching or accessing content even when core gameplay logic is healthy.',
    signal:
      'During post-launch 1.0.1 checks, a storefront startup failure needed clear separation between an entitlement or platform-access block and a genuine application crash.',
    steps: [
      'Prepare and verify WinGDK build and package installation',
      'Check launch, authentication, and storefront access flow',
      'Separate entitlement or configuration failures from crashes',
      'Validate DLC access and update behavior across PC storefronts',
      'Report environment, build context, and smallest reproducible sequence',
    ],
    evidenceTitle: 'Sanitized storefront validation framework (methodology view, no internal IDs)',
    headers: ['Validation layer', 'What is checked', 'Player and release risk'],
    rows: [
      ['WinGDK packaging', 'Clean install, update path, and package integrity', 'Broken install or failed launch on Windows Store'],
      ['Startup and access', 'Entitlement handshake vs application crash behavior', 'Misrouted triage between platform and engine teams'],
      ['DLC entitlements', 'Ownership recognition and in-game content availability', 'Purchased or granted DLC unavailable after launch'],
      ['Multi-store parity', 'Consistent release checks across Steam, EGS, WinGDK, and Jagex Launcher', 'Storefront-specific regressions slipping into live updates'],
    ],
    verification:
      'Re-run storefront launch, entitlement, and hotfix checks on candidate packages across each affected PC distribution environment, keeping platform-specific behavior clearly documented.',
  },
  {
    id: 'dedicated-servers',
    title: 'Dedicated server and progression QA',
    status: 'Documented contribution · shared-world & progression coverage',
    outcome:
      'Executed dedicated-server exploratory and functional checks covering gameplay, shared-world progression, Fog of War regression, and multiplayer stability across live maintenance builds.',
    risk:
      'Shared-world servers introduce persistence, state authority, and progression edge cases that single-session checks can miss, putting ongoing player worlds at risk.',
    signal:
      'Live maintenance updates and content additions require validating that multi-player sessions, map state, and character progression stay coherent across reconnects and updates.',
    steps: [
      'Record server topology, roles, and starting progression state',
      'Exercise core multiplayer gameplay and shared progression flows',
      'Check map state and Fog of War regression across transitions',
      'Compare client views and persistence after interruption or reload',
      'Deliver minimal reproducible steps with player-impact context',
    ],
    evidenceTitle: 'Sanitized dedicated-server coverage outline',
    headers: ['Focus area', 'Verification question', 'Player impact if broken'],
    rows: [
      ['Session reliability', 'Do join, rejoin, and active server sessions restore playable control?', 'Blocked play or session drop'],
      ['Shared progression', 'Do objectives, character progress, and world state persist consistently?', 'Lost progress or blocked quests'],
      ['Fog of War regression', 'Does explored map state remain accurate across sessions and updates?', 'Disorientation and lost exploration visibility'],
      ['Server-specific behavior', 'Does dedicated-server state diverge from local or client expectations?', 'Desync between participants'],
    ],
    verification:
      'Repeat reported sequences on Staging and release-candidate builds, then check neighboring session, persistence, and client-sync states to confirm no secondary regression.',
  },
  {
    id: 'content-validation',
    title: 'Systematic content validation',
    status: 'Documented contribution · equipment, crafting & Journal QA',
    outcome:
      'Validated upcoming equipment, vendor, and crafting data (weapons, armour, recipes, costs, upgrade items) and expanded coverage to Journal entries, descriptions, icons, images, crafting-menu layout, and controller flows.',
    risk:
      'Data mismatches between crafting requirements, vendor costs, and Journal UI erode player trust and break progression loops even when combat or core mechanics function.',
    signal:
      'New content batches require cross-checking underlying data tables against every player-facing touchpoint, from recipe costs to menu overlap and gamepad navigation.',
    steps: [
      'Cross-check weapons, armour, recipes, costs, and upgrade requirements',
      'Verify matching Journal entries, descriptions, icons, and artwork',
      'Inspect UI layout for overlap across menus and screen states',
      'Validate keyboard and controller navigation end-to-end',
      'Retest Staging fixes against adjacent recipes and UI panels',
    ],
    evidenceTitle: 'Cross-system content validation checklist (sanitized)',
    headers: ['Content surface', 'Consistency check', 'Typical defect class'],
    rows: [
      ['Equipment & upgrades', 'Stats, crafting prerequisites, and upgrade paths align', 'Unobtainable gear or broken progression tiers'],
      ['Vendor & recipe data', 'Displayed recipe ingredients and costs match actual deduction', 'Misleading UI or economy mismatch'],
      ['Journal presentation', 'Entries unlock accurately with correct text, icons, and images', 'Missing strings, wrong icons, or stale lore entries'],
      ['Menu & controller UX', 'No crafting-menu overlap; full gamepad focus and selection flow', 'Blocked or unreadable crafting interactions'],
    ],
    verification:
      'Recheck reported UI and content fixes in Staging across both keyboard and controller inputs, verifying neighboring items and Journal entries for consistent presentation.',
  },
  {
    id: 'stability-ux-regression',
    title: 'Stability, UX, and regression',
    status: 'Documented contribution · crash logs, combat playtests & 1.1 RC prep',
    outcome:
      'Investigated crash logs and build-specific failures, participated in combat playtests reviewing gameplay, UI, and controller anomalies, and executed Staging fix verification and pre-release 1.1 (Luminance) release-candidate checks.',
    risk:
      'Rapid live-update cycles and combat or UI tuning can reintroduce regressions, input friction, or intermittent instability if candidate fixes are not verified with diagnostic evidence.',
    signal:
      'Observed anomalies during combat playtests or build updates require controlled reproduction and diagnostic logs so engineering can triage without relying on unverified guesses.',
    steps: [
      'Capture crash logs, build context, and observed gameplay behavior',
      'Distinguish functional defects from UX friction and balance notes',
      'Verify candidate fixes in Staging on the original repro path',
      'Expand regression checks around modified combat, UI, and controller flows',
      'Keep verified observations distinct from unconfirmed root causes',
    ],
    evidenceTitle: 'Sanitized stability and release-candidate triage outline',
    headers: ['Investigation area', 'Diagnostic evidence captured', 'Decision supported'],
    rows: [
      ['Crash & build failures', 'Crash logs, repro conditions, and platform/storefront context', 'Faster engineering triage and hotfix scoping'],
      ['Combat playtests', 'Structured gameplay, UI readability, and controller responsiveness notes', 'Actionable polish and usability follow-up'],
      ['Staging fix verification', 'Original symptom check plus adjacent interaction states', 'Confidence before promoting fixes to release candidate'],
      ['1.1 pre-release RC prep', 'Functional and regression coverage ahead of scheduled 8 Dec release', 'Pre-release risk visibility (no post-launch sign-off claimed)'],
    ],
    verification:
      'Document build context, observed outcome, and adjacent regression coverage for every retest, keeping unverified root causes and final launch outcomes explicitly out of scope.',
  },
];

export const secondaryStories: Record<string, QAStory> = {
  possessors: {
    id: 'progression',
    title: 'Following the complete player journey',
    status: 'Documented contribution · reconstructed coverage',
    outcome:
      'Consolidated full-progression exploratory findings across combat, traversal, and usability, with follow-up fix validation on PC and Steam Deck.',
    risk:
      'A locally correct encounter or traversal mechanic can still interrupt the wider progression route or become difficult to read in context.',
    signal:
      'Friction encountered during a full playthrough needs a repeatable location, game state, and input sequence before it becomes useful to development.',
    steps: [
      'Record progression and location',
      'Repeat the encounter or traversal',
      'Separate behavior from readability',
      'Capture reproduction and impact',
      'Revisit the fix in context',
    ],
    evidenceTitle: 'Reconstructed coverage outline (not an internal test record)',
    headers: ['Player journey', 'Investigation focus'],
    rows: [
      ['Onboarding', 'Can the player understand the next action?'],
      ['Combat and traversal', 'Does the input produce a clear, consistent result?'],
      ['Late-game progression', 'Does the route remain complete and understandable?'],
      ['PC and Steam Deck', 'Does the experience hold across tested environments?'],
    ],
    verification:
      'Follow-up fix validation is documented across updated builds on PC and Steam Deck, keeping specific internal defects and attachments sanitized.',
  },
  'dont-stop-girlypop': {
    id: 'controller',
    title: 'Controller usability across the player journey',
    status: 'Documented findings · sanitized summary',
    outcome:
      'Reported controller mapping gaps, onboarding clarity risks, prompt inconsistencies, and keybinding persistence concerns; consolidated feedback using GUESS-18.',
    risk:
      'A required action that cannot be reached on gamepad can disrupt progression even when the core combat loop works well.',
    signal:
      'Controller-led playtesting exposed friction that required direct comparison with keyboard input and the intended first-time player flow.',
    steps: [
      'Play the first-time journey on controller',
      'Identify the inaccessible or unclear action',
      'Compare the keyboard path',
      'Record prompt and mapping context',
      'Separate reproducible friction from preference',
    ],
    evidenceTitle: 'Sanitized finding summary from documented playtesting',
    headers: ['Finding area', 'Player impact', 'Follow-up coverage'],
    rows: [
      ['Controller mapping gaps', 'Required actions are not consistently accessible', 'Repeat the whole journey on gamepad'],
      ['Prompt inconsistencies', 'Unclear next action during early play', 'Compare both input methods'],
      ['Keybinding persistence', 'Loss of confidence across sessions', 'Rebind, restart, and compare'],
      ['Pause and menu behavior', 'Loss of control during active sequences', 'Check gameplay state while menus are open'],
    ],
    verification:
      'Recommended verification covers repeating the complete controller-only journey, input swaps, and keybinding persistence checks across sessions.',
  },
};
