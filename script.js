(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  /* Theme ------------------------------------------------------------ */
  var KEY = 'husayn-theme';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ } }
  function systemDark() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; }
  function current() { return root.getAttribute('data-theme') || (systemDark() ? 'dark' : 'light'); }
  function applyMeta() {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', current() === 'dark' ? '#0e0f12' : '#f6f4ef');
  }
  var saved = stored();
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  applyMeta();
  document.getElementById('theme').addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store(next);
    applyMeta();
  });

  document.getElementById('yr').textContent = new Date().getFullYear();

  /* Reveal on scroll ------------------------------------------------- */
  var targets = document.querySelectorAll('.sec-head, .case, .tile, .cols > div, .about-grid > *, .stack-grid > div, .contact-card, .proof dl > div');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('in'); });
  }

  /* Project data ----------------------------------------------------- */
  var NOTE_PRIVATE = 'Source code is private. A walkthrough or live demo is available on request.';
  var P = {
    core: {
      name: 'Sentinel Core', cat: 'Configurable ERP for multi-branch businesses',
      desc: 'A full ERP that configures itself to the business. On first run a setup wizard asks what kind of business it is, and the app then shows only the modules, menu items and terms that business needs. Administrators can switch more modules on later in Settings. One control room for many branches, built in pure Node.js and React with a single SQLite file, so it runs from one folder with two commands.',
      imgs: ['core-till', 'core-profit', 'core-restaurant', 'core-workshop', 'core-rental', 'core-overdue', 'core-school', 'core-login'],
      stack: ['React', 'Vite', 'Node.js', 'SQLite', 'Tailwind', 'Recharts'],
      pts: [
        'Setup wizard: pick the business type and only the relevant modules appear, from point of sale and restaurant tables to workshop jobs, rental plans, contractor projects and school fees',
        'Point of sale with barcode checkout, shift reports and returns, plus inventory with units, packaging, branch transfers and low-stock alerts',
        'Sales from quotation to order to invoice to payment; purchasing with an approve-or-reject workflow and goods receipts that top up stock',
        'A live general ledger: chart of accounts, journal entries, trial balance, income statement and balance sheet computed from the books, never stored',
        'HR with attendance, leave approval and payroll that posts a balanced department-split ledger entry, with loans recovered automatically',
        'Seven scoped roles, from cashier and sales staff to branch manager, accountant and admin',
        'Exports to CSV and print-to-PDF on the main financial pages, and no external services or database server to run'
      ],
      note: 'Screens show invented demo data. ' + NOTE_PRIVATE
    },
    quietshield: {
      name: 'QuietShield', cat: 'Personal antivirus (in development)',
      desc: 'A quiet personal antivirus that runs alongside Windows Defender instead of replacing it. There are no pop-ups: clearly bad files are locked away automatically, everything else is logged to a digest, and every finding comes with a plain-language report of where the file came from and what it started.',
      imgs: ['quietshield', 'quietshield-settings'],
      stack: ['Python', 'YARA', 'Windows internals', 'AES-256-GCM', 'JavaScript'],
      pts: [
        'SHA-256 hash matching against known-bad lists plus YARA rules, with an AES-256-GCM encrypted quarantine vault and one-click restore',
        'Behaviour monitor with ransomware decoy files: if they change, it finds the heaviest writer, pauses that process and tells you once',
        'Startup watcher for Run keys, scheduled tasks and services, and a root-cause report for each incident, marked as recorded, likely or clue',
        'Local-only dashboard, protected by a per-run token and a strict content security policy, with a tamper-evident hash-chained log',
        'Self-protection: a sealed fingerprint of its own code, a heartbeat that detects a killed monitor, and a watch-only mode for trials',
        'Honest by design: the repo ships tests, and its limits are written down. Sandbox detonation is built but still to be tried on a real VM'
      ],
      note: NOTE_PRIVATE
    },
    vpn: {
      name: 'Personal VPN', cat: 'WireGuard VPN for family devices (in progress)',
      desc: 'A WireGuard VPN for me and my family on a server I rent. There is no custom cryptography: WireGuard does the encryption, and my tool only manages keys and config files. It adds a device in under a minute with a QR code and comes with a hardened server, private ad-blocking DNS and a leak test.',
      imgs: ['vpn-flow'],
      stack: ['Python', 'WireGuard', 'Bash', 'PowerShell', 'Unbound DNS'],
      pts: [
        'vpnctl adds, removes, lists and rotates device keys, and shows a QR code to scan in the WireGuard app',
        'Hardened server scripts: SSH keys only, no root login, fail2ban, nftables firewall and automatic security updates',
        'Own Unbound DNS on the tunnel with weekly-updated ad, tracker and malware blocklists',
        'Leak test that checks IP, DNS and IPv6, plus a Windows script that turns the VPN on for untrusted Wi-Fi',
        'One-command Windows deploy script and a read-only status page that only opens inside the tunnel'
      ],
      note: 'The tool, leak test and its 30 automated tests run locally. The server scripts are written and shell-checked but not yet run on a live server. ' + NOTE_PRIVATE
    },
    dialer: {
      name: 'Dialer (Arcline)', cat: 'Browser dialer for sales teams and agencies (first release built)',
      desc: 'A browser dialer for sales teams and agencies. Customers bring their own phone numbers through an online provider account, so it never resells minutes. It is feature complete for a first release and is being prepared for its first customer, with deployment guides, operations runbooks and a legal review brief already written.',
      imgs: ['dialer'],
      stack: ['Next.js', 'TypeScript', 'Prisma', 'Postgres', 'Playwright', 'Vitest'],
      pts: [
        'Accounts and workspaces with owner, manager and caller roles, one-time invite links, and instant sign-out when someone is removed',
        'Today screen with due callbacks, new leads waiting and live call stats; power dialing works through the new leads one after another',
        'Leads with stages, tags and owners, local-time calling windows, CSV import with automatic column matching and duplicate skipping',
        'Several phone lines per workspace: always the first, take turns, or match the lead’s area code for local presence',
        'Reports are added up by the database, lists are read in pages and nothing is kept in server memory, so more servers can run side by side',
        'Light, dark and five accent colours, with a side rail on a laptop and a tab bar on a phone'
      ],
      note: 'Screens show a development build with a simulated phone line and invented sample leads. Not yet launched. ' + NOTE_PRIVATE
    },
    dealer: {
      name: 'Sentinel Dealer', cat: 'ERP for an electric motorcycle dealership group',
      desc: 'The Sentinel ERP shaped for a dealership group with many branches. Bikes, scooters, parts and accessories are tracked down to the individual unit by chassis number, with branch transfers, quotations that become orders and invoices, purchasing, a live ledger and HR with payroll.',
      imgs: [],
      stack: ['React', 'Node.js', 'SQLite', 'Tailwind'],
      pts: [
        'Individual units tracked by chassis number alongside models, parts and accessories',
        'Branch transfers, low-stock alerts, quotations, purchase approvals and goods receipts',
        'General ledger, bank accounts, payroll and leave with scoped roles for each branch',
        'Shares its engine with Sentinel Core, which later generalised it into a configurable ERP'
      ],
      note: 'The demo company is fictional. ' + NOTE_PRIVATE
    },
    sentinel: {
      name: 'Sentinel Pharma', cat: 'Pharma distribution ERP',
      desc: 'An end-to-end enterprise system for a pharmaceutical distributor that automates the work finance, stock and HR teams normally do by hand. Orders turn into invoices, goods receipts top up stock, payroll posts balanced ledger entries and withholds tax on its own, and an AI assistant answers questions about the business from live data.',
      imgs: ['sentinel', 'sentinel-orders', 'sentinel-products', 'sentinel-ledger', 'sentinel-receivables', 'sentinel-hr', 'sentinel-journal', 'sentinel-reports'],
      stack: ['React', 'Node.js', 'SQLite', 'Tailwind'],
      pts: [
        'Vigil, the built-in AI assistant: ask about cash position, expiring batches or aged receivables in plain English. It is admin-only and read-only, and answers through the same permission-checked API the screens use, so a quoted figure always matches the report',
        'Every AI question and tool call is logged to the audit trail, with a daily token cap per user',
        'Low stock triggers purchase orders automatically; sealed packs open automatically when a loose unit is sold',
        'Quotation to order to invoice to payment flows without retyping, and goods receipts top up stock the moment they are booked',
        'Payroll calculates income tax withholding automatically, recovers loans, and posts a balanced department-split ledger entry',
        'Batches with expiry dates and QC status, and nothing sells from an unapproved batch',
        'Trial balance, income statement and balance sheet computed live from journal entries that can be reversed but never edited',
        'Scoped roles for sales, warehouse, procurement, HR, accounts, branch manager and admin; eight modules and over fifty live reports'
      ],
      link: 'https://sentinel-erp-demo.onrender.com/', linkLabel: 'Open the live demo',
      note: 'Demo logins are shown on the sign-in screen. The free host may take about a minute to wake up on the first visit.'
    },
    warehouse: {
      name: 'Warehouse & Import System', cat: 'Inventory and billing ERP, client name withheld',
      desc: 'Built to cut manual data entry. This warehouse, import and billing system for a real tyre trading business in Karachi replaced a legacy Windows program and its paper registers. Type an SB number once and every field fills itself, balances and gate passes calculate on their own, and an AI reader turns photos of handwritten stock registers into structured records.',
      imgs: ['warehouse-dashboard', 'warehouse-noc', 'warehouse-supply-in', 'warehouse-supply-out', 'warehouse-billing', 'warehouse-bill-of-entry', 'warehouse-report', 'warehouse-importers'],
      stack: ['React', 'Node.js', 'SQLite', 'Claude vision API', 'Data migration'],
      pts: [
        'Search an SB number and the importer, agent, goods and quantities all auto-fill, so nothing is typed twice',
        'AI register reader: upload a photo of a handwritten stock register page and it extracts the article, min and max stock, rates, date and balance for a quick human check before saving',
        'Item and NOC balances recalculate on every delivery, and gate pass numbers are issued automatically',
        'Bill amounts, next bill numbers and bill of entry numbers generate themselves; one click opens a prefilled email to the importer',
        'Migrated over a hundred thousand historical bills from the old program and verified every balance against it',
        'NOC, Supply IN and OUT, billing, bills of entry, year-end reports, and backup and restore',
        'Runs on one office computer and serves the whole network'
      ],
      note: 'Screens show invented sample data and a neutral name to protect the client. A live walkthrough is available on request.'
    },
    phantom: {
      name: 'Phantom', cat: 'Lead generation and outreach engine',
      desc: 'A prospecting engine built for a business process outsourcing agency. It finds companies that are actively looking for outsourced support, organises them into a pipeline by service line, and drafts a personalised first message for each one, so the sales team starts every day with qualified targets and ready-to-send outreach.',
      imgs: ['phantom-dashboard', 'phantom-prospects', 'phantom-scout', 'phantom-forge', 'phantom-pipeline'],
      stack: ['Next.js', 'Node.js', 'REST API routes', 'LLM APIs'],
      pts: [
        'Scans LinkedIn, X, Threads, Indeed, Upwork and direct company research for buying signals',
        'Pipeline grouped by service line: support, virtual assistants, billing, IT, data entry, back office',
        'Message Forge writes tailored outreach per prospect with one-click copy',
        'Live activity feed and stage tracking from new lead to closed won'
      ],
      note: NOTE_PRIVATE
    },
    mimo: {
      name: 'Mimo', cat: 'Faceless video automation studio',
      desc: 'A studio that takes a content niche and produces a finished short-form video: it generates viral ideas and scripts, builds scene images, adds voiceover and captions, and renders the final MP4.',
      imgs: ['mimo', 'mimo-pipeline', 'mimo-ideas', 'mimo-script'],
      stack: ['Node.js', 'FFmpeg', 'LLM APIs', 'Image generation', 'Voice synthesis'],
      pts: [
        'Five-step pipeline from idea to script, images, voiceover and compiled video',
        'Niche presets set style, tone and scene structure automatically',
        'Ken Burns motion, crossfades and caption burn-in handled by FFmpeg',
        'Connects several AI services behind one simple interface'
      ],
      note: NOTE_PRIVATE
    },
    nova: {
      name: 'Nova CRM', cat: 'Internal CRM and operations hub',
      desc: 'A CRM and operations hub for a small agency team: leads, a drag-and-drop pipeline, tasks, scheduled email sequences, and meetings with a live transcript. A visible notetaker bot joins calls so a teammate who is not there can follow along in real time.',
      imgs: ['nova-dashboard', 'nova-leads', 'nova-pipeline', 'nova-meetings', 'nova-transcript', 'nova-sequences'],
      stack: ['Next.js', 'TypeScript', 'Prisma', 'NextAuth', 'Tailwind'],
      pts: [
        'Pipeline with stalled-deal alerts and automatic follow-up dates',
        'Email sequences with delays and placeholders, sent on a schedule',
        'Live meeting transcripts through two interchangeable bot providers',
        'Credential login, one account per teammate, owners and members'
      ],
      note: NOTE_PRIVATE
    },
    padel: {
      name: 'Playfy', cat: 'Padel booking and club-management app (in progress)',
      desc: 'A two-sided app for a padel club, built with Expo and Supabase so one codebase runs on iOS, Android and the web. Players book courts, coaching and open matches. Owners run the whole business from one place: bookings, point of sale, customers, staff, discounts, expenses, inventory and reports, with an assistant that helps find courts and coaches.',
      imgs: [],
      stack: ['Expo', 'React Native', 'TypeScript', 'Supabase', 'Postgres'],
      pts: [
        'Player side: live court availability, bookings, coaching, open matches, tournaments and a social feed',
        'Owner side: dashboard, point of sale, customers, staff, discounts, expenses and reports',
        'Americano tournaments and match scoring built in, plus inventory with low-stock warnings',
        'Supabase backend with venue-scoped tables and row-level security planned before real data',
        'Custom plum-and-glass design system with a web build and installable PWA assets'
      ],
      note: NOTE_PRIVATE
    },
    specter: {
      name: 'Specter', cat: 'AI software builder',
      desc: 'An AI software builder that turns a plain request into working code. Choose an engine, from the best cloud models to a fully offline local model through Ollama, and watch the build stream live with downloadable files, history and usage tracking.',
      imgs: ['specter'],
      stack: ['Next.js', 'Zustand', 'Ollama', 'LLM APIs'],
      pts: [
        'Multiple engines, including a free offline one',
        'Live build output with downloadable files',
        'Image and file input',
        'History and usage tracking built in'
      ],
      note: NOTE_PRIVATE
    },
    jericho: {
      name: 'Jericho', cat: 'Personal desktop assistant (phase one)',
      desc: 'A personal, always-on assistant for Windows, now in phase one. It watches memory and system health, runs security scans, tracks work alerts, opens applications and talks with me by voice using the wake word “Hey Jericho”, with offline speech recognition so the wake word works without the internet.',
      imgs: ['jericho'],
      stack: ['Electron', 'Node.js', 'Offline speech recognition', 'LLM APIs'],
      pts: [
        'Orb, widget and full-screen command centre modes',
        'Offline wake word and speech engine',
        'Opens apps and answers by voice or text',
        'Security-hardened, with its own written threat notes'
      ],
      note: NOTE_PRIVATE
    },
    gods: {
      name: 'Pakistan God’s Eye', cat: 'Live 3D intelligence globe (in progress)',
      desc: 'A full-screen 3D globe of Pakistan with live data layers stacked on one map: earthquakes, satellites and weather, with aircraft available as a layer. It zooms from the whole country down to street level, and an AI agent that answers questions about the current view is next on the build plan.',
      imgs: ['gods', 'gods-karachi'],
      stack: ['TypeScript', 'Vite', 'CesiumJS', 'Live public data APIs'],
      pts: [
        'Live earthquake, satellite and weather layers, each showing its source and age',
        '“Nearest to you” panel that updates as the camera moves',
        'Region is configuration, so the same code can go global',
        'Keys stay on the server, and the app works with no keys at all'
      ],
      note: NOTE_PRIVATE
    },
    trading: {
      name: 'Trading Bot', cat: 'Backtest-first crypto bot (stage 1)',
      desc: 'A spot BTC and ETH bot built in disciplined stages. Honest backtesting comes first, with fees, slippage and walk-forward validation, then paper trading, and nothing runs live until it has earned it.',
      imgs: [],
      stack: ['Python', 'ccxt', 'pytest'],
      pts: [
        'Signals act on the next bar, never the one that produced them',
        'Every simulated fill pays fees and slippage',
        'Results judged only on out-of-sample windows',
        'Paper mode by default, no leverage and no shorting'
      ],
      note: NOTE_PRIVATE
    }
  };

  /* Dialog ----------------------------------------------------------- */
  var dlg = document.getElementById('dlg');
  var els = {
    main: document.getElementById('dlg-main'), thumbs: document.getElementById('dlg-thumbs'),
    cat: document.getElementById('dlg-cat'), title: document.getElementById('dlg-title'),
    desc: document.getElementById('dlg-desc'), pts: document.getElementById('dlg-pts'),
    stack: document.getElementById('dlg-stack'), note: document.getElementById('dlg-note'),
    link: document.getElementById('dlg-link-wrap'), media: document.querySelector('.dlg-media')
  };
  var lastTrigger = null;

  function setShot(name, alt, btn) {
    els.main.src = 'assets/' + name + '.jpg';
    els.main.alt = alt;
    els.main.classList.toggle('tall', /^padel-(player|coach|matches|ai)$/.test(name));
    Array.prototype.forEach.call(els.thumbs.children, function (b) { b.removeAttribute('aria-current'); });
    if (btn) btn.setAttribute('aria-current', 'true');
  }

  function fill(list, items, asText) {
    list.textContent = '';
    items.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; list.appendChild(li); });
  }

  function openProject(id, trigger) {
    var p = P[id];
    if (!p) return;
    lastTrigger = trigger || null;
    els.cat.textContent = p.cat;
    els.title.textContent = p.name;
    els.desc.textContent = p.desc;
    fill(els.pts, p.pts);
    fill(els.stack, p.stack);
    els.note.textContent = p.note || NOTE_PRIVATE;
    els.link.textContent = '';
    if (p.link) {
      var a = document.createElement('a');
      a.className = 'btn btn-solid btn-sm'; a.href = p.link; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = p.linkLabel || 'View project';
      els.link.appendChild(a);
    }
    els.thumbs.textContent = '';
    els.media.hidden = p.imgs.length === 0;
    if (p.imgs.length) {
      p.imgs.forEach(function (name, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', p.name + ' screen ' + (i + 1) + ' of ' + p.imgs.length);
        var im = document.createElement('img');
        im.src = 'assets/' + name + '.jpg'; im.alt = ''; im.loading = 'lazy';
        b.appendChild(im);
        b.addEventListener('click', function () { setShot(name, p.name + ' screenshot ' + (i + 1), b); });
        els.thumbs.appendChild(b);
      });
      els.thumbs.hidden = p.imgs.length < 2;
      setShot(p.imgs[0], p.name + ' screenshot 1', els.thumbs.children[0]);
    }
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  }

  function closeProject() {
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
  }
  dlg.addEventListener('close', function () {
    document.body.style.overflow = '';
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeProject(); });
  document.getElementById('dlg-close').addEventListener('click', closeProject);

  document.querySelectorAll('[data-open]').forEach(function (el) {
    el.addEventListener('click', function () { openProject(el.getAttribute('data-open'), el); });
  });
})();
