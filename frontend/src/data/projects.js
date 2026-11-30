// Flagship projects. Every metric is tied to a recorded run in the project's repository
// (docs/portfolio/ or results/). Single local runs unless stated; no production traffic claims.
import eventease from '../assets/projects/eventease.jpg';
import streamforge from '../assets/projects/streamforge.jpg';
import resolvex from '../assets/projects/resolvex.jpg';
import pathovision from '../assets/projects/pathovision.jpg';
import revlytics from '../assets/projects/revlytics.jpg';

export const projects = {
  eventease: {
    title: 'EventEase',
    tagline: 'Ticketing and payments that stay correct under contention and crashes',
    problem: 'Sell limited seats to many concurrent buyers without overselling, and never issue two ticket sets for one payment, even when the API process dies mid-checkout.',
    stack: ['Node.js', 'Express', 'MongoDB transactions', 'React', 'Playwright'],
    architecture: 'React SPA → Express API → MongoDB replica set. Atomic seat holds, a per-(buyer, event) lock, status-guarded transactions, a transactional outbox for notices and a reconciliation job with per-order isolation.',
    hard: 'Real API processes were SIGKILLed at seven checkout and fulfilment boundaries. The crash tests found and fixed lost post-commit notices, a reconciliation stall caused by orphaned transactions, and a per-buyer limit bypass.',
    evidence: [
      '300 concurrent buyers for 100 seats, on one and two API processes: 100 held, 200 sold out, 0 oversold',
      'Per-buyer limit bypass measured at 11–12 seats against a limit of 4; fixed to exactly 4',
      '10 crash scenarios: every interrupted order resumed exactly once or expired with its seats returned',
      '287 backend tests, 31 frontend tests, 13 browser journeys passing',
    ],
    bullets: [
      'Built a transactional ticketing and payment backend (Express, MongoDB) with zero oversell under contention: 300 concurrent buyers for 100 seats produced 100 holds, 200 sold-outs and 0 oversells.',
      'Proved payment crash recovery by SIGKILLing API processes at seven checkout and fulfilment boundaries. Fixed lost notices (transactional outbox) and a reconciliation stall (per-order isolation).',
    ],
    image: eventease,
    imageNote: 'Hosted mock-payment demo and recorded release walkthrough'
    code: null,
    codeNote: 'Private repository: walkthrough on request',
    live: 'https://devps326-eventease.vercel.app',
    walkthrough: 'https://devps326-eventease.vercel.app/tour',
    liveShort: 'Recorded walkthrough',
    liveNote: 'Hosted demo verified Nov 30: 20 upcoming events, demo attendee login, mock paid checkout, ticket listing, cancellation/refund and 12-image walkthrough. QR display and organizer check-in are not yet independently reverified.',
  },
  streamforge: {
    title: 'StreamForge',
    tagline: 'Resumable video uploads, crash-safe FFmpeg workers and private HLS',
    problem: 'Accept large uploads that survive interruptions, transcode them reliably, and stream them privately, so a worker crash never corrupts or double-publishes a video.',
    stack: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL', 'S3 multipart', 'SQS', 'FFmpeg'],
    architecture: 'Next.js → NestJS API → PostgreSQL. S3 multipart uploads; an SQS queue drives the FFmpeg workers. Lease-token fencing and attempt-scoped output prefixes ensure a single publication. HLS manifests and segments are served only with authorization.',
    hard: 'A worker was SIGKILLed mid-FFmpeg. Lease fencing let a replacement take over without double publishing, and resumed uploads were verified byte for byte.',
    evidence: [
      '1 GiB upload resumed after interruption: 32 parts reused after MD5 checks (256 MiB saved), stored SHA-256 equal to the source',
      'Worker killed mid-encode: replacement ready in 5.35 s, video READY with 2 attempts and a single publication',
      'Hosted check: upload → transcode on the live worker in 22 s → browser playback and seek; anonymous reads refused (401)',
    ],
    bullets: [
      'Built a video platform (NestJS, Next.js, PostgreSQL, S3, SQS, FFmpeg) with resumable multipart uploads verified byte for byte: a 1 GiB interrupted upload reused 32 parts and matched the source SHA-256.',
      'Made transcoding crash-safe with lease-token fencing and attempt-scoped publication: a worker killed mid-FFmpeg was replaced in 5.35 s and the video was published exactly once.',
    ],
    image: streamforge,
    imageNote: 'Hosted demo: real upload processed by the live worker',
    code: 'https://github.com/DevPS326/StreamForge/tree/portfolio/streamforge-release',
    live: 'https://stream-forge-flame.vercel.app/demo',
    liveNote: 'Free tier: one 480p output, 20 MiB, 45 s; the demo page has a recorded walkthrough for visitors without an account',
  },
  resolvex: {
    title: 'ResolveX',
    tagline: 'Explainable Codeforces practice plans, evaluated against an LLM',
    problem: 'Turn a programmer\'s public Codeforces history into topic-skill estimates and practice recommendations whose every stated reason is true.',
    stack: ['React', 'Express', 'MongoDB', 'Ollama (optional)', 'Jest', 'Playwright'],
    architecture: 'A durable sync worker (MongoDB leases, checkpoints and a shared 2.1 s rate slot) feeds a pure deterministic engine: skills → rating range → ranking → weekly plan. The coach uses an LLM only through validated evidence IDs, with a deterministic fallback.',
    hard: 'I evaluated four planners on 50 frozen synthetic users with planted weak topics. I also caught and fixed a demo test that could not fail: the LLM provider had been silently removed.',
    evidence: [
      'Engine: 50/50 plans valid, 0 unsupported claims across 398 stated reasons',
      'Fewer false weakness claims than a weak-tag baseline (47.7% vs 55.8%); lower weak-topic coverage (76.7% vs 93.0%)',
      'Local LLM planner: 86% coverage but only 82% usable plans, about 102 s per plan, so it was kept out of the recommendation path',
      '225 backend tests (16 suites with MongoDB) and 12 browser journeys passing',
      'Hosted check: a real handle synced in 14 s; 22 topics; every recommendation states its reasons; accounts isolated',
    ],
    bullets: [
      'Built an explainable Codeforces training platform (React, Express, MongoDB) whose deterministic recommender states a checkable reason for every pick: 100% valid plans and 0 unsupported claims on 50 frozen scenarios.',
      'Evaluated a local LLM planner and kept it out of the recommendation path: 82% usable plans at about 102 s each, versus 100% from the engine. The LLM sits behind evidence-ID validation and a fallback that a browser test proves.',
    ],
    image: resolvex,
    imageNote: 'Hosted 2.0: recommendations for a real public handle, each with its reasons',
    code: null,
    codeNote: 'Private repository: walkthrough on request',
    live: 'https://resolvex-eight.vercel.app',
    liveNote: 'One click: "Try the demo, no sign-up" opens a 24-hour guest workspace on a real public handle. The free server can take ~30 s to wake. Hosted journey verified: sync → skills → reasoned recommendations → coach',
  },
  pathovision: {
    title: 'PathoVision',
    tagline: 'Reproducible nuclei segmentation, honest evaluation, live CPU inference',
    problem: 'Segment and count cell nuclei in H&E tissue images, and measure exactly where the model fails, without leaking test data.',
    stack: ['PyTorch', 'U-Net', 'scikit-image watershed', 'ONNX Runtime', 'Vercel Python'],
    architecture: 'A U-Net with overlapping-tile stitching and a marker-controlled watershed, against a classical hematoxylin + Otsu baseline using the same watershed. The model is served through ONNX Runtime in a serverless function, at parity with PyTorch.',
    hard: 'I classified every nucleus error (merges dominate) and ran a pre-registered, validation-only fix. It raised AJI but made counting worse on all 14 test images, so I kept the original method.',
    evidence: [
      'Untouched MoNuSeg 2018 test set (14 images): Dice 0.818 vs 0.775, AJI 0.626 vs 0.553, F1 0.799 vs 0.679 against the classical baseline',
      'Exact reproduction: 21/21 images per method match the committed metrics',
      'Ablation: AJI +0.017 [95% CI +0.009, +0.026], but count error +32 per image (worse on 14/14), so the original was kept',
      'ONNX vs PyTorch: max probability difference 2.2×10⁻⁶, identical masks; 2.47 s per 1000×1000 image on CPU',
    ],
    bullets: [
      'Built a reproducible PyTorch nuclei-segmentation pipeline (U-Net plus watershed) that beats a classical baseline on every metric on the untouched MoNuSeg test set (Dice 0.818 vs 0.775, AJI 0.626 vs 0.553), with patient-level splits and exact reproduction.',
      'Diagnosed the dominant failure (merged nuclei) and ran a pre-registered, validation-only ablation. I documented the negative result (better AJI, worse counts) and deployed live ONNX CPU inference at parity with PyTorch.',
    ],
    image: pathovision,
    imageNote: 'Hosted demo: live inference on an official test image',
    code: null,
    codeNote: 'Repository private for now: walkthrough on request',
    live: 'https://pathovision-lac.vercel.app',
    liveNote: 'Research and educational use only; the first request after idle can take ~45 s',
  },
  revlytics: {
    title: 'Revlytics',
    tagline: 'Marketplace analytics where every KPI is computed three times',
    problem: 'Explain revenue, retention and delivery for 96,478 orders, with numbers that can be trusted and traced back to raw rows.',
    stack: ['Python / pandas', 'PostgreSQL', 'Power BI / DAX', 'SQL', 'SVG dashboard'],
    architecture: 'Raw Olist tables feed a pandas star schema and, separately, a PostgreSQL star schema rebuilt in SQL. Both feed a Power BI semantic model. A reconciliation script compares 38 KPIs across the three engines and fails on any mismatch.',
    hard: 'I freshly executed DAX by refreshing the model in Power BI Desktop\'s own engine, and built a leakage-safe daily ranking experiment. The model tied a one-line rule, so the rule is recommended.',
    evidence: [
      '38/38 KPIs match across pandas, PostgreSQL and freshly executed DAX (0 mismatches)',
      'Data-quality tests for grain, join fan-out, duplicate reviews and missing data; 6/6 KPIs traced to raw rows',
      'Experiment over 212 days: model P@10 0.806 vs oldest-first 0.525 (+0.28), tied with closest-promise (−0.009, CI −0.028 to +0.012)',
      'Live web dashboard: full-scope figures equal the reconciled KPIs, verified in a browser',
    ],
    bullets: [
      'Built an e-commerce analytics pipeline and BI review over 96,478 orders (pandas, PostgreSQL, DAX). All 38 dashboard KPIs reconcile across three separately written engines, with DAX freshly executed in Power BI\'s engine.',
      'Benchmarked a leakage-safe late-delivery ranking over 212 decision days. The model beat oldest-first triage by +0.28 precision@10 but tied a closest-promise rule, so I recommended the simpler rule.',
    ],
    image: revlytics,
    imageNote: 'Hosted web dashboard (web edition, not a hosted Power BI report)',
    code: 'https://github.com/DevPS326/Revlytics/tree/portfolio/revlytics-release',
    live: 'https://revlytics-one.vercel.app',
    liveNote: 'Filterable; computed in the browser from validated aggregates',
  },
};

