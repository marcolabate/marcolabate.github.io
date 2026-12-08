export type UpdateSlide = {
  id: string;
  date: string;
  phase: string;
  shortTitle: string;
  title: string;
  summary: string;
  highlights: ReadonlyArray<string>;
  imageSrc: string;
  imageAlt: string;
};

export type RolePillar = {
  title: string;
  body: string;
};

export const gameplayStills: Record<string, string> = {
  'runescape-dragonwilds': '/videos/qa-reel-cover.webp',
  possessors: '/videos/possessors-qa-still.webp',
  'dont-stop-girlypop': '/videos/girlypop-qa-still.webp',
};

export const workCopy: Record<string, { role: string; proof: string }> = {
  'runescape-dragonwilds': {
    role: 'Embedded DevQA via DAQA',
    proof:
      'Embedded on RuneScape: Dragonwilds since July 2025 across the Kuldra Saga, 1.0 launch, and continuing into 2027. PC platform ownership (WinGDK) alongside multi-platform QA across PC and consoles.',
  },
  possessors: {
    role: 'Gameplay QA via DAQA',
    proof:
      'Full-progression gameplay QA covering combat, traversal, readability, and Steam Deck validation.',
  },
  'dont-stop-girlypop': {
    role: 'Gameplay & UX QA via DAQA',
    proof:
      'First-time onboarding, controller usability, and GUESS-18 player-experience feedback.',
  },
};

export const dragonUpdateSlides: ReadonlyArray<UpdateSlide> = [
  {
    id: 'early-access-09',
    date: 'Jul – Nov 2025',
    phase: 'Early Access · 0.8–0.9',
    shortTitle: 'Early Access & 0.9',
    title: 'Early Access & 0.9 Updates',
    summary:
      'Joined the team in July 2025, supporting core improvements, the Ranged skill (0.9), Creative and Custom Modes, controller polish, and pre-Fellhollow patches.',
    highlights: [
      'Validated 0.8–0.9 minor patches, Cooking 3.0, Building from Chests, and QoL updates',
      'Tested the Ranged skill, Custom/Creative Modes, and controller and combat improvements',
      'Supported ongoing regression and early-production readiness ahead of Fellhollow',
    ],
    imageSrc: '/assets/images/projects/dragonwilds-updates/early-access-09.jpg',
    imageAlt: 'RuneScape: Dragonwilds Early Access official key art',
  },
  {
    id: 'fellhollow',
    date: 'Dec 2025',
    phase: 'Kuldra Saga · 0.10',
    shortTitle: 'Fellhollow',
    title: 'Fellhollow',
    summary:
      'First major Early Access expansion introducing a decayed new region, Farming skill, Steel tier, mounts, and new boss encounters.',
    highlights: [
      'Validated new world content, mounts, and progression systems',
      'Supported early-production test plans and regression stability',
      'Covered minor QoL and balance patches leading up to launch',
    ],
    imageSrc: '/assets/images/projects/dragonwilds-updates/fellhollow.jpg',
    imageAlt: 'RuneScape: Dragonwilds Fellhollow official key art',
  },
  {
    id: 'dowdun-reach',
    date: 'Mar 2026',
    phase: 'Kuldra Saga · 0.11',
    shortTitle: 'Dowdun Reach',
    title: 'Dowdun Reach',
    summary:
      'Mountain fortress expansion raising skill caps to 99, adding Mithril gear, new enemies, and dedicated server support.',
    highlights: [
      'Dedicated server gameplay, progression, and multiplayer stability',
      'Combat, core improvements, and level-99 progression validation',
      'Ongoing minor patch verification and UI polish',
    ],
    imageSrc: '/assets/images/projects/dragonwilds-updates/dowdun-reach.jpg',
    imageAlt: 'RuneScape: Dragonwilds Dowdun Reach official key art',
  },
  {
    id: 'umbral-sands',
    date: 'Jun 2026',
    phase: 'Kuldra Saga · 0.12',
    shortTitle: 'Umbral Sands',
    title: 'Umbral Sands',
    summary:
      'Final major Early Access expansion bringing the desert biome, sunscorch mechanics, flying carpets, and high-tier combat challenges.',
    highlights: [
      'New biome traversal, environmental systems, and combat encounters',
      'UI/UX readability and progression flow across new tiers',
      'Pre-1.0 regression readiness and cross-feature stability',
    ],
    imageSrc: '/assets/images/projects/dragonwilds-updates/umbral-sands.jpg',
    imageAlt: 'RuneScape: Dragonwilds Umbral Sands official key art',
  },
  {
    id: 'scorned-wilderness',
    date: 'Sep 2026',
    phase: '1.0 Launch · PC & Consoles',
    shortTitle: '1.0 Launch & Scorned Wilderness',
    title: '1.0 Launch & Scorned Wilderness',
    summary:
      'Full 1.0 release leaving Early Access and launching simultaneously across PC storefronts, PlayStation 5, Xbox Series X|S, and Nintendo Switch 2.',
    highlights: [
      'PC platform ownership with focus on Windows GDK (WinGDK)',
      'Cross-platform release checks across all PC storefronts and consoles',
      'End-to-end release readiness, live hotfixes, and multiplayer checks',
    ],
    imageSrc: '/assets/images/projects/dragonwilds-updates/scorned-wilderness.jpg',
    imageAlt: 'RuneScape: Dragonwilds 1.0 Out Now official key art',
  },
  {
    id: 'luminance',
    date: 'Dec 2026',
    phase: 'Kuldra Saga · 1.1',
    shortTitle: 'Luminance',
    title: 'Luminance',
    summary:
      'Free major winter update introducing the Prayer skill, Elven outpost and questline, Fairy Rings fast travel, and new building kits.',
    highlights: [
      'Feature validation on Prayer, new quests, equipment, and UI/UX',
      'Release-candidate checks, Staging fix verification, and combat playtests',
      'Multi-platform PC & console coverage across live updates',
    ],
    imageSrc: '/assets/images/projects/dragonwilds-updates/luminance.jpg',
    imageAlt: 'RuneScape: Dragonwilds Luminance official key art',
  },
  {
    id: 'roadmap-2027',
    date: '2027+',
    phase: 'Ongoing Roadmap',
    shortTitle: '2027 & Beyond',
    title: 'Continuing into 2027',
    summary:
      'Embedded DevQA involvement continues into 2027 across ongoing monthly updates, quality-of-life patches, and future announced expansions.',
    highlights: [
      'Continuous embedded QA from early production to live release',
      'Upcoming patches, core improvements, and Blood Crystal Saga updates',
      'Sustained WinGDK ownership and multi-platform release support',
    ],
    imageSrc: '/assets/images/projects/dragonwilds-updates/roadmap-2027.jpg',
    imageAlt: 'RuneScape: Dragonwilds Post 1.0 and 2027 official roadmap artwork',
  },
];

