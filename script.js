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
    sentinel: {
      name: 'Sentinel ERP', cat: 'Pharma distribution ERP',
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
      name: 'Padel Booking App', cat: 'Mobile app for players and court owners (in progress)',
      desc: 'A two-sided mobile app for a padel club. Players book courts, join coaching and track match results. Owners run the whole business from one place: bookings, billing, scheduling, scoring, inventory and reports, with an AI assistant that finds open courts and coaches.',
      imgs: ['padel-owner', 'padel-player', 'padel-billing', 'padel-schedule', 'padel-scoring', 'padel-inventory', 'padel-reports', 'padel-coach', 'padel-matches', 'padel-ai'],
      stack: ['Expo', 'React Native', 'TypeScript', 'Supabase'],
      pts: [
        'Player side: live court grid, public and private booking, coaching, matches and an AI assistant',
        'Owner side: tonight’s bookings, dead-slot alerts, cash and online billing, no-show tracking',
        'Match scoring, point tables and Americano tournaments built in',
        'Inventory with low-stock warnings and revenue by source',
        'Custom glass design system; runs on iOS, Android and web from one codebase'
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
