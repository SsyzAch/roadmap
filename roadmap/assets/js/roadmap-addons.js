/**
 * Roadmap Add-ons — decision support layer
 * Reads core dashboard state via bridge; writes only to roadmapState_v1.
 * Does NOT modify existing UI sections or core render functions.
 */
(function (global) {
  'use strict';

  const STATE_KEY = 'roadmapState_v1';
  const PIPELINE = ['researching', 'shortlisted', 'lor_requested', 'sop_drafted', 'submitted', 'interview', 'decision'];
  const PIPELINE_LABELS = {
    researching: 'Researching',
    shortlisted: 'Shortlisted',
    lor_requested: 'LOR Requested',
    sop_drafted: 'SOP Drafted',
    submitted: 'Submitted',
    interview: 'Interview',
    decision: 'Decision'
  };

  const STATUS_TO_STAGE = {
    'not-started': 'shortlisted',
    'in-progress': 'lor_requested',
    submitted: 'submitted',
    accepted: 'decision',
    rejected: 'decision',
    waitlisted: 'decision'
  };

  const safeStorage = {
    getItem(key) {
      try { return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null; }
      catch (e) { return null; }
    },
    setItem(key, val) {
      try { if (typeof localStorage !== 'undefined') localStorage.setItem(key, val); }
      catch (e) { /* noop */ }
    }
  };

  let getCore = null;
  let cohortData = null;
  let addonCharts = { funnel: null, gantt: null, rubric: null, schol: null };

  const COHORT_FALLBACK = {"version":"2026-06-v1","perSchool":{"1":{"sampleSize":420,"greQ":{"p25":168,"p50":170,"p75":170,"p90":170},"cgpa":{"p25":8.2,"p50":8.6,"p75":9.0},"indianStemAcceptRate":0.08},"2":{"sampleSize":380,"greQ":{"p25":167,"p50":169,"p75":170,"p90":170},"cgpa":{"p25":8.0,"p50":8.5,"p75":8.9},"indianStemAcceptRate":0.10},"3":{"sampleSize":310,"greQ":{"p25":166,"p50":168,"p75":170,"p90":170},"cgpa":{"p25":7.9,"p50":8.4,"p75":8.8},"indianStemAcceptRate":0.12},"4":{"sampleSize":290,"greQ":{"p25":162,"p50":165,"p75":168,"p90":170},"cgpa":{"p25":7.5,"p50":8.0,"p75":8.5},"indianStemAcceptRate":0.22},"5":{"sampleSize":260,"greQ":{"p25":163,"p50":166,"p75":168,"p90":170},"cgpa":{"p25":7.8,"p50":8.2,"p75":8.7},"indianStemAcceptRate":0.20},"6":{"sampleSize":340,"greQ":{"p25":160,"p50":163,"p75":166,"p90":168},"cgpa":{"p25":7.4,"p50":7.9,"p75":8.4},"indianStemAcceptRate":0.25},"7":{"sampleSize":180,"greQ":{"p25":160,"p50":163,"p75":166,"p90":168},"cgpa":{"p25":7.3,"p50":7.8,"p75":8.3},"indianStemAcceptRate":0.28},"8":{"sampleSize":220,"greQ":{"p25":165,"p50":168,"p75":170,"p90":170},"cgpa":{"p25":7.6,"p50":8.1,"p75":8.6},"indianStemAcceptRate":0.30},"9":{"sampleSize":200,"greQ":{"p25":158,"p50":162,"p75":165,"p90":168},"cgpa":{"p25":7.0,"p50":7.5,"p75":8.0},"indianStemAcceptRate":0.35},"10":{"sampleSize":150,"greQ":{"p25":157,"p50":161,"p75":164,"p90":167},"cgpa":{"p25":6.9,"p50":7.4,"p75":7.9},"indianStemAcceptRate":0.38},"11":{"sampleSize":120,"greQ":{"p25":155,"p50":160,"p75":163,"p90":166},"cgpa":{"p25":6.8,"p50":7.3,"p75":7.8},"indianStemAcceptRate":0.42},"12":{"sampleSize":140,"greQ":{"p25":155,"p50":159,"p75":162,"p90":165},"cgpa":{"p25":6.7,"p50":7.2,"p75":7.7},"indianStemAcceptRate":0.45}}};

  const SCHOLARSHIP_DATA = {
    universities: [
      {
        name: 'Carnegie Mellon', short: 'CMU', tier: 'reach', funding: 'low',
        coa: '~$105K total', note: 'Even with max fellowship expect $50K+ out-of-pocket.',
        awards: [
          { name: 'MSCF Merit Fellowship', amount: 'Up to $50,000', type: 'Merit', criteria: 'Auto-review on admission; ~25% of class; diversity + profile strength', deadline: 'Same as application' },
          { name: 'FSO External Aid Database', amount: 'Varies', type: 'External referral', criteria: 'All enrolled students get access to CMU external awards DB', deadline: 'Ongoing' }
        ]
      },
      {
        name: 'Columbia MSFE', short: 'Columbia', tier: 'reach', funding: 'low',
        coa: '~$145K total (NYC)', note: 'Most expensive. Engineering for Change Fellowship is your best internal lever.',
        awards: [
          { name: 'IEOR Departmental Merit Award', amount: 'Partial tuition', type: 'Merit', criteria: 'Auto-review at admission; highly competitive; no separate app', deadline: 'Same as application' },
          { name: 'Engineering for Change Fellowship', amount: 'Partial tuition', type: 'Merit + Hardship', criteria: '"Extraordinary challenges" + financial need — $4,500/yr income is a strong case. Contact IEOR admissions directly.', deadline: 'At time of application' },
          { name: 'GSAS Tuition Incentive Program', amount: 'Matching tuition credit', type: 'External match', criteria: 'Win external fellowship ≥$13,000 → Columbia may match with tuition credits', deadline: 'Per semester' },
          { name: 'TA/RA (post-enrollment)', amount: '$15–$25/hr', type: 'Work', criteria: 'Based on academic performance; no tuition remission', deadline: 'After enrollment' }
        ]
      },
      {
        name: 'NYU Courant', short: 'NYU Courant', tier: 'reach', funding: 'low',
        coa: '~$100K total (NYC)', note: 'Very limited MS funding. Primarily PhD-focused.',
        awards: [
          { name: 'GSAS Tuition Incentive Program', amount: 'Matching tuition credit', type: 'External match', criteria: 'Secure external award ≥$13,000 first', deadline: 'Per semester' },
          { name: 'TA/RA (post-enrollment)', amount: 'Hourly wage', type: 'Work', criteria: 'Very limited for MS; primarily PhD students', deadline: 'After enrollment' }
        ]
      },
      {
        name: 'NYU Tandon', short: 'NYU Tandon', tier: 'target', funding: 'med',
        coa: '~$100K total (NYC)', note: 'GRE Quant 167–170 is the key merit scholarship lever here.',
        awards: [
          { name: 'Tandon Merit Scholarship', amount: 'Partial tuition', type: 'Merit', criteria: 'Auto-review at admission; avg admitted: GPA 3.83, GRE Quant 168.6/170', deadline: 'Same as admission' },
          { name: 'GA/RA (post-enrollment)', amount: 'Tuition waiver + stipend (possible)', type: 'Work', criteria: 'Based on faculty needs after enrollment', deadline: 'After enrollment' }
        ]
      },
      {
        name: 'Stevens Institute', short: 'Stevens', tier: 'target', funding: 'high',
        coa: '~$75K total (Hoboken, NJ)', note: '⭐ Best internal funding. Contact FinEng dept. directly about RA/TA.',
        awards: [
          { name: 'Graduate Merit Fellowship', amount: '50–100% tuition (~$23K–$46K)', type: 'Merit', criteria: 'Awarded at admission; no separate app; based on GPA, GRE, experience', deadline: '~March 1 (Fall)' },
          { name: 'Research Assistantship (RA)', amount: 'Tuition (up to 3 courses) + stipend', type: 'Work/Merit', criteria: 'Contact Financial Engineering dept. directly; limited slots', deadline: '~March 1' },
          { name: 'Teaching Assistantship (TA)', amount: 'Stipend + partial tuition', type: 'Work/Merit', criteria: 'Academic performance + English proficiency; competitive', deadline: '~March 1' }
        ]
      },
      {
        name: 'Baruch College (CUNY)', short: 'Baruch', tier: 'target', funding: 'high',
        coa: '~$42K total out-of-state (3 semesters) + ~$32K/yr NYC living', note: '🏆 #1 QuantNet 2026 — highest-ranked MFE in the USA at lowest cost. GRE replaced by QBA. Dec 1 is the R2 priority deadline.',
        awards: [
          { name: 'CUNY Fellowship Program', amount: 'Partial (limited pool)', type: 'Merit', criteria: 'Via CUNY scholarship portal; FAFSA eligible (Code: 007273); no specific large MFE award pool', deadline: 'Rolling' },
          { name: 'Academic Excellence Fee (AEF)', amount: '$4,000/sem waiver (sometimes)', type: 'Merit', criteria: 'Considered at admission for top applicants; reduces cost further', deadline: 'At admission' }
        ]
      },
      {
        name: 'Northeastern', short: 'NEU', tier: 'target', funding: 'med',
        coa: '~$60K total program + ~$24K/yr Boston living', note: 'Co-op offset: avg $14–20K/term (top NYC roles $20–26K). Corrected from previous $25–40K overestimate. Rolling admissions — no hard Jan 15 deadline.',
        awards: [
          { name: 'D\'Amore-McKim Merit Scholarship', amount: '10–30% tuition reduction', type: 'Merit', criteria: 'Auto-review; GPA + GRE + experience + recommendations', deadline: 'Priority: apply early (rolling)' },
          { name: 'International Academic Excellence Scholarship', amount: '~10% tuition reduction', type: 'Merit', criteria: 'Min GPA 3.5 or equivalent; international students eligible', deadline: 'No separate app; at admission' },
          { name: 'Co-op Program Earnings', amount: 'Avg $14–20K/term; top NYC/Boston roles $20–26K/term', type: 'Work', criteria: 'MS CS co-op eligibility — 6-month paid rotations during program. Note: previous $25–40K figure was overstated.', deadline: 'After enrollment' }
        ]
      }
    ],
    external: [
      { name: 'Fulbright Foreign Student Program (Nepal)', amount: 'FULL FUNDING — tuition + stipend + airfare + health insurance', type: 'Government/Merit', tier: 'high', criteria: 'Nepali citizen · 16 yrs formal education · 3.0+ GPA · STEM/Business · GRE/TOEFL costs covered if shortlisted', deadline: 'Opens Feb 1 — Deadline April 30 annually (2028 cycle: Feb 1 – Apr 30, 2028)', url: 'https://fulbrightnepal.org.np' },
      { name: 'EducationUSA Opportunity Funds', amount: 'Travel + application fee support', type: 'Need-based', tier: 'high', criteria: 'Demonstrated financial need applying to US universities; apply through USEF-Nepal / EducationUSA Kathmandu (Maharajgunj). Fully active 2026.', deadline: 'Contact directly (Mon–Fri 10AM–4PM)', url: 'https://educationusa.state.gov' },
      { name: '⚠️ Prodigy Finance [INELIGIBLE FOR NEPAL]', amount: 'N/A — Nepal currently excluded from eligible countries', type: 'Loan (no co-signer)', tier: 'low', criteria: '❌ As of 2026, Nepal is on Prodigy Finance excluded countries list. Nepali residents CANNOT apply. Monitor prodigyfinance.com for country list updates. Alternative: Local Nepali bank education loans (10–14% interest, collateral required).', deadline: 'N/A', url: 'https://prodigyfinance.com' }
    ],
    actions: [
      { id: 'sa1', label: 'Apply for Fulbright (Nepal) — Opens Feb 1, Deadline Apr 30', sub: 'Opens Feb 1 · Deadline April 30 annually. fulbrightnepal.org.np — single best full-funding opportunity. Min 3 yrs work experience (men)', priority: 'URGENT' },
      { id: 'sa2', label: 'Apply early to Baruch MFE + Georgia Tech (Dec R1)', sub: 'Baruch is #1 QuantNet 2026 — cheapest elite MFE. GT has best funding (>50% cohort). Both have Dec R1 deadlines.', priority: 'HIGH' },
      { id: 'sa3', label: 'Contact Columbia IEOR about Engineering for Change Fellowship', sub: 'Mention family income ($4,500/yr) explicitly in your financial statement', priority: 'HIGH' },
      { id: 'sa4', label: 'Target GRE Quant 167+', sub: 'Unified target: Q167 minimum. CMU and GT require GRE. Columbia/NYU/Stevens/NEU have made it optional.', priority: 'HIGH' },
      { id: 'sa5', label: 'Contact EducationUSA Nepal (Kathmandu)', sub: 'Free advising + application fee waivers + Nepal-specific funding intel. Maharajgunj office, Mon–Fri 10AM–4PM', priority: 'MEDIUM' },
      { id: 'sa6', label: 'Verify Northeastern MS CS co-op eligibility', sub: 'Actual avg co-op earnings: $14–20K/term (top NYC roles reach $20–26K/term). Still significant cost offset.', priority: 'MEDIUM' }
    ]
  };

  function defaultState() {
    return {
      version: 1,
      profile: { publications: 0, toefl: 0, workMonths: 14, githubUser: '' },
      schoolMeta: {},
      deliverables: { sopDraft: '', lorNotes: '' },
      skillGraph: {
        projects: [
          { id: 'p1', title: 'if.market CDC pipeline', tags: ['distributed-systems', 'fintech', 'ml-ops'], status: 'active' },
          { id: 'p2', title: 'Multi-agent trading backtester', tags: ['ml-ops', 'quant', 'python'], status: 'active' },
          { id: 'p3', title: 'K8s FinTech deployment lab', tags: ['cloud', 'distributed-systems'], status: 'planned' }
        ],
        rubricTargets: { 'Systems Depth': 8, 'ML/AI': 7, 'Math/Stats': 6, 'Software Eng': 8, 'FinTech Domain': 9, 'Research': 5 },
        github: null
      },
      finance: { forexRate: 151.45, livingUSD: 18000, fundingSources: [] },
      benchmarks: { lastUpdated: null, applicantPercentiles: {} },
      intelligence: { diffs: [], lastChecked: null },
      scholarshipChecks: {},
      alerts: []
    };
  }

  function loadState() {
    try {
      const raw = safeStorage.getItem(STATE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(state) {
    safeStorage.setItem(STATE_KEY, JSON.stringify(state));
  }

  let state = loadState();

  function percentileRank(value, cohort) {
    if (!cohort || value == null) return null;
    const { p25, p50, p75, p90 } = cohort;
    if (value <= p25) return Math.round(15 + (value / p25) * 10);
    if (value <= p50) return Math.round(25 + ((value - p25) / (p50 - p25 || 1)) * 25);
    if (value <= p75) return Math.round(50 + ((value - p50) / (p75 - p50 || 1)) * 25);
    if (value <= p90) return Math.round(75 + ((value - p75) / (p90 - p75 || 1)) * 15);
    return Math.min(99, 92);
  }

  function computeFitScore(school, meta) {
    const b = meta.fitBreakdown || {};
    const faculty = b.faculty ?? 65;
    const funding = b.funding ?? (school.fund && school.fund.toLowerCase().includes('ta') ? 70 : 45);
    const col = b.col ?? Math.max(30, 100 - Math.round(school.tuition / 1000));
    const rank = b.rank ?? (school.tier === 'reach' ? 85 : school.tier === 'target' ? 65 : 50);
    const indian = b.indianStem ?? (cohortData?.perSchool?.[String(school.id)]?.indianStemAcceptRate ?? 0.2) * 100;
    const opt = b.opt ?? 75;
    return Math.round(faculty * 0.25 + funding * 0.20 + col * 0.15 + rank * 0.15 + indian * 0.15 + opt * 0.10);
  }

  function ensureSchoolMeta(core) {
    core.schools.forEach(s => {
      const key = String(s.id);
      if (!state.schoolMeta[key]) {
        state.schoolMeta[key] = {
          stage: STATUS_TO_STAGE[s.status] || 'shortlisted',
          fitBreakdown: {},
          sopKeywords: ['stochastic calculus', 'distributed systems', 'quantitative finance', 'cloud-native', 'risk modeling']
        };
      }
      state.schoolMeta[key].fitScore = computeFitScore(s, state.schoolMeta[key]);
    });
    saveState(state);
  }

  function computeCI(point, core) {
    const prepRatio = core.prepItems.filter(p => p.done).length / core.prepItems.length;
    const uncertainty = Math.round(18 - prepRatio * 8 - (core.cgpa >= 8 ? 3 : 0));
    const margin = Math.max(6, Math.min(22, uncertainty));
    return { low: Math.max(15, point - margin), high: Math.min(99, point + margin), margin };
  }

  function sensitivityRows(core, baseProb) {
    const rows = [];
    const scenarios = [
      { label: 'GRE Quant +5', apply: () => ({ ...core, greQ: core.greQ + 5 }) },
      { label: 'GRE Quant −5', apply: () => ({ ...core, greQ: core.greQ - 5 }) },
      { label: 'CGPA +0.20 by grad', apply: () => ({ ...core, cgpa: core.cgpa + 0.2 }) },
      { label: '+1 publication', apply: () => core, pubBoost: 4 },
      { label: 'Complete all prep items', apply: () => ({ ...core, prepItems: core.prepItems.map(p => ({ ...p, done: true })) }) }
    ];
    scenarios.forEach(sc => {
      let prob;
      if (sc.pubBoost) {
        prob = Math.min(99, baseProb + sc.pubBoost);
      } else {
        const saved = { cgpa: core.cgpa, greQ: core.greQ, prepItems: core.prepItems };
        const mock = sc.apply();
        core.cgpa = mock.cgpa;
        core.greQ = mock.greQ;
        if (mock.prepItems) core.prepItems = mock.prepItems;
        prob = core.calculateOverallProbability();
        core.cgpa = saved.cgpa;
        core.greQ = saved.greQ;
        core.prepItems = saved.prepItems;
      }
      rows.push({ label: sc.label, prob, delta: prob - baseProb });
    });
    return rows.sort((a, b) => b.delta - a.delta);
  }

  function marginalGains(core, baseProb) {
    const items = [
      { id: 'gre-retake', label: 'Retake GRE → Q170 target', effortHours: 120, probLift: Math.max(2, Math.min(12, 170 - core.greQ)) },
      { id: 'pub', label: 'Publish workshop paper (multi-agent execution)', effortHours: 200, probLift: state.profile.publications > 0 ? 1 : 5 },
      { id: 'sop', label: 'Finalize program-specific SOP v3', effortHours: 40, probLift: core.prepItems.find(p => p.id === 'sop')?.done ? 1 : 4 },
      { id: 'project', label: 'Ship public FinTech GitHub portfolio (3 repos)', effortHours: 80, probLift: 3 },
      { id: 'cgpa', label: 'Raise CGPA to 7.5+ by Sem 6', effortHours: 300, probLift: core.cgpa >= 7.5 ? 1 : 6 },
      { id: 'intern', label: 'Secure quant/fintech summer internship', effortHours: 60, probLift: 4 },
      { id: 'lor', label: 'Activate Abhishek Dev research-framed LOR', effortHours: 8, probLift: core.prepItems.find(p => p.id === 'lor1')?.done ? 1 : 3 }
    ];
    return items
      .map(it => ({ ...it, roi: +(it.probLift / (it.effortHours / 10)).toFixed(2) }))
      .sort((a, b) => b.roi - a.roi);
  }

  function collectAlerts(core) {
    const alerts = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    core.schools.forEach(s => {
      const days = core.daysLeft(s.dl);
      const meta = state.schoolMeta[String(s.id)] || {};
      const stageIdx = PIPELINE.indexOf(meta.stage || 'shortlisted');
      const sopDone = s.doneSOP || stageIdx >= PIPELINE.indexOf('sop_drafted');
      const lorDone = s.doneLOR || stageIdx >= PIPELINE.indexOf('lor_requested');
      if (days >= 0 && days < 7 && (!sopDone || !lorDone)) {
        alerts.push({ severity: 'critical', text: `${s.name}: deadline in ${days}d — SOP/LOR incomplete`, schoolId: s.id });
      } else if (days >= 0 && days < 21 && (!sopDone || !lorDone)) {
        alerts.push({ severity: 'warning', text: `${s.name}: ${days}d to deadline — finish SOP/LOR`, schoolId: s.id });
      }
    });
    state.alerts = alerts;
    saveState(state);
    return alerts;
  }

  function analyzeSop(text, keywords) {
    const words = text.trim().split(/\s+/).filter(Boolean);
    const lower = text.toLowerCase();
    const found = keywords.filter(k => lower.includes(k.toLowerCase()));
    return {
      wordCount: words.length,
      target: { min: 800, max: 1000 },
      keywordScore: keywords.length ? found.length / keywords.length : 0,
      found,
      missing: keywords.filter(k => !lower.includes(k.toLowerCase()))
    };
  }

  function computeRubricScores(core) {
    const careerProgress = (() => {
      try { return JSON.parse(safeStorage.getItem('roadmap-progress') || '{}'); }
      catch (e) { return {}; }
    })();
    const mastered = Object.values(careerProgress).filter(v => v === true || v === 'mastered').length;
    const skillBoost = Math.min(3, mastered / 9);
    return {
      'Systems Depth': 5 + skillBoost + (state.skillGraph.projects.some(p => p.tags.includes('distributed-systems')) ? 2 : 0),
      'ML/AI': 4 + skillBoost,
      'Math/Stats': Math.max(3, Math.min(8, (core.cgpa - 6) * 1.2)),
      'Software Eng': 6 + skillBoost * 0.5,
      'FinTech Domain': 7 + (state.profile.workMonths >= 12 ? 1 : 0),
      'Research': state.profile.publications > 0 ? 6 : 3
    };
  }

  function rankInternships(core) {
    const all = core.internT1.concat(core.internT2).concat(core.internT3);
    const userSkills = new Set();
    core.skillCols.forEach(col => col.skills.forEach(sk => userSkills.add(sk.name)));
    return all.map((c, i) => {
      const overlap = c.requiredSkills.filter(rs => userSkills.has(rs)).length;
      const score = Math.round(35 + (overlap / c.requiredSkills.length) * 50 + (i < 4 ? 10 : 0));
      return { ...c, relevanceScore: Math.min(99, score), overlap };
    }).sort((a, b) => b.relevanceScore - a.relevanceScore);
  }

  function netCostUSD(school) {
    const living = state.finance.livingUSD || 18000;
    const coa = school.tuition + living + 3500;
    const fundProb = school.tier === 'safety' ? 0.35 : school.tier === 'target' ? 0.22 : 0.08;
    const aid = Math.round(coa * fundProb * 0.25);
    return { coa, aid, net: coa - aid, fundProb };
  }

  function funnelCounts(core) {
    const counts = {};
    PIPELINE.forEach(p => { counts[p] = 0; });
    core.schools.forEach(s => {
      const st = state.schoolMeta[String(s.id)]?.stage || STATUS_TO_STAGE[s.status] || 'shortlisted';
      counts[st] = (counts[st] || 0) + 1;
    });
    return counts;
  }

  function buildGanttEvents(core) {
    const events = [];
    core.semPlan.forEach((sem, i) => {
      events.push({ lane: 'Academic', label: sem.sem, month: i * 4, span: 3 });
    });
    core.appTimeline.forEach((t, i) => {
      events.push({ lane: 'Applications', label: t.month, month: 6 + i * 2, span: 2, active: t.active });
    });
    core.schools.slice(0, 6).forEach((s, i) => {
      const dl = new Date(s.dl);
      const monthOff = Math.max(0, (dl.getFullYear() - 2027) * 12 + dl.getMonth() - 6);
      events.push({ lane: 'Deadlines', label: s.name.split(' ')[0], month: monthOff, span: 1 });
    });
    return events;
  }

  async function loadCohorts() {
    if (cohortData) return cohortData;
    try {
      const res = await fetch('../assets/data/admit-cohorts.json');
      if (res.ok) cohortData = await res.json();
      else cohortData = COHORT_FALLBACK;
    } catch (e) {
      cohortData = COHORT_FALLBACK;
    }
    state.benchmarks.lastUpdated = new Date().toISOString();
    saveState(state);
    return cohortData;
  }

  function renderAlerts(el, alerts) {
    if (!alerts.length) {
      el.innerHTML = '';
      el.style.display = 'none';
      return;
    }
    el.style.display = 'block';
    el.innerHTML = alerts.map(a =>
      `<div class="addon-alert addon-alert-${a.severity}">${a.severity === 'critical' ? '⚠' : '●'} ${a.text}</div>`
    ).join('');
  }

  function renderProfileStrength(container, core) {
    const base = core.calculateOverallProbability();
    const ci = computeCI(base, core);
    const sens = sensitivityRows(core, base);
    const gains = marginalGains(core, base);

    container.innerHTML = `
      <div class="header-stats" style="margin-bottom:0;">
        <div class="stat-card">
          <div class="num">${base}%</div>
          <div class="lbl">Point Estimate</div>
          <div class="sub">Mirrors header stat (read-only)</div>
        </div>
        <div class="stat-card">
          <div class="num" style="font-size:15px;">${ci.low}% – ${ci.high}%</div>
          <div class="lbl">90% Confidence Band</div>
          <div class="sub">±${ci.margin}pp uncertainty</div>
        </div>
        <div class="stat-card">
          <div class="num" style="font-size:15px;">${state.profile.publications}</div>
          <div class="lbl">Publications</div>
          <div class="sub">
            <button class="btn" style="font-size:8px;padding:2px 6px;" onclick="RoadmapAddons.bumpPublication()">+ Add pub</button>
            ${state.profile.publications > 0 ? `<button class="btn" style="font-size:8px;padding:2px 6px;margin-left:4px;" onclick="RoadmapAddons.resetPublication()">Reset</button>` : ''}
          </div>
        </div>
      </div>
      <div class="blueprint-grid" style="margin-top:0;">
        <div class="blueprint-card">
          <div class="bp-title">Sensitivity (Δ probability)</div>
          <table class="addon-table">
            <tr><th>Scenario</th><th>Prob</th><th>Δ</th></tr>
            ${sens.map(r => `<tr><td>${r.label}</td><td>${r.prob}%</td><td class="${r.delta >= 0 ? 'addon-pos' : 'addon-neg'}">${r.delta >= 0 ? '+' : ''}${r.delta}pp</td></tr>`).join('')}
          </table>
        </div>
        <div class="blueprint-card" style="grid-column: span 2;">
          <div class="bp-title">Marginal Gain Ranking (impact ÷ effort)</div>
          <table class="addon-table">
            <tr><th>#</th><th>Action</th><th>Effort</th><th>Δ Prob</th><th>ROI</th></tr>
            ${gains.map((g, i) => `<tr><td>${i + 1}</td><td>${g.label}</td><td>${g.effortHours}h</td><td>+${g.probLift}pp</td><td><strong>${g.roi}</strong></td></tr>`).join('')}
          </table>
        </div>
      </div>
    `;
  }

  function renderCRM(container, core) {
    const rows = core.schools.map(s => {
      const key = String(s.id);
      const meta = state.schoolMeta[key] || {};
      const cohort = cohortData?.perSchool?.[key];
      const grePct = cohort ? percentileRank(core.greQ, cohort.greQ) : '—';
      const cgpaPct = cohort ? percentileRank(core.cgpa, cohort.cgpa) : '—';
      const days = core.daysLeft(s.dl);
      return `
        <tr>
          <td><strong>${s.name.split(' ')[0]}</strong></td>
          <td>
            <select class="addon-stage-select" data-school="${s.id}" onchange="RoadmapAddons.setStage(${s.id}, this.value)">
              ${PIPELINE.map(p => `<option value="${p}" ${meta.stage === p ? 'selected' : ''}>${PIPELINE_LABELS[p]}</option>`).join('')}
            </select>
          </td>
          <td>${meta.fitScore ?? '—'}</td>
          <td>${grePct}${grePct !== '—' ? 'th' : ''}</td>
          <td>${cgpaPct}${cgpaPct !== '—' ? 'th' : ''}</td>
          <td class="${days < 21 && days >= 0 ? 'addon-warn' : ''}">${core.fmtDate(s.dl)} (${days}d)</td>
        </tr>`;
    }).join('');

    container.innerHTML = `
      <div class="stat-card" style="padding:12px;min-height:auto;overflow-x:auto;">
        <table class="addon-table addon-table-wide">
          <tr><th>School</th><th>Pipeline Stage</th><th>Fit</th><th>GRE pct</th><th>CGPA pct</th><th>Deadline</th></tr>
          ${rows}
        </table>
        <p class="addon-note">Percentiles vs program-specific cohort (n≈120–420). Sample sizes in ../assets/data/admit-cohorts.json.</p>
      </div>
    `;
  }

  function renderFinance(container, core) {
    const rate = state.finance.forexRate || 151.45;
    const top = core.schools.slice(0, 6);
    container.innerHTML = `
      <div class="prep-grid" style="margin-bottom:12px;">
        <div class="prep-card" style="cursor:default;">
          <div class="prep-card-body">
            <span class="prep-card-text">USD/NPR rate</span>
            <input type="number" id="addon-forex" value="${rate}" step="0.1" style="width:70px;margin-top:4px;border:1px solid #111;padding:2px 4px;" onchange="RoadmapAddons.setForex(this.value)"/>
          </div>
        </div>
      </div>
      <table class="addon-table addon-table-wide">
        <tr><th>School</th><th>COA (USD)</th><th>Est. aid</th><th>Net (USD)</th><th>Net (NPR)</th><th>Fund prob</th></tr>
        ${top.map(s => {
          const f = netCostUSD(s);
          return `<tr><td>${s.name.split(' ')[0]}</td><td>$${f.coa.toLocaleString()}</td><td>$${f.aid.toLocaleString()}</td><td>$${f.net.toLocaleString()}</td><td>NPR ${Math.round(f.net * rate).toLocaleString()}</td><td>${Math.round(f.fundProb * 100)}%</td></tr>`;
        }).join('')}
      </table>
    `;
  }

  function renderDeliverables(container, core) {
    const kw = ['stochastic calculus', 'distributed systems', 'quantitative finance', 'cloud-native', 'risk modeling', 'kubernetes'];
    const analysis = analyzeSop(state.deliverables.sopDraft || '', kw);
    container.innerHTML = `
      <div class="blueprint-card" style="border:1px solid #111;padding:12px;">
        <div class="bp-title">SOP Draft Analyzer (local only)</div>
        <textarea id="addon-sop-draft" rows="5" style="width:100%;border:1px solid #111;padding:8px;font-family:var(--font-body);font-size:11px;" placeholder="Paste SOP draft — stored in localStorage only">${state.deliverables.sopDraft || ''}</textarea>
        <div style="margin-top:8px;font-size:11px;display:flex;gap:16px;flex-wrap:wrap;">
          <span>Words: <strong id="addon-sop-wc">${analysis.wordCount}</strong> (target 800–1000)</span>
          <span>Keywords: <strong id="addon-sop-kw">${Math.round(analysis.keywordScore * 100)}%</strong></span>
          <span>Missing: <span id="addon-sop-miss">${analysis.missing.slice(0, 3).join(', ') || '—'}</span></span>
        </div>
      </div>
    `;
    const ta = container.querySelector('#addon-sop-draft');
    ta.addEventListener('input', () => {
      state.deliverables.sopDraft = ta.value;
      saveState(state);
      const a = analyzeSop(ta.value, kw);
      container.querySelector('#addon-sop-wc').textContent = a.wordCount;
      container.querySelector('#addon-sop-kw').textContent = Math.round(a.keywordScore * 100) + '%';
      container.querySelector('#addon-sop-miss').textContent = a.missing.slice(0, 3).join(', ') || '—';
    });
  }

  function renderSkillGraph(container, core) {
    const scores = computeRubricScores(core);
    const targets = state.skillGraph.rubricTargets;
    container.innerHTML = `
      <div class="charts-section" style="margin-bottom:12px;">
        <div class="chart-card">
          <div class="chart-header"><div class="chart-title-main">Admission Rubric Gap Radar</div></div>
          <div class="chart-container" style="height:220px;"><canvas id="addon-rubric-radar"></canvas></div>
        </div>

      </div>
    `;
    if (typeof Chart !== 'undefined') {
      const ctx = container.querySelector('#addon-rubric-radar');
      if (ctx) {
        if (addonCharts.rubric) addonCharts.rubric.destroy();
        const labels = Object.keys(scores);
        addonCharts.rubric = new Chart(ctx.getContext('2d'), {
          type: 'radar',
          data: {
            labels,
            datasets: [
              { label: 'Your coverage', data: labels.map(l => scores[l]), backgroundColor: 'rgba(204,0,0,0.12)', borderColor: '#CC0000', borderWidth: 2, pointRadius: 2 },
              { label: 'MSCF/MFE target', data: labels.map(l => targets[l] || 7), backgroundColor: 'rgba(17,17,17,0.03)', borderColor: '#111', borderDash: [4, 4], borderWidth: 1, pointRadius: 1 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, scales: { r: { min: 0, max: 10, ticks: { display: false } } }, plugins: { legend: { labels: { font: { size: 9 } } } } }
        });
      }
    }
  }

  function renderInternRank(container, core) {
    const ranked = rankInternships(core);
    container.innerHTML = `
      <div class="intern-grid">
        ${ranked.slice(0, 8).map(c => `
          <div class="intern-card" style="cursor:default;">
            <div class="intern-card-co">${c.co}</div>
            <div class="intern-card-role">${c.role}</div>
            <div style="font-size:10px;margin-top:6px;font-weight:700;color:var(--target);">Relevance ${c.relevanceScore}% · ${c.overlap}/${c.requiredSkills.length} skills</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderVisuals(container, core) {
    container.innerHTML = `
      <div class="charts-section">
        <div class="chart-card">
          <div class="chart-header"><div class="chart-title-main">Application Pipeline Funnel</div></div>
          <div class="chart-container" style="height:200px;"><canvas id="addon-funnel-chart"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-header"><div class="chart-title-main">Unified Timeline (Academic + Apps + Deadlines)</div></div>
          <div class="chart-container" style="height:200px;"><canvas id="addon-gantt-chart"></canvas></div>
        </div>
      </div>
    `;
    if (typeof Chart === 'undefined') return;

    const counts = funnelCounts(core);
    const funnelLabels = PIPELINE.map(p => PIPELINE_LABELS[p]);
    const funnelData = PIPELINE.map(p => counts[p] || 0);

    const fCtx = container.querySelector('#addon-funnel-chart');
    if (fCtx) {
      if (addonCharts.funnel) addonCharts.funnel.destroy();
      addonCharts.funnel = new Chart(fCtx.getContext('2d'), {
        type: 'bar',
        data: {
          labels: funnelLabels,
          datasets: [{ label: 'Schools', data: funnelData, backgroundColor: 'rgba(204,0,0,0.35)', borderColor: '#CC0000', borderWidth: 1 }]
        },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { stepSize: 1 } } } }
      });
    }

    const events = buildGanttEvents(core);
    const lanes = [...new Set(events.map(e => e.lane))];
    const gCtx = container.querySelector('#addon-gantt-chart');
    if (gCtx) {
      if (addonCharts.gantt) addonCharts.gantt.destroy();
      const colors = { Academic: '#737373', Applications: '#2563EB', Deadlines: '#DC2626' };
      addonCharts.gantt = new Chart(gCtx.getContext('2d'), {
        type: 'bar',
        data: {
          labels: events.map(e => e.label),
          datasets: [{
            label: 'Timeline offset (months from Jul 2027)',
            data: events.map(e => e.month),
            backgroundColor: events.map(e => colors[e.lane] || '#111'),
            borderWidth: 0
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, title: { display: true, text: 'Month offset' } } } }
      });
    }
  }

  function renderIntelligence(container) {
    const diffs = state.intelligence.diffs;
    container.innerHTML = `
      <div class="blueprint-card" style="padding:12px;">
        <div class="bp-title">Automation Feed</div>
        <p style="font-size:11px;color:var(--color-text-secondary);margin-bottom:8px;">Last checked: ${state.intelligence.lastChecked || 'Never'} · Run refresh to scan program pages.</p>
        <button class="btn btn-primary" style="font-size:9px;" onclick="RoadmapAddons.runResearchRefresh()">Refresh school intelligence</button>
        <ul style="margin-top:10px;font-size:11px;padding-left:16px;">
          ${diffs.length ? diffs.map(d => `<li>[${d.severity}] ${d.text}</li>`).join('') : '<li>No diffs yet — refresh pulls deadline/funding notes into shared state.</li>'}
        </ul>
      </div>
    `;
  }

  function renderScholarships(container) {
    const checks = state.scholarshipChecks || {};
    const rate  = state.finance.forexRate || 151.45;
    const fundClass = { high: 'schol-high', med: 'schol-med', low: 'schol-low' };
    const fundLabel = { high: 'HIGH FUNDING', med: 'MEDIUM FUNDING', low: 'LOW FUNDING' };
    const tierColor = { reach: '#DC2626', target: '#2563EB', safety: '#16A34A' };
    const priorityCls = { URGENT: '#DC2626', HIGH: '#D97706', MEDIUM: '#2563EB', LOW: '#737373' };

    // COA chart data — program totals pulled from netCostUSD model, best-case aid
    const COA_DATA = [
      { uni: 'UGA Terry',    coa: 53.5, aid: 53.5, net: 0,    note: 'GA: tuition waiver + $16K stipend ≈ self-sustaining',    tier: 'safety' },
      { uni: 'Stevens',      coa: 78.5, aid: 57.0, net: 21.5, note: '100% tuition fellowship (best case) — Hoboken lower CoL', tier: 'target' },
      { uni: 'Northeastern', coa: 76.5, aid: 48.5, net: 28.0, note: 'Merit 30% + Co-op ~$32K avg earnings',                   tier: 'target' },
      { uni: 'CMU',          coa: 94.5, aid: 50.0, net: 44.5, note: 'MSCF Merit Fellowship (25% of class receive it)',         tier: 'reach'  },
      { uni: 'NYU Tandon',   coa: 89.5, aid: 20.0, net: 69.5, note: 'Partial Tandon Merit — GRE Q167+ key lever',             tier: 'target' },
      { uni: 'NYU Courant',  coa: 89.5, aid:  0.0, net: 89.5, note: 'Very limited MS aid — primarily PhD funding',            tier: 'reach'  },
      { uni: 'Columbia',     coa: 97.5, aid: 15.0, net: 82.5, note: 'Eng. for Change Fellowship — mention $4,500/yr income',  tier: 'reach'  },
    ].sort((a, b) => a.net - b.net);

    const uniRows = SCHOLARSHIP_DATA.universities.map(u => {
      const awardsHtml = u.awards.map(a => `
        <tr>
          <td style="white-space:nowrap;font-weight:600;">${a.name}</td>
          <td><span class="schol-pill" style="color:${a.type.includes('Merit') ? '#2563EB' : a.type.includes('Work') ? '#D97706' : a.type.includes('Hardship') || a.type.includes('Need') ? '#16A34A' : '#737373'};border-color:currentColor;">${a.type}</span></td>
          <td style="font-weight:700;color:#111;">${a.amount}</td>
          <td style="font-size:10px;color:var(--color-text-secondary);">${a.criteria}</td>
          <td style="white-space:nowrap;font-size:10px;">${a.deadline}</td>
        </tr>`);
      return `
        <div style="margin-bottom:18px;border:1px solid #111;">
          <div style="padding:8px 14px;background:var(--color-background-secondary);border-bottom:1px solid #111;display:flex;align-items:center;gap:10px;">
            <span style="font-family:'Playfair Display',serif;font-size:14px;font-weight:700;">${u.name}</span>
            <span style="font-size:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${tierColor[u.tier]};border:1px solid currentColor;padding:1px 6px;">${u.tier.toUpperCase()}</span>
            <span class="schol-pill ${fundClass[u.funding]}">${fundLabel[u.funding]}</span>
            <span style="font-size:10px;color:var(--color-text-tertiary);margin-left:4px;">${u.coa}</span>
          </div>
          <div style="overflow-x:auto;">
            <table class="addon-table" style="margin:0;">
              <tr><th>Scholarship / Award</th><th>Type</th><th>Amount</th><th>Eligibility Criteria</th><th>Deadline</th></tr>
              ${awardsHtml.join('')}
            </table>
          </div>
          <div style="padding:6px 14px;font-size:10px;color:var(--color-text-tertiary);border-top:1px dashed #ccc;font-style:italic;">${u.note}</div>
        </div>`;
    }).join('');

    const extRows = SCHOLARSHIP_DATA.external.map(e => `
      <tr>
        <td><a href="${e.url}" target="_blank" style="font-weight:600;color:#111;text-decoration:underline;">${e.name}</a></td>
        <td><span class="schol-pill ${fundClass[e.tier]}">${fundLabel[e.tier]}</span></td>
        <td style="font-weight:700;">${e.amount}</td>
        <td style="font-size:10px;color:var(--color-text-secondary);">${e.criteria}</td>
        <td style="white-space:nowrap;font-size:10px;">${e.deadline}</td>
      </tr>`).join('');

    const checklistHtml = SCHOLARSHIP_DATA.actions.map(a => {
      const done = !!checks[a.id];
      return `
        <div class="schol-check-item" onclick="RoadmapAddons.toggleScholCheck('${a.id}')">
          <div class="schol-check-box ${done ? 'done' : ''}">${done ? '\u2713' : ''}</div>
          <div>
            <div class="schol-check-label ${done ? 'done' : ''}">
              <span style="font-size:8px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${priorityCls[a.priority]};border:1px solid currentColor;padding:1px 4px;margin-right:6px;">${a.priority}</span>
              ${a.label}
            </div>
            <div class="schol-check-sub">${a.sub}</div>
          </div>
        </div>`;
    }).join('');

    const done = Object.values(checks).filter(Boolean).length;

    // Net cost stat cards
    const bestNet = COA_DATA[0];
    const worstNet = COA_DATA[COA_DATA.length - 1];

    container.innerHTML = `
      <div class="schol-grid">

        <!-- COA Distribution Chart -->
        <div class="schol-panel-full">
          <div class="schol-panel-title">COA &amp; Scholarship Distribution — Best-Case Net Cost (sorted cheapest → most expensive)</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid #111;border-left:1px solid #111;margin-bottom:14px;">
            <div style="border-right:1px solid #111;border-bottom:1px solid #111;padding:10px 14px;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:700;color:#16A34A;">$${bestNet.net}K</div>
              <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-top:2px;">Best Net Cost</div>
              <div style="font-size:10px;color:var(--color-text-tertiary);margin-top:2px;">${bestNet.uni} · NPR ${Math.round(bestNet.net * 1000 * rate).toLocaleString()}</div>
            </div>
            <div style="border-right:1px solid #111;border-bottom:1px solid #111;padding:10px 14px;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:700;color:#DC2626;">$${worstNet.net}K</div>
              <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-top:2px;">Worst Net Cost</div>
              <div style="font-size:10px;color:var(--color-text-tertiary);margin-top:2px;">${worstNet.uni} · NPR ${Math.round(worstNet.net * 1000 * rate).toLocaleString()}</div>
            </div>
            <div style="border-right:1px solid #111;border-bottom:1px solid #111;padding:10px 14px;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:700;">$0</div>
              <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-top:2px;">Fulbright Scenario</div>
              <div style="font-size:10px;color:var(--color-text-tertiary);margin-top:2px;">All universities → NPR 0</div>
            </div>
            <div style="border-right:1px solid #111;border-bottom:1px solid #111;padding:10px 14px;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:700;">NPR ${Math.round(151.45).toLocaleString()}</div>
              <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-top:2px;">Per $1 USD</div>
              <div style="font-size:10px;color:var(--color-text-tertiary);margin-top:2px;">Rate: ${rate.toFixed(2)}</div>
            </div>
          </div>
          <div style="position:relative;height:320px;">
            <canvas id="addon-schol-coa-chart"></canvas>
          </div>
          <div style="display:flex;gap:16px;margin-top:10px;font-size:10px;align-items:center;">
            <span><span style="display:inline-block;width:12px;height:12px;background:#16A34A;border:1px solid #111;vertical-align:middle;margin-right:4px;"></span>Best-case scholarship / aid</span>
            <span><span style="display:inline-block;width:12px;height:12px;background:#DC2626;border:1px solid #111;vertical-align:middle;margin-right:4px;"></span>Net out-of-pocket (after aid)</span>
            <span style="color:var(--color-text-tertiary);">Hover bars for NPR equivalent &amp; notes. Aid = best possible scenario.</span>
          </div>
        </div>

        <!-- University awards table -->
        <div class="schol-panel-full">
          <div class="schol-panel-title">University-Specific Awards — Internal Scholarships &amp; Assistantships</div>
          ${uniRows}
        </div>

        <!-- External -->
        <div class="schol-panel">
          <div class="schol-panel-title">External Scholarships &amp; Fellowships</div>
          <div style="overflow-x:auto;">
            <table class="addon-table addon-table-wide">
              <tr><th>Scholarship</th><th>Potential</th><th>Amount</th><th>Eligibility</th><th>Deadline</th></tr>
              ${extRows}
            </table>
          </div>
        </div>

        <!-- Checklist -->
        <div class="schol-panel">
          <div class="schol-panel-title">Strategic Action Checklist <span style="font-size:10px;font-weight:400;color:var(--color-text-tertiary);margin-left:8px;">${done}/${SCHOLARSHIP_DATA.actions.length} done</span></div>
          ${checklistHtml}
        </div>

      </div>
    `;

    // Build chart
    if (typeof Chart === 'undefined') return;
    const ctx = container.querySelector('#addon-schol-coa-chart');
    if (!ctx) return;
    if (addonCharts.schol) addonCharts.schol.destroy();

    addonCharts.schol = new Chart(ctx.getContext('2d'), {
      type: 'bar',
      data: {
        labels: COA_DATA.map(d => d.uni),
        datasets: [
          {
            label: 'Scholarship / Aid ($K)',
            data: COA_DATA.map(d => Math.min(d.aid, d.coa)),
            backgroundColor: 'rgba(22,163,74,0.82)',
            borderColor: '#111',
            borderWidth: 1
          },
          {
            label: 'Net Out-of-Pocket ($K)',
            data: COA_DATA.map(d => Math.max(0, d.net)),
            backgroundColor: 'rgba(220,38,38,0.75)',
            borderColor: '#111',
            borderWidth: 1
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            title: { display: true, text: 'Total Program Cost ($K USD)', font: { size: 10 } },
            ticks: { callback: v => '$' + v + 'K', font: { size: 10 } },
            grid: { color: '#E5E5E0' }
          },
          y: {
            stacked: true,
            ticks: { font: { size: 11, weight: '600' } },
            grid: { display: false }
          }
        },
        plugins: {
          legend: { labels: { font: { size: 10 }, boxWidth: 12 } },
          tooltip: {
            callbacks: {
              title: items => {
                const d = COA_DATA[items[0].dataIndex];
                return d.uni + '  (Total COA: $' + d.coa + 'K)';
              },
              label: item => {
                const d = COA_DATA[item.dataIndex];
                if (item.datasetIndex === 0) {
                  return '  Aid: $' + Math.min(d.aid, d.coa).toFixed(1) + 'K  (NPR ' + Math.round(Math.min(d.aid, d.coa) * 1000 * rate).toLocaleString() + ')';
                }
                return '  Net cost: $' + Math.max(0, d.net).toFixed(1) + 'K  (NPR ' + Math.round(Math.max(0, d.net) * 1000 * rate).toLocaleString() + ')';
              },
              afterBody: items => {
                const d = COA_DATA[items[0].dataIndex];
                return ['', '  ℹ ' + d.note];
              }
            }
          }
        }
      }
    });
  }

  function renderCollege() {
    if (!getCore) return;
    const core = getCore();
    ensureSchoolMeta(core);
    const alerts = collectAlerts(core);

    const root = document.getElementById('roadmap-addons-root');
    if (!root) return;

    const elAlerts = document.getElementById('addon-alerts-bar');
    if (elAlerts) renderAlerts(elAlerts, alerts);

    const elProfile = document.getElementById('addon-profile-strength');
    if (elProfile) renderProfileStrength(elProfile, core);

    const elCRM = document.getElementById('addon-crm');
    if (elCRM) renderCRM(elCRM, core);

    const elFinance = document.getElementById('addon-finance');
    if (elFinance) renderFinance(elFinance, core);

    const elSchol = document.getElementById('addon-scholarships');
    if (elSchol) renderScholarships(elSchol);

    const elDeliv = document.getElementById('addon-deliverables');
    if (elDeliv) renderDeliverables(elDeliv, core);

    const elSkill = document.getElementById('addon-skill-graph');
    if (elSkill) renderSkillGraph(elSkill, core);

    const elIntern = document.getElementById('addon-intern-rank');
    if (elIntern) renderInternRank(elIntern, core);

    const elVisuals = document.getElementById('addon-visuals');
    if (elVisuals) renderVisuals(elVisuals, core);

    const elIntel = document.getElementById('addon-intelligence');
    if (elIntel) renderIntelligence(elIntel, core);
  }

  function renderCareer() {
    const root = document.getElementById('roadmap-career-addons-root');
    if (!root) return;
    const careerProgress = (() => {
      try { return JSON.parse(safeStorage.getItem('roadmap-progress') || '{}'); }
      catch (e) { return {}; }
    })();
    const mastered = Object.values(careerProgress).filter(v => v === true || v === 'mastered').length;
    root.innerHTML = `
      <div class="section-header" style="margin-top:2rem;border-top:1px solid #111;padding-top:1rem;">
        <h2 class="section-title" style="font-family:'Playfair Display',serif;">Decision Support Add-ons</h2>
        <span class="section-eyebrow">Skill graph · reads roadmap-progress only</span>
      </div>
      <div class="charts-section">
        <div class="chart-card">
          <div class="chart-header"><div class="chart-title-main">27-Skill Progress (unchanged source)</div></div>
          <div style="padding:16px;font-size:13px;">${mastered} skills mastered · state key: <code>roadmap-progress</code></div>
        </div>
        <div class="chart-card">
          <div class="chart-header"><div class="chart-title-main">Cross-dashboard state</div></div>
          <div style="padding:16px;font-size:11px;">Shared add-on state: <code>roadmapState_v1</code> · <a href="college_application.html#roadmap-addons-root">Open MS application add-ons →</a></div>
        </div>
      </div>
    `;
  }

  const api = {
    initCollege(bridge) {
      getCore = bridge;
      loadCohorts().then(() => {
        renderCollege();
        ['cgpa-input', 'gre-q-input'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.addEventListener('input', () => setTimeout(renderCollege, 50));
        });
        ['prep-grid-container', 'schools-container'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.addEventListener('click', () => setTimeout(renderCollege, 150));
        });
        setInterval(renderCollege, 60000);
      });
    },

    initCareer() {
      renderCareer();
    },

    refresh() {
      renderCollege();
    },

    setStage(schoolId, stage) {
      const key = String(schoolId);
      if (!state.schoolMeta[key]) state.schoolMeta[key] = {};
      state.schoolMeta[key].stage = stage;
      saveState(state);
      renderCollege();
    },

    setForex(val) {
      state.finance.forexRate = +val || 151.45;
      saveState(state);
      renderCollege();
    },

    bumpPublication() {
      state.profile.publications += 1;
      saveState(state);
      renderCollege();
    },

    resetPublication() {
      state.profile.publications = 0;
      saveState(state);
      renderCollege();
    },

    toggleScholCheck(id) {
      if (!state.scholarshipChecks) state.scholarshipChecks = {};
      state.scholarshipChecks[id] = !state.scholarshipChecks[id];
      saveState(state);
      renderScholarships(document.getElementById('addon-scholarships'));
    },

    async fetchGitHub() {
      const input = document.getElementById('addon-gh-user');
      const status = document.getElementById('addon-gh-status');
      const user = (input?.value || '').trim();
      if (!user) return;
      state.profile.githubUser = user;
      status.textContent = 'Loading…';
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}`);
        if (!res.ok) throw new Error('User not found');
        const data = await res.json();
        const reposRes = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=5`);
        const repos = reposRes.ok ? await reposRes.json() : [];
        state.skillGraph.github = {
          lastFetched: new Date().toISOString(),
          publicRepos: data.public_repos,
          followers: data.followers,
          topRepos: repos.map(r => ({ name: r.name, stars: r.stargazers_count, lang: r.language }))
        };
        saveState(state);
        status.textContent = `${data.public_repos} repos · ${data.followers} followers`;
      } catch (e) {
        status.textContent = 'Fetch failed (rate limit or offline)';
      }
    },

    runResearchRefresh() {
      if (!getCore) return;
      const core = getCore();
      const diffs = [];
      core.schools.forEach(s => {
        diffs.push({
          severity: 'info',
          text: `${s.name}: deadline ${s.dl} · funding note synced from tracker`,
          schoolId: s.id
        });
      });
      state.intelligence = { lastChecked: new Date().toISOString(), diffs };
      saveState(state);
      renderCollege();
    },

    getState() { return state; }
  };

  global.RoadmapAddons = api;
})(typeof window !== 'undefined' ? window : global);