export const projectRolePillars: Record<string, ReadonlyArray<RolePillar>> = {
  'runescape-dragonwilds': [
    {
      title: 'PC ownership & multi-platform QA',
      body: 'Owned PC release-validation checks, particularly Windows GDK (WinGDK), while contributing functional and release checks across every PC storefront and console platform.',
    },
    {
      title: 'A multifaceted live game',
      body: 'Hands-on coverage across combat, core improvements, progression, crafting, UI/UX, multiplayer, and dedicated servers to protect gameplay flow and player-facing quality.',
    },
    {
      title: 'Early production to 2027 roadmap',
      body: 'Embedded since July 2025 in dev syncs and test planning across major Kuldra Saga updates, minor QoL/balancing patches, 1.0 launch, and ongoing 2027 content.',
    },
  ],
  possessors: [
    {
      title: 'Full player-journey coverage',
      body: 'Structured exploratory playthroughs from onboarding through late-game bosses, checking route clarity, ability-gated traversal, and backtracking.',
    },
    {
      title: 'Combat, narrative & readability',
      body: 'Flagged progression friction, combat feel edge cases, dialogue/cutscene sequencing, and map orientation issues with clear player-impact context.',
    },
    {
      title: 'PC & Steam Deck validation',
      body: 'Verified builds, fixes, cloud-save continuity, and handheld playability on Steam Deck alongside desktop PC environments.',
    },
  ],
  'dont-stop-girlypop': [
    {
      title: 'First-time player experience',
      body: 'Evaluated onboarding clarity, core-loop readability, and early progression pacing from a fresh player perspective.',
    },
    {
      title: 'Controller vs keyboard UX',
      body: 'Tested the full journey on gamepad and compared input flows against keyboard, flagging mapping gaps, prompt mismatches, and keybinding persistence.',
    },
    {
      title: 'GUESS-18 structured feedback',
      body: 'Translated qualitative gameplay observations into concise, prioritized UX findings grounded in the GUESS-18 evaluation framework.',
    },
  ],
};
