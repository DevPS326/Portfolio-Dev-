// Everything the site says lives here. Every number is tied to a recorded run in the
// project's repository (docs/portfolio/, results/ or the hosted-check evidence); nothing
// here claims production traffic, users or revenue.
import eventease from '../assets/projects/eventease.jpg';
import streamforge from '../assets/projects/streamforge.jpg';
import resolvex from '../assets/projects/resolvex.jpg';
import pathovision from '../assets/projects/pathovision.jpg';
import revlytics from '../assets/projects/revlytics.jpg';

export const person = {
  first: 'Dev Pratap',
  last: 'Singh',
  tagLeft: 'Engineer · Breaks things on purpose',
  tagRight: 'IIT (ISM) Dhanbad · Class of 2027',
  rail: ['Backend systems', 'Applied ML', 'Data you can trace'],
  lede: 'I build software that keeps its promises when something goes wrong: payments that never double-sell, uploads that survive a dropped connection, numbers that reconcile.',
  email: '23je0300@iitism.ac.in',
  links: [
    { label: 'GitHub', href: 'https://github.com/DevPS326' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devpratapsingh300/' },
    { label: 'Codeforces', href: 'https://codeforces.com/profile/StackSurfer1e8' },
  ],
};

export const proof = [
  { value: '0', suffix: 'oversold', label: 'seats when 300 buyers raced for 100, across two API processes', source: 'EventEase' },
  { value: '7', suffix: 'crash points', label: 'where I killed the live API mid-checkout; every order recovered exactly once', source: 'EventEase' },
  { value: '5.35', suffix: 's', label: 'for a fresh worker to take over a killed video encode, published once', source: 'StreamForge' },
  { value: '38/38', suffix: 'KPIs', label: 'agree across pandas, PostgreSQL and freshly executed DAX', source: 'Revlytics' },
];

export const about = {
  headline: ['Working once is a demo.', 'Working when it breaks', 'is the job.'],
  body: [
    'I study Environmental Engineering at IIT (ISM) Dhanbad and learned software the way I still learn it: by building, then trying to break what I built.',
    'One question shapes my work: what does this system do at its worst moment? So I test that moment. I race hundreds of buyers for a hundred seats, kill workers in the middle of an encode, and cut a payment off halfway. A thing is done when the numbers say so, not when the demo looks right.',
    'In summer 2026 I took the same habit to Adani Natural Resources as a data and systems intern. I turned scattered operational Excel reports into a clean 34-parameter dataset and a risk-weighted scoring model, presented it to senior leadership, and came away with a pre-placement offer.',
  ],
  facts: [
    ['Degree', 'B.Tech, IIT (ISM) Dhanbad · May 2027'],
    ['Offer', 'Pre-placement offer · Adani Natural Resources'],
    ['Coding', 'Codeforces Specialist, peak 1564 · CodeChef 3★'],
    ['Contests', '6th place · Code Conquest, Concetto 2024'],
    ['Leadership', 'Technical Head · Society of Environmental Science & Engineering'],
  ],
};

export const disciplines = [
  {
    id: 'systems',
    label: 'Systems',
    line: 'Payments, uploads and background workers that recover from a crash, with tests that prove it.',
    projects: ['eventease', 'streamforge'],
  },
  {
    id: 'ml',
    label: 'ML & AI',
    line: 'Models judged on data they never saw, and AI that has to show its evidence before it speaks.',
    projects: ['pathovision', 'resolvex'],
  },
  {
    id: 'data',
    label: 'Data',
    line: 'Analytics where every number traces back to a raw row, computed three separate ways to be sure.',
    projects: ['revlytics'],
  },
];

export const projects = {
  eventease: {
    title: 'EventEase',
    kind: 'Event passes, payments & crowds',
    headline: 'Campus event passes that never oversell, even when the server dies mid-payment.',
    problem: 'An institute fest puts thousands of people on limited seats. Its own students should get first access, guests should still get passes, and the gates have to keep moving.',
    built: 'An event platform for IIT (ISM): student passes and early access for members, guest passes for everyone else, QR gate check-in with a live crowd board, and a concierge that matches events to your vibe and sets up bookings you confirm. Organizers draft whole events from a pasted announcement.',
    proof: 'I raced 300 buyers for 100 seats across two API processes: 100 held, 200 sold out, none oversold. Then I killed the API at seven points inside checkout and fulfilment. Every order resumed exactly once or gave its seats back.',
    stats: ['0 oversold', '7 crash points recovered', '315 backend tests'],
    stack: ['Node.js', 'Express', 'MongoDB transactions', 'React', 'Playwright'],
    image: eventease,
    live: 'https://devps326-eventease.vercel.app',
    extra: { label: 'Walkthrough', href: 'https://devps326-eventease.vercel.app/tour' },
    code: null,
    note: 'Payments are simulated. The free API takes up to a minute to wake.',
  },
  streamforge: {
    title: 'StreamForge',
    kind: 'Video upload, transcoding & streaming',
    headline: 'Video uploads that survive a dropped connection, and workers that survive being killed.',
    problem: 'Big uploads fail halfway. Transcoding workers crash. A careless retry publishes the same video twice, or a broken one.',
    built: 'A video platform with resumable multipart uploads to S3, FFmpeg workers fed by SQS, and private HLS playback that refuses anonymous viewers.',
    proof: 'An interrupted 1 GiB upload resumed by reusing 32 verified parts and matched the source SHA-256 byte for byte. A worker killed mid-encode was replaced in 5.35 seconds, and the video was still published exactly once.',
    stats: ['1 GiB resumed, byte-exact', '5.35 s takeover', 'Live: upload → HLS in 22 s'],
    stack: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL', 'S3', 'SQS', 'FFmpeg'],
    image: streamforge,
    live: 'https://stream-forge-flame.vercel.app/demo',
    code: 'https://github.com/DevPS326/StreamForge/tree/portfolio/streamforge-release',
    note: 'Free tier: 480p output, 20 MiB and 45 s per upload.',
  },
  resolvex: {
    title: 'ResolveX',
    kind: 'Explainable practice coach',
    headline: 'A Codeforces coach that has to prove every recommendation it makes.',
    problem: 'Practice recommenders sound confident and are often wrong about why they picked something.',
    built: 'A training platform that reads a public Codeforces history, estimates skill per topic and plans practice, with a checkable reason behind every pick.',
    proof: 'On 50 frozen test users with planted weak topics: every plan valid, zero unsupported claims across 398 stated reasons. A local LLM planner reached 86% topic coverage but only 82% usable plans at about 102 seconds each, so it stays out of the recommendation path.',
    stats: ['100% valid plans', '0 / 398 unsupported claims', 'LLM evaluated, then fenced'],
    stack: ['React', 'Express', 'MongoDB', 'Ollama', 'Jest', 'Playwright'],
    image: resolvex,
    live: 'https://resolvex-eight.vercel.app',
    code: null,
    note: '“Try the demo, no sign-up” opens a 24-hour guest workspace.',
  },
  pathovision: {
    title: 'PathoVision',
    kind: 'Medical image segmentation',
    headline: 'Counting cell nuclei, and being honest about exactly where the model fails.',
    problem: 'Medical imaging results are easy to overstate. Test leakage and hand-picked samples hide the failures that matter.',
    built: 'A U-Net and watershed pipeline that segments and counts nuclei in H&E tissue images, with patient-level splits, exact reproduction and live CPU inference through ONNX.',
    proof: 'On the untouched MoNuSeg test set it beats a classical baseline on every metric (Dice 0.818 vs 0.775). A pre-registered fix improved one score but worsened counting on all 14 test images, so I kept the original and published the negative result.',
    stats: ['Dice 0.818 on held-out test', '21 / 21 exact reproduction', 'ONNX = PyTorch to 2.2×10⁻⁶'],
    stack: ['PyTorch', 'U-Net', 'scikit-image', 'ONNX Runtime', 'Vercel Python'],
    image: pathovision,
    live: 'https://pathovision-lac.vercel.app',
    code: null,
    note: 'Research and educational use only.',
  },
  revlytics: {
    title: 'Revlytics',
    kind: 'Analytics you can audit',
    headline: 'Marketplace numbers you can trace back to a single raw row.',
    problem: 'Dashboards disagree with each other, and nobody can say which number is right.',
    built: 'An analytics pipeline over 96,478 Olist orders with every KPI written three times, in pandas, PostgreSQL and DAX, plus a filterable web dashboard.',
    proof: 'All 38 KPIs match across the three engines, with the DAX freshly executed in Power BI’s own engine. A leakage-safe experiment showed my model tied a one-line rule, so I recommended the rule.',
    stats: ['38 / 38 KPIs reconcile', '96,478 orders', 'Model tied a rule: rule shipped'],
    stack: ['Python', 'pandas', 'PostgreSQL', 'Power BI / DAX', 'SQL'],
    image: revlytics,
    live: 'https://revlytics-one.vercel.app',
    code: 'https://github.com/DevPS326/Revlytics/tree/portfolio/revlytics-release',
    note: 'A web edition of the analysis, not a hosted Power BI report.',
  },
};

export const method = [
  {
    title: 'Break it on purpose.',
    body: 'If a system can fail halfway, I make it fail halfway: kill the process, race the users, drop the connection. Then I fix what broke and keep the test, so it can never quietly break again.',
    seen: ['EventEase', 'StreamForge'],
  },
  {
    title: 'Measure before claiming.',
    body: 'Every number I quote comes from a recorded run: frozen test sets, exact reproductions, reconciliations that fail on a single mismatch. If I can’t measure it, I don’t say it.',
    seen: ['PathoVision', 'Revlytics'],
  },
  {
    title: 'Ship the simpler thing when it wins.',
    body: 'My LLM planner lost to a deterministic engine. My model tied a one-line rule. My clever fix made counting worse. In the field, linear regression matched nine fancier models. Each time, the simpler option shipped, and I wrote down why.',
    seen: ['ResolveX', 'Revlytics', 'PathoVision', 'Sensor study'],
  },
];

export const journey = [
  { when: '2023', title: 'Started at IIT (ISM) Dhanbad.', body: 'B.Tech in Environmental Engineering, and a growing habit of building software on the side.' },
  { when: '2024', title: '6th at Code Conquest, Concetto.', body: 'Competitive programming became a weekly practice: Codeforces Specialist (peak 1564) and CodeChef 3-star.' },
  { when: 'Winter 2026', title: 'Calibrating low-cost air sensors in the field.', body: 'Aligned PM sensor readings to gravimetric reference windows (73 PM2.5 and 25 PM10 pairs) and compared nine models with forward-chaining validation. Plain linear regression held up; the complex models gave no consistent benefit.' },
  { when: 'Summer 2026', title: 'Data & systems intern, Adani Natural Resources.', body: 'Cleaned heterogeneous operational reports into a 34-parameter dataset, built risk-weighted scoring and deviation flags, presented to senior leadership. Earned a pre-placement offer.' },
  { when: 'Nov 2026', title: 'Five projects, each tested to failure.', body: 'Shipped with live demos and recorded evidence. Opened pull requests #26 and #27 to ML4SCI/GENIE (per-jet particle grouping, degenerate Laplacians); both are open and under review.' },
  { when: 'May 2027', title: 'Graduating.', body: 'Open to conversations about backend, full-stack and applied-ML work.' },
];

export const resume = '/Dev_Pratap_Singh_Resume.pdf';

// Focus lenses reorder the selected work for the role you are hiring for.
export const lenses = [
  { id: 'all', label: 'Everything', order: ['eventease', 'streamforge', 'resolvex', 'pathovision', 'revlytics'] },
  { id: 'A1', label: 'Full-stack', pitch: 'React and Node/NestJS products whose hardest parts are tested by killing processes and racing users.', order: ['eventease', 'streamforge', 'resolvex', 'revlytics', 'pathovision'] },
  { id: 'A2', label: 'Backend / SDE', pitch: 'Leases, fencing tokens, outboxes and reconciliation, each backed by a measured failure.', order: ['streamforge', 'eventease', 'resolvex', 'revlytics', 'pathovision'] },
  { id: 'B', label: 'Full-stack AI', pitch: 'A deterministic core, and an LLM that has to cite validated evidence and beat a baseline first.', order: ['resolvex', 'streamforge', 'pathovision', 'eventease', 'revlytics'] },
  { id: 'C', label: 'Machine learning', pitch: 'Patient-level splits, exact reproduction, failure taxonomies and pre-registered ablations.', order: ['pathovision', 'resolvex', 'revlytics', 'streamforge', 'eventease'] },
  { id: 'D', label: 'Analytics', pitch: 'The same KPIs in pandas, SQL and DAX, reconciled to the row, plus a leakage-safe experiment.', order: ['revlytics', 'pathovision', 'resolvex', 'streamforge', 'eventease'] },
];
