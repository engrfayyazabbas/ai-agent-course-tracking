const CHECK_SVG = '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8.5L6.2 11.5L13 4.5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CHEVRON_SVG = '<svg class="chevron" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const TYPE_LABEL = {
  article: 'READ',
  video: 'WATCH',
  course: 'COURSE',
  interactive: 'PRACTICE',
  docs: 'DOCS',
  template: 'TEMPLATE'
};

const CURRICULUM = [
  {
    id: 'phase0',
    number: '00',
    color: '#F59E0B',
    colorLight: '#D97706',
    title: 'Python Foundations for Production Code',
    blurb: "You already know OOP, NumPy/pandas, and basic SQL. This phase is what turns code that runs on your machine into code that runs unattended on someone else's.",
    items: [
      {
        id: 'p0-exceptions',
        label: 'Exception handling done properly',
        note: 'try/except with specific exception types and custom exceptions — not bare except blocks that quietly swallow errors.',
        resources: [
          { title: 'Python Exceptions: An Introduction', site: 'Real Python', url: 'https://realpython.com/python-exceptions/', type: 'article' },
          { title: 'User-Defined Exceptions in Python', site: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/user-defined-exceptions-python-examples/', type: 'article' }
        ]
      },
      {
        id: 'p0-env',
        label: 'Environment variables & secrets',
        note: '.env files and python-dotenv — the goal is never letting a key end up in a client inbox or a public repo.',
        resources: [
          { title: 'python-dotenv', site: 'GitHub — official', url: 'https://github.com/theskumar/python-dotenv', type: 'docs' },
          { title: 'Read Environment Variables with Python dotenv', site: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/python/read-environment-variables-with-python-dotenv/', type: 'article' }
        ]
      },
      {
        id: 'p0-git',
        label: 'Git fundamentals',
        note: 'Commits, branches, .gitignore (keeps secrets out of version control), and a private repo per client project.',
        resources: [
          { title: 'Git & GitHub Crash Course (1 hr)', site: 'freeCodeCamp — YouTube', url: 'https://www.freecodecamp.org/news/git-and-github-crash-course-for-beginners/', type: 'video' },
          { title: 'GitHub Skills', site: 'GitHub — official, interactive', url: 'https://skills.github.com', type: 'interactive' },
          { title: 'Learn Git Branching', site: 'interactive sandbox', url: 'https://learngitbranching.js.org/', type: 'interactive' }
        ]
      },
      {
        id: 'p0-pytest',
        label: 'Basic testing with pytest',
        note: 'Writing a test for a function — untested extraction logic is the #1 source of silent failures in this kind of system.',
        resources: [
          { title: 'pytest Tutorial: Effective Python Testing', site: 'Real Python', url: 'https://realpython.com/pytest-python-testing/', type: 'article' },
          { title: 'Getting Started With Testing in Python', site: 'Real Python', url: 'https://realpython.com/python-testing/', type: 'article' }
        ]
      }
    ]
  },
  {
    id: 'phase1',
    number: '01',
    color: '#FBBF24',
    colorLight: '#B45309',
    title: 'Production-Grade LLM & Agent Engineering',
    blurb: 'Structured outputs, agentic loops, evaluation sets, and knowing when the model is confidently wrong — the gap between a demo prompt and a system a business depends on.',
    items: [
      {
        id: 'p1-structured',
        label: 'Structured outputs & function calling',
        note: 'Strict schemas the model must follow, plus handling the cases where it doesn’t comply.',
        resources: [
          { title: 'Structured Outputs — official guide', site: 'OpenAI docs', url: 'https://developers.openai.com/api/docs/guides/structured-outputs', type: 'docs' },
          { title: 'Tool Use — official guide', site: 'Anthropic docs', url: 'https://docs.claude.com/en/docs/build-with-claude/tool-use', type: 'docs' }
        ]
      },
      {
        id: 'p1-agentic',
        label: 'Agentic loops',
        note: 'Multi-step flows where the model decides which action to take next, rather than a single prompt-response.',
        resources: [
          { title: 'Building Effective AI Agents', site: 'Anthropic Engineering', url: 'https://www.anthropic.com/engineering/building-effective-agents', type: 'article' }
        ]
      },
      {
        id: 'p1-eval',
        label: 'Prompt evaluation',
        note: 'A small test set of realistic and messy inputs, so a prompt change can be checked against what already worked.',
        resources: [
          { title: 'Evaluating AI Agents', site: 'DeepLearning.AI — free course', url: 'https://www.deeplearning.ai/courses/evaluating-ai-agents', type: 'course' },
          { title: 'Automated Testing for LLMOps', site: 'DeepLearning.AI — free course', url: 'https://learn.deeplearning.ai/courses/automated-testing-llmops/', type: 'course' }
        ]
      },
      {
        id: 'p1-failure',
        label: 'Failure-mode handling',
        note: 'Confidence checks and "flag for human review" fallbacks, instead of a bad extraction going straight into a client quote.',
        resources: [
          { title: 'Improving Accuracy of LLM Applications', site: 'DeepLearning.AI — free course', url: 'https://www.deeplearning.ai/short-courses/improving-accuracy-of-llm-applications/', type: 'course' }
        ]
      },
      {
        id: 'p1-cost',
        label: 'Cost control',
        note: 'Token usage awareness, caching repeated calls, and avoiding runaway API costs on a client’s account.',
        resources: [
          { title: 'Prompt Caching — official guide', site: 'Anthropic docs', url: 'https://docs.claude.com/en/docs/build-with-claude/prompt-caching', type: 'docs' }
        ]
      }
    ]
  },
  {
    id: 'phase2',
    number: '02',
    color: '#FB923C',
    colorLight: '#C2410C',
    title: 'Backend Architecture Beyond No-Code',
    blurb: 'No-code is great for gluing services together and demoing fast. Custom logic that needs real testing usually needs actual code — and a way to split responsibility between the two.',
    items: [
      {
        id: 'p2-fastapi',
        label: 'FastAPI (or Flask) fundamentals',
        note: 'Building your own small API — a webhook receiver, an internal endpoint the automation calls.',
        resources: [
          { title: 'Official FastAPI Tutorial', site: 'fastapi.tiangolo.com', url: 'https://fastapi.tiangolo.com/tutorial/', type: 'docs' },
          { title: 'Get Started With FastAPI', site: 'Real Python', url: 'https://realpython.com/get-started-with-fastapi/', type: 'article' }
        ]
      },
      {
        id: 'p2-hybrid',
        label: 'Hybrid architecture: n8n + custom backend',
        note: 'When no-code isn’t enough — n8n for orchestration and triggers, a custom backend for logic that needs testing and versioning.',
        resources: [
          { title: 'n8n Level 1 Course (free, ~2 hrs)', site: 'n8n docs — official', url: 'https://docs.n8n.io/courses/level-one/', type: 'interactive' },
          { title: 'Build Production-Grade AI Agents with n8n (4 hrs)', site: 'freeCodeCamp — YouTube', url: 'https://www.freecodecamp.org/news/learn-n8n-to-design-develop-and-deploy-production-grade-ai-agents/', type: 'video' }
        ]
      },
      {
        id: 'p2-async',
        label: 'Async basics (asyncio)',
        note: 'Automations spend most of their time waiting on external APIs — understanding async avoids building something needlessly slow.',
        resources: [
          { title: "Python's asyncio: A Hands-On Walkthrough", site: 'Real Python', url: 'https://realpython.com/async-io-python/', type: 'article' }
        ]
      }
    ]
  },
  {
    id: 'phase3',
    number: '03',
    color: '#F87171',
    colorLight: '#DC2626',
    title: 'Real Data Layer',
    blurb: 'Google Sheets is fine for a pilot. Concurrent access, history, and relationships between orders, customers, and inventory need an actual database.',
    items: [
      {
        id: 'p3-postgres',
        label: 'Postgres via Supabase',
        note: 'Schema design for orders, RFQs, inventory, and vendor records, plus the friendly UI and auth Supabase gives you for free.',
        resources: [
          { title: 'Getting Started', site: 'Supabase docs — official', url: 'https://supabase.com/docs/guides/getting-started', type: 'docs' },
          { title: 'Intro to Postgres (free video series, 39 videos)', site: 'Database School', url: 'https://www.databaseschool.com/series/intro-to-postgres', type: 'course' }
        ]
      },
      {
        id: 'p3-sql',
        label: 'SQL beyond basics — joins, indexes, transactions',
        note: 'Why a client’s system slows down after 6 months without indexes, and why "partial update" bugs happen without transactions.',
        resources: [
          { title: 'SQLBolt — interactive lessons', site: 'sqlbolt.com', url: 'https://sqlbolt.com/', type: 'interactive' },
          { title: 'PGExercises — Postgres-specific practice', site: 'pgexercises.com', url: 'https://pgexercises.com/', type: 'interactive' },
          { title: 'Managing Indexes in Postgres', site: 'Supabase docs', url: 'https://supabase.com/docs/guides/database/postgres/indexes', type: 'docs' }
        ]
      },
      {
        id: 'p3-validation',
        label: 'Data validation',
        note: 'Rejecting or flagging malformed input before it corrupts downstream data — an impossible quantity shouldn’t silently become a bad quote.',
        resources: [
          { title: 'Pydantic', site: 'GitHub — official', url: 'https://github.com/pydantic/pydantic', type: 'docs' },
          { title: 'Pydantic Tutorial: Data Validation in Python Made Simple', site: 'KDnuggets', url: 'https://www.kdnuggets.com/pydantic-tutorial-data-validation-in-python-made-simple', type: 'article' }
        ]
      }
    ]
  },
  {
    id: 'phase4',
    number: '04',
    color: '#F472B6',
    colorLight: '#BE185D',
    title: 'Integrations, Done Reliably',
    blurb: "Real-world emails are messy, PDFs are sometimes scanned, and every shop already has its own CSV exports and QuickBooks quirks. Read what's there — don't replace it.",
    items: [
      {
        id: 'p4-email',
        label: 'Email done properly',
        note: 'Robust parsing of real-world messy emails, attachment handling, and thread tracking — not just "trigger on new email."',
        resources: [
          { title: 'How to Read Emails in Python (IMAP)', site: 'thepythoncode.com', url: 'https://thepythoncode.com/article/reading-emails-in-python', type: 'article' }
        ]
      },
      {
        id: 'p4-docs',
        label: 'Document handling — PDFs, OCR, spreadsheets',
        note: 'Scanned or image PDFs need OCR (Tesseract or a vision-capable LLM call) alongside regular text extraction.',
        resources: [
          { title: 'Using Tesseract OCR with Python', site: 'PyImageSearch', url: 'https://pyimagesearch.com/2017/07/10/using-tesseract-ocr-python/', type: 'article' },
          { title: 'A Comprehensive Tutorial on OCR With Pytesseract', site: 'DataCamp', url: 'https://www.datacamp.com/tutorial/optical-character-recognition-ocr-in-python-with-pytesseract', type: 'article' }
        ]
      },
      {
        id: 'p4-mfg',
        label: 'Manufacturing-adjacent systems — QuickBooks, ERPs, CSV exports',
        note: 'No single course covers this — it’s mostly reading each shop’s export format as you meet it. pandas’ I/O tools cover most of the ground.',
        resources: [
          { title: 'pandas I/O tools reference', site: 'pandas docs — official', url: 'https://pandas.pydata.org/docs/user_guide/io.html', type: 'docs' }
        ]
      },
      {
        id: 'p4-webhook',
        label: 'Webhooks with verification',
        note: 'Validating webhook signatures (HMAC) so you’re not building a receiver anyone can spoof.',
        resources: [
          { title: 'Validate a GitHub Webhook Signature in Python', site: 'GitHub Gist', url: 'https://gist.github.com/andrewfraley/0229f59a11d76373f11b5d9d8c6809bc', type: 'article' }
        ]
      }
    ]
  },
  {
    id: 'phase5',
    number: '05',
    color: '#C084FC',
    colorLight: '#7E22CE',
    title: 'Reliability & Observability',
    blurb: 'This is what actually separates a real system from a demo. Most people skip it entirely.',
    items: [
      {
        id: 'p5-retry',
        label: 'Retries with backoff',
        note: 'External APIs fail sometimes — a system that gives up (or silently does nothing) on the first failure isn’t production-ready.',
        resources: [
          { title: 'tenacity', site: 'GitHub — official', url: 'https://github.com/jd/tenacity', type: 'docs' },
          { title: 'How to Implement Retry Logic with Exponential Backoff', site: 'oneuptime.com', url: 'https://oneuptime.com/blog/post/2025-01-06-python-retry-exponential-backoff/view', type: 'article' }
        ]
      },
      {
        id: 'p5-logging',
        label: 'Structured logging',
        note: 'So when a client says "it didn’t send the reorder email yesterday," you can find out why in five minutes instead of guessing.',
        resources: [
          { title: 'structlog', site: 'structlog.org — official docs', url: 'https://www.structlog.org/en/stable/', type: 'docs' }
        ]
      },
      {
        id: 'p5-monitor',
        label: 'Monitoring & alerting',
        note: 'Even a simple daily health-check email tells you when a workflow has failed before the client notices.',
        resources: [
          { title: 'UptimeRobot — free tier', site: 'uptimerobot.com', url: 'https://uptimerobot.com/', type: 'docs' }
        ]
      },
      {
        id: 'p5-testing',
        label: 'Testing the critical path',
        note: 'Prioritize tests for the parts most likely to break silently — extraction and parsing logic, not the parts that fail loudly.',
        resources: [
          { title: 'pytest Tutorial (revisit from Phase 00)', site: 'Real Python', url: 'https://realpython.com/pytest-python-testing/', type: 'article' }
        ]
      }
    ]
  },
  {
    id: 'phase6',
    number: '06',
    color: '#818CF8',
    colorLight: '#4338CA',
    title: 'Security & Data Handling',
    blurb: 'Especially relevant once you’re handling EU client data and touching client inboxes and systems directly.',
    items: [
      {
        id: 'p6-secrets',
        label: 'Secrets management',
        note: 'Proper use of environment variables and secret managers — never client-side exposure.',
        resources: [
          { title: 'Secrets Management Cheat Sheet', site: 'OWASP Cheat Sheet Series — official', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html', type: 'docs' }
        ]
      },
      {
        id: 'p6-leastpriv',
        label: 'Least-privilege access',
        note: 'Request only the access scope you actually need — a dedicated automation inbox rather than the owner’s personal email where possible.',
        resources: [
          { title: 'AI Agent Security Cheat Sheet', site: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html', type: 'docs' }
        ]
      },
      {
        id: 'p6-privacy',
        label: 'Data minimization & privacy awareness',
        note: 'Don’t store more client or customer data than the automation needs — EU clients will sometimes ask what you touch and where it lives.',
        resources: [
          { title: 'Full Cheat Sheet Series index', site: 'OWASP', url: 'https://cheatsheetseries.owasp.org/', type: 'docs' }
        ]
      },
      {
        id: 'p6-cred',
        label: 'Credential handling with clients',
        note: 'OAuth flows where available instead of shared passwords, and documenting exactly what access you were given and why.',
        resources: [
          { title: 'Cheat Sheet Series — includes OAuth2 guidance', site: 'OWASP', url: 'https://cheatsheetseries.owasp.org/', type: 'docs' }
        ]
      }
    ]
  },
  {
    id: 'phase7',
    number: '07',
    color: '#60A5FA',
    colorLight: '#1D4ED8',
    title: 'Deployment & Infrastructure',
    blurb: 'Reproducible deployments, a dev/prod split, and someone finding out about downtime before the client does.',
    items: [
      {
        id: 'p7-hosting',
        label: 'Hosting',
        note: 'A small VPS or a managed platform — know both, pick based on client budget and complexity.',
        resources: [
          { title: 'Render — official docs', site: 'render.com', url: 'https://render.com/docs', type: 'docs' },
          { title: 'Railway — official docs', site: 'docs.railway.com', url: 'https://docs.railway.com/', type: 'docs' },
          { title: 'Hetzner Cloud — official docs', site: 'docs.hetzner.com', url: 'https://docs.hetzner.com/cloud/', type: 'docs' }
        ]
      },
      {
        id: 'p7-docker',
        label: 'Docker basics',
        note: 'Reproducible deployments, so "it works on my machine" isn’t a risk when you hand off or redeploy.',
        resources: [
          { title: 'Docker Full Course (7 hrs)', site: 'freeCodeCamp — YouTube', url: 'https://www.freecodecamp.org/news/docker-full-course/', type: 'video' },
          { title: 'Get Started with Docker', site: 'docs.docker.com — official', url: 'https://docs.docker.com/get-started/', type: 'docs' }
        ]
      },
      {
        id: 'p7-devprod',
        label: 'Dev vs. production separation',
        note: 'Never testing changes directly against a live client workflow.',
        resources: [
          { title: 'The Twelve-Factor App', site: '12factor.net', url: 'https://12factor.net/', type: 'article' }
        ]
      },
      { id: 'p7-backups', label: 'Backups', note: 'Anything holding client data needs a backup plan, however simple.', resources: [] },
      {
        id: 'p7-uptime',
        label: 'Uptime monitoring',
        note: 'A free tool pinging your webhook or service so you know about downtime before the client does.',
        resources: [
          { title: 'UptimeRobot — free tier', site: 'uptimerobot.com', url: 'https://uptimerobot.com/', type: 'docs' }
        ]
      }
    ]
  },
  {
    id: 'phase8',
    number: '08',
    color: '#2DD4BF',
    colorLight: '#0F766E',
    title: 'RAG / Knowledge Systems',
    blurb: 'Situational — most of the five pilot automations don’t need this. Build it when a client actually has a catalog, spec library, or quote archive worth searching.',
    items: [
      {
        id: 'p8-embeddings',
        label: 'Embeddings & vector search fundamentals',
        note: 'pgvector is a natural fit if you’re already on Postgres/Supabase.',
        resources: [
          { title: 'pgvector: Embeddings and Vector Similarity', site: 'Supabase docs — official', url: 'https://supabase.com/docs/guides/database/extensions/pgvector', type: 'docs' }
        ]
      },
      {
        id: 'p8-when',
        label: 'Knowing when RAG is actually needed',
        note: 'A large product catalog or historical quote archive calls for it — a simple lookup table often does the job better and cheaper.',
        resources: [
          { title: 'Build an Agentic RAG Chatbot with n8n, Supabase & pgvector', site: 'Medium — worked example', url: 'https://medium.com/@ahsenelmas1/build-an-agentic-rag-chatbot-with-n8n-google-drive-supabase-and-pgvector-step-by-step-e05b1c5d5a18', type: 'article' }
        ]
      }
    ]
  },
  {
    id: 'phase9',
    number: '09',
    color: '#94A3B8',
    colorLight: '#475569',
    title: 'Client Delivery Practices',
    blurb: 'This is what makes it a system for a client, rather than code you wrote.',
    items: [
      {
        id: 'p9-scope',
        label: 'Scoping properly',
        note: 'A short written spec of exactly what the system will and won’t do, agreed before you build — the single biggest preventer of scope creep.',
        resources: [
          { title: 'Freelance Statement of Work Template', site: 'Bonsai — free', url: 'https://www.hellobonsai.com/scope-of-work-template/freelance-statement-of-work', type: 'template' },
          { title: 'How to Write a Statement of Work (+ free template)', site: 'Zapier', url: 'https://zapier.com/blog/statement-of-work-template/', type: 'template' }
        ]
      },
      { id: 'p9-docs', label: 'Documentation for handoff', note: 'A plain-language doc explaining what the system does, how to check it’s working, and who to contact if it breaks — written for a non-technical owner.', resources: [] },
      { id: 'p9-training', label: 'Client training', note: 'A short recorded walkthrough of how their team uses and monitors the system.', resources: [] },
      { id: 'p9-maintenance', label: 'Maintenance terms', note: 'Decided upfront and stated in writing — free bug-fix window, paid retainer, or one-time-only — so you’re not doing free indefinite support by default.', resources: [] },
      { id: 'p9-changereq', label: 'Change request process', note: 'A simple process for handling "can you also add X" after delivery, so scope changes are priced, not absorbed silently.', resources: [] }
    ]
  },
  {
    id: 'capstone',
    number: 'CS',
    color: '#F59E0B',
    colorLight: '#D97706',
    capstone: true,
    title: 'Capstone — Rebuild One Pilot at Production Grade',
    blurb: 'RFQ intake is the strongest candidate. Not because it’s flashier than the demo version, but because it’s the one you could point to and say "this has been running reliably for a real business."',
    items: [
      { id: 'cs-db', label: 'Real database in place of the spreadsheet', note: '', resources: [] },
      { id: 'cs-errors', label: 'Error handling and retries throughout', note: '', resources: [] },
      { id: 'cs-logging', label: 'Logging and monitoring wired up', note: '', resources: [] },
      { id: 'cs-secrets', label: 'Secrets properly managed', note: '', resources: [] },
      { id: 'cs-deploy', label: 'Deployed on real infrastructure', note: '', resources: [] },
      { id: 'cs-handoff', label: 'Short client-facing handoff doc written', note: '', resources: [] }
    ]
  }
];

const STORAGE_KEY = 'build-log-progress-v1';
const THEME_KEY = 'build-log-theme-preference';

let state = {};

/* ---- Theme Handling ---- */
function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredTheme() {
  return localStorage.getItem(THEME_KEY) || 'system';
}

function getPhaseColor(phase) {
  const effectiveTheme = document.documentElement.getAttribute('data-effective-theme') || getSystemTheme();
  return effectiveTheme === 'light' ? (phase.colorLight || phase.color) : phase.color;
}

function applyTheme(theme) {
  const effectiveTheme = theme === 'system' ? getSystemTheme() : theme;
  if (theme === 'system') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', theme);
  }
  document.documentElement.setAttribute('data-effective-theme', effectiveTheme);

  document.querySelectorAll('.theme-btn').forEach(btn => {
    const isSelected = btn.dataset.themeVal === theme;
    btn.classList.toggle('active', isSelected);
    btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
  });

  const phasesEl = document.getElementById('phases');
  if (phasesEl && phasesEl.children.length > 0) {
    renderPhases();
    renderTemperStrip();
  }
}

function initThemeSwitcher() {
  const currentTheme = getStoredTheme();
  applyTheme(currentTheme);

  const switcher = document.getElementById('theme-switcher');
  if (switcher) {
    switcher.addEventListener('click', (e) => {
      const btn = e.target.closest('.theme-btn');
      if (btn && btn.dataset.themeVal) {
        const selectedTheme = btn.dataset.themeVal;
        localStorage.setItem(THEME_KEY, selectedTheme);
        applyTheme(selectedTheme);
      }
    });
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getStoredTheme() === 'system') {
      applyTheme('system');
    }
  });
}

function allItems() {
  return CURRICULUM.flatMap(p => p.items.map(it => ({ ...it, phaseId: p.id })));
}

function phaseStats(phase) {
  const total = phase.items.length;
  const done = phase.items.filter(it => state[it.id]).length;
  return { total, done };
}

function overallStats() {
  const items = allItems();
  const total = items.length;
  const done = items.filter(it => state[it.id]).length;
  return { total, done };
}

function renderTemperStrip() {
  const strip = document.getElementById('temper-strip');
  if (!strip) return;
  strip.innerHTML = CURRICULUM.map(phase => {
    const { total, done } = phaseStats(phase);
    const frac = total ? done / total : 0;
    const alpha = 0.18 + 0.82 * frac;
    const color = getPhaseColor(phase);
    const rgb = hexToRgb(color);
    const bg = `rgba(${rgb.r},${rgb.g},${rgb.b},${alpha})`;
    const glow = `rgba(${rgb.r},${rgb.g},${rgb.b},0.55)`;
    const label = `${phase.capstone ? 'Capstone' : 'Phase ' + phase.number} — ${phase.title} (${done}/${total})`;
    return `<div class="temper-seg${frac >= 1 ? ' full' : ''}" style="--seg-bg:${bg};--seg-glow:${glow}" title="${label}" data-target="${phase.id}"></div>`;
  }).join('');

  strip.querySelectorAll('.temper-seg').forEach(seg => {
    seg.addEventListener('click', () => {
      const el = document.getElementById(seg.dataset.target);
      if (el) {
        el.classList.remove('collapsed');
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const { total, done } = overallStats();
  const pct = total ? Math.round(100 * done / total) : 0;
  const fracEl = document.getElementById('overall-frac');
  if (fracEl) {
    fracEl.textContent = `${done} / ${total} items — ${pct}% tempered`;
  }
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16)
  };
}

function resourceChip(r) {
  const label = TYPE_LABEL[r.type] || 'LINK';
  return `<a class="resource-chip" href="${r.url}" target="_blank" rel="noopener noreferrer">
    <span class="chip-type">${label}</span>
    <span>${r.title} <span class="chip-site">— ${r.site}</span></span>
  </a>`;
}

function itemBlock(item) {
  const checked = !!state[item.id];
  const noteHtml = item.note ? `<p class="item-note">${item.note}</p>` : '';
  const resHtml = item.resources && item.resources.length
    ? `<div class="resources">${item.resources.map(resourceChip).join('')}</div>`
    : '';
  return `
  <div class="item${checked ? ' done' : ''}" data-id="${item.id}">
    <label class="item-check">
      <input type="checkbox" ${checked ? 'checked' : ''} data-id="${item.id}" aria-label="${item.label}"/>
      <span class="check-box">${CHECK_SVG}</span>
      <span class="item-label">${item.label}</span>
    </label>
    ${noteHtml}
    ${resHtml}
  </div>`;
}

function phaseBlock(phase) {
  const { total, done } = phaseStats(phase);
  const full = total > 0 && done === total;
  const numLabel = phase.capstone ? 'CS' : phase.number;
  const color = getPhaseColor(phase);
  const inner = `
    <div class="phase-head" data-toggle="${phase.id}">
      <span class="phase-num">${numLabel}</span>
      <div class="phase-title-block">
        <h2 class="phase-title">${phase.capstone ? 'Capstone — ' : 'Phase ' + phase.number + ' — '}${phase.title.replace(/^Capstone — /, '')}</h2>
        <p class="phase-blurb">${phase.blurb}</p>
      </div>
      <div class="phase-meta">
        <span class="phase-frac${full ? ' full' : ''}" id="frac-${phase.id}">${done}/${total}</span>
        ${CHEVRON_SVG}
      </div>
    </div>
    <div class="phase-body">
      ${phase.items.map(itemBlock).join('')}
    </div>`;

  if (phase.capstone) {
    return `<section class="phase capstone" id="${phase.id}" style="--accent:${color}">
      <div class="capstone-inner">${inner}</div>
    </section>`;
  }
  return `<section class="phase" id="${phase.id}" style="--accent:${color}">${inner}</section>`;
}

function renderPhases() {
  const phasesContainer = document.getElementById('phases');
  if (phasesContainer) {
    phasesContainer.innerHTML = CURRICULUM.map(phaseBlock).join('');
  }
}

function updatePhaseFrac(phaseId) {
  const phase = CURRICULUM.find(p => p.id === phaseId);
  const { total, done } = phaseStats(phase);
  const el = document.getElementById(`frac-${phaseId}`);
  if (el) {
    el.textContent = `${done}/${total}`;
    el.classList.toggle('full', total > 0 && done === total);
  }
}

async function persist() {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
    if (window.storage && typeof window.storage.set === 'function') {
      await window.storage.set(STORAGE_KEY, serialized, false);
    }
  } catch (e) {
    console.error('Could not save progress', e);
  }
}

async function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw && window.storage && typeof window.storage.get === 'function') {
      const res = await window.storage.get(STORAGE_KEY, false);
      if (res && res.value) raw = res.value;
    }
    if (raw) {
      state = JSON.parse(raw);
    }
  } catch (e) {
    console.error('Could not load state from storage', e);
    state = {};
  }
}

