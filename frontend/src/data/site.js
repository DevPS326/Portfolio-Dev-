// Everything the site says lives here. Every number is tied to a recorded run in the
// project's repository (docs/portfolio/, results/ or the hosted-check evidence); nothing
// here claims production traffic, users or revenue.
import proofrun from '../assets/projects/proofrun.jpg';
import eventease from '../assets/projects/eventease.jpg';
import streamforge from '../assets/projects/streamforge.jpg';
import resolvex from '../assets/projects/resolvex.jpg';
import mineChange from '../assets/projects/mine-change-detection.jpg';
import pathovision from '../assets/projects/pathovision.jpg';
import revlytics from '../assets/projects/revlytics.jpg';

export const person = {
  first: 'Dev Pratap',
  last: 'Singh',
  tagLeft: 'Engineer · Breaks things on purpose',
  tagRight: 'IIT (ISM) Dhanbad · Class of 2027',
  rail: ['Backend systems', 'Applied ML', 'Data you can trace'],
  lede: 'I build software that keeps its promises when something goes wrong: payments tested against overselling, uploads that recover from dropped connections, and numbers that reconcile.',
  email: 'devpratapsingh8902@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/DevPS326' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devpratapsingh300/' },
    { label: 'Codeforces', href: 'https://codeforces.com/profile/StackSurfer1e8' },
    { label: 'CodeChef', href: 'https://www.codechef.com/users/stacksurfer' },
    { label: 'Kaggle', href: 'https://www.kaggle.com/devpratapsingh326' },
  ],
};

export const proof = [
  { value: '0', suffix: 'oversold', label: 'seats in local tests: 300 attempts for 100 seats, across two API processes', source: 'EventEase' },
  { value: '7', suffix: 'crash points', label: 'where I killed the live API mid-checkout; every order recovered exactly once', source: 'EventEase' },
  { value: '5.35', suffix: 's', label: 'for a fresh worker to take over a killed video encode, published once', source: 'StreamForge' },
  { value: '0.69', suffix: 'F1', label: 'on the official 30-mine test split, versus 0.32 for the best tested baseline', source: 'Mine Change Detection' },
];

export const about = {
  headline: ['Working once is a demo.', 'Working when it breaks', 'is the job.'],
  body: [
    'I study Environmental Engineering at IIT (ISM) Dhanbad and learned software the way I still learn it: by building, then trying to break what I built.',
    'One question shapes my work: what does this system do at its worst moment? So I test that moment. I race hundreds of buyers for a hundred seats, kill workers in the middle of an encode, and cut a payment off halfway. A thing is done when the numbers say so, not when the demo looks right.',
    'In summer 2026 I took the same habit to Adani Natural Resources as a data and systems intern. I turned scattered operational Excel reports into a clean 34-parameter dataset and a risk-weighted scoring model, presented it to senior leadership, and came away with a pre-placement offer.',
  ],
  facts: [
    ['Degree', 'B.Tech in Environmental Engineering · IIT (ISM) Dhanbad · Expected May 2027'],
    ['CGPA', '7.23/10'],
    ['Schooling', 'CBSE Class XII (2022): 93.0% · Class X (2020): 96.8%'],
    ['Relevant coursework', 'Data Structures and Algorithms, Computer Networks, Machine Learning and Artificial Intelligence, Data Mining, Probability and Statistics, Process Data Analytics'],
    ['Offer', 'Pre-placement offer · Adani Natural Resources'],
    ['Coding', 'Codeforces Specialist, peak 1564 · CodeChef 3★'],
    ['Contests', '6th · Code Conquest; top 5 of 418 · Mathalon, Concetto 2024'],
    ['Leadership', 'Technical Head · Society of Environmental Science & Engineering'],
  ],
};

export const technicalSkills = [
  ['Languages', 'TypeScript, JavaScript, Python, C++, SQL'],
  ['Web & APIs', 'React, Next.js, Node.js, Express, NestJS, REST APIs'],
  ['Data & infrastructure', 'PostgreSQL, MongoDB, caching, object storage, job queues, Docker'],
  ['LLM engineering', 'Structured outputs, evidence grounding, model evaluation, deterministic fallbacks'],
  ['Testing & delivery', 'Jest, Playwright, fault injection, GitHub Actions'],
];