export const roles = [
  { id: 'A1', resume: '/resume/A1_FullStack.pdf', label: 'A1 · Backend-focused full-stack', headline: 'Full-stack engineer who proves backend correctness under failure',
    summary: 'React and Node/NestJS products whose hardest parts (payments, inventory, uploads, workers) are tested by killing processes and racing users.',
    order: ['eventease', 'streamforge', 'resolvex', 'revlytics', 'pathovision'] },
  { id: 'A2', resume: '/resume/A2_Backend_SDE.pdf', label: 'A2 · Backend / SDE', headline: 'Backend engineer: durable workflows, idempotency and recovery',
    summary: 'Leases, fencing tokens, transactional outboxes and reconciliation, each backed by a measured failure scenario.',
    order: ['streamforge', 'eventease', 'resolvex', 'revlytics', 'pathovision'] },
  { id: 'B', resume: '/resume/B_FullStack_AI.pdf', label: 'B · Full-stack AI', headline: 'Full-stack AI engineer who evaluates before shipping an LLM',
    summary: 'A deterministic, explainable core with an LLM that must cite validated evidence, measured against baselines on frozen scenarios.',
    order: ['resolvex', 'streamforge', 'pathovision', 'eventease', 'revlytics'] },
  { id: 'C', resume: '/resume/C_Machine_Learning.pdf', label: 'C · ML engineer', headline: 'ML engineer focused on reproducible evaluation and honest results',
    summary: 'Patient-level splits, exact reproduction, failure taxonomies, pre-registered ablations and CPU serving at parity.',
    order: ['pathovision', 'resolvex', 'revlytics', 'streamforge', 'eventease'],
    extra: 'Open-source: two open pull requests to ML4SCI/GENIE (graph Laplacian normalisation, jet grouping), under review, not merged.' },
  { id: 'D', resume: '/resume/D_Analytics_Data.pdf', label: 'D · Analytics engineer / data analyst', headline: 'Analytics engineer whose numbers reconcile across engines',
    summary: 'pandas, SQL and DAX implementations of the same KPIs, grain tests, lineage to raw rows and a leakage-safe decision experiment.',
    order: ['revlytics', 'pathovision', 'resolvex', 'streamforge', 'eventease'] },
];