function attachHandlers() {
  document.getElementById('phases').addEventListener('click', (e) => {
    const head = e.target.closest('.phase-head');
    if (head && !e.target.closest('.item')) {
      const section = document.getElementById(head.dataset.toggle);
      if (section) {
        section.classList.toggle('collapsed');
      }
    }
  });

  document.getElementById('phases').addEventListener('change', (e) => {
    if (e.target.matches('input[type="checkbox"]')) {
      const id = e.target.dataset.id;
      state[id] = e.target.checked;
      const itemEl = e.target.closest('.item');
      itemEl.classList.toggle('done', e.target.checked);
      const phaseEl = itemEl.closest('.phase');
      if (phaseEl) {
        updatePhaseFrac(phaseEl.id);
      }
      renderTemperStrip();
      persist();
    }
  });

  document.getElementById('export-btn').addEventListener('click', () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ai-agent-progress-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  const importFile = document.getElementById('import-file');
  document.getElementById('import-btn').addEventListener('click', () => {
    importFile.click();
  });

  importFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (typeof imported === 'object' && imported !== null) {
          state = imported;
          persist();
          renderPhases();
          renderTemperStrip();
          alert('Progress imported successfully!');
        }
      } catch (err) {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Reset all progress on this build log? This clears every checkmark.')) {
      state = {};
      persist();
      renderPhases();
      renderTemperStrip();
    }
  });
}

(async function init() {
  initThemeSwitcher();
  await loadState();
  const loadingEl = document.getElementById('loading');
  if (loadingEl) loadingEl.style.display = 'none';
  renderPhases();
  renderTemperStrip();
  attachHandlers();
})();