export const disciplines = [
  {
    id: 'systems',
    label: 'Systems',
    line: 'Payments, uploads and background workers that recover from a crash, with tests that prove it.',
    projects: ['streamforge', 'eventease'],
  },
  {
    id: 'ml',
    label: 'ML & AI',
    line: 'Model evaluation on held-out splits, and AI that has to show its evidence before it speaks.',
    projects: ['proofrun', 'mine-change-detection', 'pathovision'],
    experience: 'resolvex',
  },
  {
    id: 'data',
    label: 'Data',
    line: 'Analytics where every number traces back to a raw row, computed three separate ways to be sure.',
    projects: ['revlytics'],
  },
];

export const projects = {
  proofrun: {
    title: 'ProofRun',
    kind: 'Developer tools · Coding agents',
    headline: 'What evidence should a coding agent show before it calls a bug fixed?',
    problem: 'A plausible patch can leave the original bug in place. A passing test tells little if the agent also changed the test.',
    built: 'Built a TypeScript CLI that runs repairs in isolated Docker workspaces. It freezes a failing reproduction, reruns it against the patch, checks existing tests and records a replayable journal.',
    proof: 'Replay the recorded Docker run to inspect the failing test, the edit and the passing checks. A separate evaluator uses hidden tests to score repairs independently of the agent’s completion claim.',
    stats: ['Frozen reproduction', 'Protected tests', 'Replayable runs'],
    stack: ['TypeScript', 'Node.js', 'Docker', 'GitHub Actions'],
    image: proofrun,
    live: 'https://proofrun-one.vercel.app/',
    code: 'https://github.com/DevPS326/proofrun',
    extra: { label: 'Run locally', href: 'https://github.com/DevPS326/proofrun#start-in-five-minutes' },
    note: 'The dashboard replays recorded runs. The published baseline does not establish a higher solve rate.',
  },
  eventease: {
    title: 'EventEase',
    kind: 'Event passes, payments & crowds',
    headline: 'Campus event passes tested against overselling, even during checkout failures.',
    problem: 'An institute fest puts thousands of people on limited seats. Its own students should get first access, guests should still get passes, and the gates have to keep moving.',
    built: 'An event platform for IIT (ISM): student passes and early access for members, guest passes for everyone else, QR gate check-in with a live crowd board, and a concierge that matches events to your vibe and sets up bookings you confirm. Organizers draft whole events from a pasted announcement.',
    proof: 'Local 1- and 2-process tests issued 100 holds and 200 sold-out replies across 300 attempts, with zero oversells. I also tested 10 crash scenarios at seven API checkpoints and reconciled duplicate, delayed and retried payment confirmations.',
    stats: ['0 oversells in local tests', '300 attempts / 100 seats', '10 crash scenarios'],
    stack: ['Node.js', 'Express', 'MongoDB transactions', 'React', 'Razorpay', 'Playwright'],
    image: eventease,
    live: 'https://devps326-eventease.vercel.app',
    extra: { label: 'Walkthrough', href: 'https://devps326-eventease.vercel.app/tour' },
    code: 'https://github.com/DevPS326/EVENT-EASE/tree/portfolio/eventease-correctness',
    note: 'Payments are simulated. The free API takes up to a minute to wake.',
  },
  streamforge: {
    title: 'StreamForge',
    kind: 'Video upload, transcoding & streaming',
    headline: 'Video uploads that survive a dropped connection, and workers that survive being killed.',
    problem: 'Big uploads fail halfway. Transcoding workers crash. A careless retry publishes the same video twice, or a broken one.',
    built: 'A video platform with resumable multipart uploads to S3, FFmpeg workers fed by SQS, and private HLS playback that refuses anonymous viewers.',
    proof: 'In a local recovery test, an interrupted 1 GiB upload resumed in a new process, reused 32 verified parts, avoided 256 MiB of retransmission and matched the source SHA-256. A killed encode worker was replaced in 5.35 seconds, with one publication.',
    stats: ['1 GiB resumed, byte-exact', '5.35 s takeover', 'Live: upload → HLS in 22 s'],
    stack: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL', 'S3', 'SQS', 'FFmpeg'],
    image: streamforge,
    live: 'https://stream-forge-flame.vercel.app/demo',
    code: 'https://github.com/DevPS326/StreamForge/tree/portfolio/streamforge-release',
    note: 'Free tier: 480p output, 20 MiB and 45 s per upload.',
  },
  'mine-change-detection': {
    title: 'Mine Change Detection',
    kind: 'Satellite imagery · Land-change segmentation',
    headline: 'Detecting mining-related land change from pairs of satellite images.',
    problem: 'Environmental inspections need a defensible way to identify places that may have changed between satellite observations.',
    built: 'Trained a Siamese U-Net with a shared ResNet-34 encoder in PyTorch. Run the ONNX model in your browser to overlay predicted changes on the newer image, or serve it locally with FastAPI.',
    proof: 'The original run achieved pooled change-class F1 of 0.6862 versus 0.3222 for the best tested baseline on the official 30-mine test split (19,355 patches). The trained ONNX model was checked through the local API on six validation examples.',
    stats: ['0.69 F1', '0.32 best baseline F1', '30-mine official test split'],
    stack: ['Python', 'PyTorch', 'ResNet-34', 'Siamese U-Net', 'ONNX', 'FastAPI'],
    image: mineChange,
    live: 'https://mine-change-detection.vercel.app/',
    code: 'https://github.com/DevPS326/mine-change-detection',
    extra: { label: 'Model & local demo', href: 'https://github.com/DevPS326/mine-change-detection#run-the-demo-locally-cpu' },
    note: 'Research prototype. The original test split audit found one test patch sharing exact image hashes with training; the score has not been recomputed after deduplication. Predictions do not establish regulatory or environmental conclusions.',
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
    code: 'https://github.com/DevPS326/PathoVision/tree/portfolio/pathovision-release',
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

export const experience = [
  {
    id: 'resolvex',
    organization: 'ResolveX',
    role: 'Founder & Software Engineer',
    qualifier: 'Independent product',
    period: '2026 – Present',
    summary: 'Own product design and engineering for a Codeforces training platform built with React, Node.js and MongoDB.',
    details: [
      'Built topic diagnostics and weekly practice plans using public Codeforces submission history and problem metadata.',
      'Implemented checkpointed incremental sync, MongoDB job leases, shared API rate limiting and deduplication.',
      'Built an evidence-grounded AI-assisted coach with validated evidence IDs and deterministic fallbacks. Kept recommendations deterministic after a local LLM made unsupported claims in 9 of 50 synthetic scenarios.',
    ],
    proof: 'In the frozen synthetic evaluation, all 50 deterministic plans were valid, with zero unsupported claims across 398 stated reasons. This measures offline plan validity, not user or learning outcomes.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Codeforces API', 'Ollama'],
    image: resolvex,
    links: [
      { label: 'Live product', href: 'https://resolvex-eight.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/DevPS326/ResolveX/tree/portfolio/resolvex-release' },
    ],
  },
  {
    id: 'adani',
    organization: 'Adani Natural Resources',
    role: 'Data & Systems Intern',
    qualifier: 'Parsa, Chhattisgarh',
    period: 'May 2026 – Jul 2026',
    summary: 'Built a Python pipeline to standardize operational Excel records into a 34-parameter benchmarking dataset.',
    details: [
      'Applied risk-weighted scoring to flag deviations and prioritize corrective actions for review.',
      'Presented recommendations to senior leadership and earned a pre-placement offer.',
    ],
    stack: ['Python', 'Excel', 'Data processing', 'Scoring rules'],
    links: [{ label: 'Certificate', href: 'https://drive.google.com/file/d/1_DWrAdYyCEOX73NgA73i-XbLRdIzZo9_/view?usp=sharing' }],
  },
  {
    id: 'voke',
    organization: 'Voke AI',
    role: 'Full Stack Development Intern',
    qualifier: 'Neurastone Technologies Pvt. Ltd.',
    period: 'Nov 2025 – Dec 2025',
    summary: 'Integrated a coding sandbox for Python, Java, C++ and TypeScript into real-time technical interview workflows.',
    details: [
      'Developed frontend features and backend API integrations supporting code execution and candidate assessment.',
      'Contributed to adaptive AI interviewing, automated code evaluation, complexity estimation, testing and debugging.',
    ],
    stack: ['Full-stack development', 'Backend APIs', 'Code execution', 'Testing'],
    links: [{ label: 'Certificate', href: 'https://drive.google.com/file/d/1eHzNxcTXIo3Cv742hEoWkitqLmcAiVJX/view?usp=sharing' }],
  },
];

export const additionalProjects = ['pathovision', 'revlytics'];

export const method = [
  {
    title: 'Break it on purpose.',
    body: 'If a system can fail halfway, I make it fail halfway: kill the process, race the users, drop the connection. Then I fix what broke and keep the test, so it can never quietly break again.',
    seen: ['EventEase', 'StreamForge'],
  },
  {
    title: 'Measure before claiming.',
    body: 'Every number I quote comes from a recorded run: frozen test sets, exact reproductions, reconciliations that fail on a single mismatch. If I can’t measure it, I don’t say it.',
    seen: ['Mine Change Detection', 'Revlytics', 'PathoVision'],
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
  { when: 'Nov–Dec 2025', title: 'Full Stack Development Intern at Voke AI.', body: 'Integrated a four-language coding sandbox and contributed to real-time interview workflows.' },
  { when: 'Winter 2026', title: 'Calibrating low-cost air sensors in the field.', body: 'Aligned PM sensor readings to gravimetric reference windows (73 PM2.5 and 25 PM10 pairs) and compared nine models with forward-chaining validation. Plain linear regression held up; the complex models gave no consistent benefit.' },
  { when: 'Summer 2026', title: 'Data & systems intern, Adani Natural Resources.', body: 'Cleaned heterogeneous operational reports into a 34-parameter dataset, built risk-weighted scoring and deviation flags, presented to senior leadership. Earned a pre-placement offer.' },
  { when: '2026', title: 'Building ResolveX as an independent product.', body: 'Own product and backend engineering, Codeforces integration, deterministic recommendations and an evidence-grounded AI coach.' },
  { when: '2026', title: 'Contributing to open-source scientific ML.', body: 'Proposed fixes in ML4SCI/GENIE PR #26 for per-jet particle grouping and angular offsets, and PR #27 for degenerate Laplacians in Chebyshev preprocessing.', links: [{ label: 'PR #26', href: 'https://github.com/ML4SCI/GENIE/pull/26' }, { label: 'PR #27', href: 'https://github.com/ML4SCI/GENIE/pull/27' }] },
  { when: 'Dec 2026', title: 'ProofRun.', body: 'Built a coding-agent CLI with protected tests, Docker isolation and a public evidence replay.' },
  { when: 'Dec 2026', title: 'Mine Change Detection.', body: 'Trained a Siamese U-Net with ResNet-34 and released browser and local inference demos. Official split scores are 0.69 F1 versus 0.32 for the best tested baseline.' },
  { when: 'Expected May 2027', title: 'Graduating.', body: 'Open to conversations about backend, full-stack and applied-ML work.' },
];

export const resume = '/Dev_Pratap_Singh_Resume.pdf';

// Focus lenses reorder the selected work for the role you are hiring for.
export const lenses = [
  { id: 'all', label: 'Everything', order: ['streamforge', 'eventease', 'mine-change-detection', 'proofrun'] },
  { id: 'A1', label: 'Full-stack', pitch: 'End-to-end products with transactional correctness and recoverable workers.', order: ['eventease', 'streamforge', 'mine-change-detection', 'proofrun'] },
  { id: 'A2', label: 'Backend / SDE', pitch: 'Leases, outboxes, resumable transfers and payment reconciliation, backed by measured tests.', order: ['streamforge', 'eventease', 'mine-change-detection', 'proofrun'] },
  { id: 'B', label: 'Full-stack AI', pitch: 'My independent product ResolveX uses a deterministic core and AI-assisted coaching that cites validated evidence.', related: { label: 'ResolveX experience', href: '#experience-resolvex' }, order: ['proofrun', 'streamforge', 'eventease', 'mine-change-detection'] },
  { id: 'C', label: 'Machine learning', pitch: 'Change segmentation, held-out evaluation, baseline comparisons and browser ONNX inference.', related: { label: 'PathoVision (additional work)', href: '#project-pathovision' }, order: ['mine-change-detection', 'streamforge', 'eventease', 'proofrun'] },
  { id: 'D', label: 'Analytics', pitch: 'Traceable operational data, comparative benchmarks and reconciled KPIs.', related: { label: 'Revlytics (additional work)', href: '#project-revlytics' }, order: ['mine-change-detection', 'eventease', 'streamforge', 'proofrun'] },
];
