/**
 * job-dashboard.js
 * Controls the rendering, filtering, sorting, and LocalStorage CRM tracking
 * for the Job Discovery Dashboard on the College Application Page.
 * Newsprint Aesthetic compliant: collapsed borders, sharp edges, ink-stark look.
 */

(function() {
  let currentCategory = 'india'; // 'india', 'nepal', 'worldwide'
  let searchQuery = '';
  let filterMode = 'all'; // 'all', 'remote', 'onsite', 'hybrid'
  let minSalaryThreshold = 0; // Local currency value
  let sortBy = 'relevance'; // 'relevance', 'salary', 'match', 'boost', 'yc', 'remote'
  let activeExpandedJobId = null;

  // Local storage keys
  const STORAGE_KEY_CRM = 'roadmap_job_crm_v1';
  const STORAGE_KEY_FAVORITES = 'roadmap_job_favs_v1';

  // State caches
  let crmState = {};
  let favoritesState = {};

  // Conversion rates to USD for sorting salaries
  const CONVERSION_TO_USD = {
    'india': 0.012, // 1 INR = 0.012 USD
    'nepal': 0.0075, // 1 NPR = 0.0075 USD
    'worldwide': 1.0 // Already in USD
  };

  // Load state from local storage
  function loadLocalState() {
    try {
      crmState = JSON.parse(localStorage.getItem(STORAGE_KEY_CRM) || '{}');
      favoritesState = JSON.parse(localStorage.getItem(STORAGE_KEY_FAVORITES) || '{}');
    } catch(e) {
      console.error("Failed to load local storage state for job board CRM", e);
    }
  }

  // Save CRM details for a job
  function saveJobCRM(jobId, fields) {
    if (!crmState[jobId]) crmState[jobId] = {};
    crmState[jobId] = { ...crmState[jobId], ...fields };
    localStorage.setItem(STORAGE_KEY_CRM, JSON.stringify(crmState));
    renderStats();
  }

  // Toggle favorite status
  function toggleFavorite(jobId) {
    favoritesState[jobId] = !favoritesState[jobId];
    localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(favoritesState));
    renderJobs();
    renderStats();
  }

  // Get numerical value of salary for sorting
  function parseSalaryValue(salaryStr, category) {
    if (!salaryStr || salaryStr.includes('N/A')) return 0;
    // Strip everything except numbers
    const cleanNum = parseFloat(salaryStr.replace(/[^0-9]/g, ''));
    if (isNaN(cleanNum)) return 0;
    // Convert to USD equivalent
    return cleanNum * (CONVERSION_TO_USD[category] || 1.0);
  }

  // Convert qualitative levels to numeric values for sorting
  const RATING_VALS = {
    'Strong': 3, 'Good': 2, 'Fair': 1,
    'High': 3, 'Medium': 2, 'Low': 1
  };

  // Init the dashboard markup
  function initDashboardMarkup(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <!-- Page Orientation -->
      <div class="page-intro">
        <div class="page-intro-main">
          <div class="page-kicker">Job Discovery / Career Opportunities</div>
          <div class="page-intro-title">A filtered job board that opens with the big picture.</div>
          <div class="page-intro-copy">
            The board surfaces the highest-signal jobs first, while search, sorting, and salary filters stay tucked into a compact refinement panel so the page reads quickly for new visitors.
          </div>
          <div class="page-nav">
            <a href="#job-list-cards">Opportunities</a>
            <a href="#job-refine-panel">Refine</a>
          </div>
        </div>
        <div class="page-intro-side">
          <div class="page-intro-grid">
            <div class="page-intro-cell">
              <div class="page-intro-cell-label">Primary Read</div>
              <div class="page-intro-cell-title">What's available</div>
              <div class="page-intro-cell-copy">Curated openings, bookmark state, and application progress in one place.</div>
            </div>
            <div class="page-intro-cell">
              <div class="page-intro-cell-label">Primary Action</div>
              <div class="page-intro-cell-title">Choose a region</div>
              <div class="page-intro-cell-copy">India, Nepal, and worldwide remote roles are separated into clear lanes.</div>
            </div>
            <div class="page-intro-cell">
              <div class="page-intro-cell-label">Secondary Read</div>
              <div class="page-intro-cell-title">Open the refiner</div>
              <div class="page-intro-cell-copy">Search, sort, and salary controls appear only when you need them.</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Dashboard Statistics (Newsprint Ledger System) -->
      <div class="header-stats" style="grid-template-columns: repeat(4, 1fr) !important; margin-bottom: 1.5rem !important;">
        <div class="stat-card" style="min-height: 90px !important; padding: 10px 14px !important;">
          <div>
            <div class="num" id="job-stat-total">30</div>
            <div class="lbl">Curated Opportunities</div>
          </div>
        </div>
        <div class="stat-card" style="min-height: 90px !important; padding: 10px 14px !important;">
          <div>
            <div class="num" id="job-stat-favs">0</div>
            <div class="lbl">Bookmarked Roles</div>
          </div>
        </div>
        <div class="stat-card" style="min-height: 90px !important; padding: 10px 14px !important;">
          <div>
            <div class="num" id="job-stat-applied">0</div>
            <div class="lbl">Applications Dispatched</div>
          </div>
        </div>
        <div class="stat-card" style="min-height: 90px !important; padding: 10px 14px !important;">
          <div>
            <div class="num" id="job-stat-offers">0</div>
            <div class="lbl">Offers Secured</div>
          </div>
        </div>
      </div>

      <!-- Controls & Filter Toolbar -->
      <div style="border: 1px solid #111; padding: 14px; background: var(--color-background-secondary); margin-bottom: 1.25rem;">
        <!-- Category Tabs -->
        <div class="chart-controls" style="display: flex; gap: 8px; border-bottom: 1px solid #111; padding-bottom: 12px; margin-bottom: 0; flex-wrap: wrap;">
          <button class="filter-btn active" id="btn-cat-india" onclick="window.JobDashboard.setCategory('india')">🇮🇳 India (10 Positions)</button>
          <button class="filter-btn" id="btn-cat-nepal" onclick="window.JobDashboard.setCategory('nepal')">🇳🇵 Nepal (10 Positions)</button>
          <button class="filter-btn" id="btn-cat-worldwide" onclick="window.JobDashboard.setCategory('worldwide')">🌐 Worldwide Remote (10 Positions)</button>
        </div>
        <details class="support-panel" id="job-refine-panel" open style="margin: 12px 0 0;">
          <summary>
            <span>Refine results</span>
            <span style="font-family: var(--font-mono); font-size: 9px; text-transform: uppercase; color: var(--color-text-tertiary); letter-spacing: 0.08em;">Search, sort, and salary filters</span>
          </summary>
          <div class="support-panel-body">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; font-size: 11px;">
              <div>
                <label style="font-weight: 700; display: block; margin-bottom: 4px;">Search Roles / Skills</label>
                <input type="text" id="job-search" placeholder="Search e.g. Go, Rust, MLOps..." style="width: 100%; padding: 6px; border: 1px solid #111; font-family: var(--font-mono);" oninput="window.JobDashboard.onSearchChange(this.value)">
              </div>

              <div>
                <label style="font-weight: 700; display: block; margin-bottom: 4px;">Location Mode</label>
                <select id="job-filter-mode" style="width: 100%; padding: 5px; border: 1px solid #111; background:#fff; font-family: var(--font-sans);" onchange="window.JobDashboard.onFilterModeChange(this.value)">
                  <option value="all">All Modes</option>
                  <option value="Remote">Remote</option>
                  <option value="On-site">On-site</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <div>
                <label style="font-weight: 700; display: block; margin-bottom: 4px;">Sort By</label>
                <select id="job-sort" style="width: 100%; padding: 5px; border: 1px solid #111; background:#fff; font-family: var(--font-sans);" onchange="window.JobDashboard.onSortChange(this.value)">
                  <option value="relevance">Recommended (Relevance)</option>
                  <option value="salary">Highest Salary</option>
                  <option value="match">Highest Resume Match</option>
                  <option value="boost">Highest Masters Boost</option>
                  <option value="yc">YC Alumni Companies First</option>
                  <option value="remote">Remote Runtimes First</option>
                </select>
              </div>

              <div>
                <label style="font-weight: 700; display: block; margin-bottom: 4px;">Min Salary Slider</label>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <input type="range" id="job-salary-slider" min="0" max="200000" step="5000" value="0" style="flex: 1;" oninput="window.JobDashboard.onSalarySliderChange(this.value)">
                  <span id="job-salary-val" style="font-family: var(--font-mono); font-weight: 700;">All</span>
                </div>
              </div>
            </div>
          </div>
        </details>
      </div>

      <!-- Job List Cards Container -->
      <div id="job-list-cards" class="cards-grid" style="grid-template-columns: 1fr !important; border: 1px solid #111; background:#fff; margin-top: 1.25rem;">
        <!-- Dynamic Cards Inserted Here -->
      </div>
    `;
  }

  // Update salary slider limits when category changes
  function updateSalarySliderLimits() {
    const slider = document.getElementById('job-salary-slider');
    const valText = document.getElementById('job-salary-val');
    if (!slider) return;

    if (currentCategory === 'india') {
      slider.min = 0;
      slider.max = 120000;
      slider.step = 10000;
      slider.value = minSalaryThreshold || 0;
      valText.textContent = minSalaryThreshold ? `₹${(minSalaryThreshold/1000).toFixed(0)}K` : 'All';
    } else if (currentCategory === 'nepal') {
      slider.min = 0;
      slider.max = 150000;
      slider.step = 10000;
      slider.value = minSalaryThreshold || 0;
      valText.textContent = minSalaryThreshold ? `NPR ${(minSalaryThreshold/1000).toFixed(0)}K` : 'All';
    } else {
      slider.min = 0;
      slider.max = 5000;
      slider.step = 250;
      slider.value = minSalaryThreshold || 0;
      valText.textContent = minSalaryThreshold ? `$${minSalaryThreshold}` : 'All';
    }
  }

  // Calculate and update stats cards
  function renderStats() {
    loadLocalState();
    
    // Count stats based on JOBS_DATA
    const total = window.JOBS_DATA.length;
    let favCount = 0;
    let appliedCount = 0;
    let offerCount = 0;

    window.JOBS_DATA.forEach(j => {
      if (favoritesState[j.id]) favCount++;
      
      const record = crmState[j.id];
      if (record && record.status) {
        if (record.status !== 'Not Applied') {
          appliedCount++;
        }
        if (record.status === 'Offer') {
          offerCount++;
        }
      }
    });

    const elTotal = document.getElementById('job-stat-total');
    const elFavs = document.getElementById('job-stat-favs');
    const elApplied = document.getElementById('job-stat-applied');
    const elOffers = document.getElementById('job-stat-offers');

    if (elTotal) elTotal.textContent = total;
    if (elFavs) elFavs.textContent = favCount;
    if (elApplied) elApplied.textContent = appliedCount;
    if (elOffers) elOffers.textContent = offerCount;
  }

  // Render the list of jobs
  function renderJobs() {
    const listContainer = document.getElementById('job-list-cards');
    if (!listContainer) return;

    // Filter jobs
    let filteredJobs = window.JOBS_DATA.filter(j => j.category === currentCategory);

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      filteredJobs = filteredJobs.filter(j => 
        j.company.toLowerCase().includes(q) ||
        j.title.toLowerCase().includes(q) ||
        j.techStack.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q)
      );
    }

    // Filter by Mode
    if (filterMode !== 'all') {
      filteredJobs = filteredJobs.filter(j => j.mode === filterMode);
    }

    // Filter by Min Salary
    if (minSalaryThreshold > 0) {
      filteredJobs = filteredJobs.filter(j => {
        const val = parseFloat(j.salary.replace(/[^0-9]/g, ''));
        return !isNaN(val) && val >= minSalaryThreshold;
      });
    }

    // Sort jobs
    filteredJobs.sort((a, b) => {
      if (sortBy === 'salary') {
        return parseSalaryValue(b.salary, currentCategory) - parseSalaryValue(a.salary, currentCategory);
      } else if (sortBy === 'match') {
        const rA = RATING_VALS[a.qualitativeAnalysis.resumeMatch] || 0;
        const rB = RATING_VALS[b.qualitativeAnalysis.resumeMatch] || 0;
        return rB - rA;
      } else if (sortBy === 'boost') {
        const rA = RATING_VALS[a.qualitativeAnalysis.mastersBoost] || 0;
        const rB = RATING_VALS[b.qualitativeAnalysis.mastersBoost] || 0;
        return rB - rA;
      } else if (sortBy === 'yc') {
        return (b.isYc ? 1 : 0) - (a.isYc ? 1 : 0);
      } else if (sortBy === 'remote') {
        return (b.mode === 'Remote' ? 1 : 0) - (a.mode === 'Remote' ? 1 : 0);
      } else {
        // Default relevance score (hardcoded recommended sorting)
        return b.qualitativeAnalysis.relevanceScore - a.qualitativeAnalysis.relevanceScore;
      }
    });

    if (filteredJobs.length === 0) {
      listContainer.innerHTML = `
        <div style="padding: 30px; text-align: center; font-family: var(--font-body); color: var(--color-text-tertiary);">
          No opportunities match your filter criteria. Try adjusting the search query or slider.
        </div>
      `;
      return;
    }

    listContainer.innerHTML = filteredJobs.map(j => {
      const isFav = !!favoritesState[j.id];
      const crm = crmState[j.id] || { status: 'Not Applied', recruiter: '', referral: '', notes: '', followup: '' };
      const isExpanded = activeExpandedJobId === j.id;

      // Badges classes
      const matchCls = j.qualitativeAnalysis.resumeMatch === 'Strong' ? 'tag-high' : 'tag-med';
      const boostCls = j.qualitativeAnalysis.mastersBoost === 'High' ? 'tag-high' : 'tag-med';

      // Status badges
      const statusColors = {
        'Not Applied': '#737373',
        'Resume Sent': '#2563EB',
        'OA Stage': '#D97706',
        'Interviewing': '#7C3AED',
        'Offer': '#16A34A',
        'Rejected': '#DC2626'
      };

      const statusBadgeStyle = `background: ${statusColors[crm.status] || '#737373'}; color: #FFF; padding: 2px 6px; font-size: 9px; font-weight: 700; font-family: var(--font-mono);`;

      // Initials for logo rendering
      const initials = j.company.substring(0, 2).toUpperCase();

      return `
        <!-- Single Card Wrapper -->
        <div style="border-bottom: 1px solid #111; display: flex; flex-direction: column; background: ${isFav ? '#FFFDF5' : '#FFF'};">
          
          <!-- Summary Block (Always Visible) -->
          <div style="display: flex; padding: 14px 18px; align-items: center; justify-content: space-between; cursor: pointer; flex-wrap: wrap; gap: 10px;" onclick="window.JobDashboard.toggleExpand('${j.id}')">
            
            <!-- Company Logo & Title Block -->
            <div style="display: flex; align-items: center; gap: 14px; flex: 1; min-width: 250px;">
              <!-- Fallback stylized square brand initial -->
              <div style="width: 38px; height: 38px; background: ${j.brandColor}; color: #FFF; font-family: var(--font-mono); font-weight: 900; font-size: 14px; display: flex; align-items: center; justify-content: center; border: 1px solid #111; flex-shrink:0;">
                ${initials}
              </div>
              <div>
                <div style="font-family: var(--font-display); font-size: 13.5px; font-weight: 700; display: flex; align-items: center; gap: 8px;">
                  ${j.company}
                  ${j.isYc ? `<span style="font-size: 7.5px; background: #FF6600; color: #fff; padding: 1px 4px; font-family:var(--font-mono); font-weight:700;">YC</span>` : ''}
                  ${isFav ? `<span style="color: #D97706; font-size: 11px;">★</span>` : ''}
                </div>
                <div style="font-size: 12.5px; font-weight: 700; color: var(--color-border-primary); margin-top: 1px;">${j.title}</div>
                <div style="font-size: 10px; color: var(--color-text-tertiary); margin-top: 2px; font-family:var(--font-mono)">
                  <span>${j.type}</span> · <span>📍 ${j.location} (${j.mode})</span>
                </div>
              </div>
            </div>

            <!-- Rationale & Badges Block -->
            <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: flex-end;">
              <!-- Dynamic Badges -->
              <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                <span class="dependency-badge ${matchCls}" style="position:static; font-size: 8px; font-weight:700; padding:2px 4px;">MATCH: ${j.qualitativeAnalysis.resumeMatch.toUpperCase()}</span>
                <span class="dependency-badge ${boostCls}" style="position:static; font-size: 8px; font-weight:700; padding:2px 4px;">BOOST: ${j.qualitativeAnalysis.mastersBoost.toUpperCase()}</span>
              </div>
              
              <!-- Salary -->
              <div style="font-family: var(--font-mono); font-size: 11.5px; font-weight: 700; text-align: right; min-width: 100px;">
                ${j.salary}
              </div>

              <!-- Status Badge -->
              <span style="${statusBadgeStyle}">${crm.status.toUpperCase()}</span>
              
              <!-- Toggle Chevron -->
              <span style="font-family: var(--font-mono); font-size: 11px; transform: rotate(${isExpanded ? '90deg' : '0deg'}); transition: transform 0.15s; font-weight:900;">${isExpanded ? '▼' : '▶'}</span>
            </div>
          </div>

          <!-- Expanded Details Section (Dynamic render) -->
          ${isExpanded ? `
            <div style="border-top: 1px dotted #111; background: var(--color-background-secondary); padding: 18px 22px; display: grid; grid-template-columns: 3fr 2fr; gap: 20px; font-size: 11.5px;">
              
              <!-- LEFT COLUMN: Job description & analysis -->
              <div style="display: flex; flex-direction: column; gap: 14px;">
                <div>
                  <h4 style="text-transform: uppercase; font-size: 9.5px; font-family: var(--font-mono) !important; letter-spacing: 0.05em; color: var(--color-text-tertiary); margin-bottom: 4px;">Tech Stack & Core Frameworks</h4>
                  <div style="font-family: var(--font-mono); font-weight: 700; color: #111;">${j.techStack}</div>
                </div>

                <div>
                  <h4 style="text-transform: uppercase; font-size: 9.5px; font-family: var(--font-mono) !important; letter-spacing: 0.05em; color: var(--color-text-tertiary); margin-bottom: 4px;">Key Responsibilities</h4>
                  <ul style="padding-left: 18px; margin: 0;">
                    ${j.responsibilities.map(r => `<li style="font-family:var(--font-body); margin-bottom: 3px;">${r}</li>`).join('')}
                  </ul>
                </div>

                <div style="border-left: 2px solid var(--color-border-primary); padding-left: 12px; margin-top: 4px;">
                  <h4 style="text-transform: uppercase; font-size: 9.5px; font-family: var(--font-mono) !important; letter-spacing: 0.05em; color: var(--color-border-primary); margin-bottom: 4px;">Why this role boosts your MS Candidate Profile</h4>
                  <p style="font-family: var(--font-body); margin: 0; line-height: 1.5; color: #111;">
                    <strong>Admissions value:</strong> ${j.qualitativeAnalysis.mastersBoostReason}
                  </p>
                  <p style="font-family: var(--font-body); margin: 4px 0 0 0; line-height: 1.5; font-size: 11px; color: var(--color-text-secondary);">
                    <strong>Profile Alignment:</strong> ${j.qualitativeAnalysis.resumeMatchReason}
                  </p>
                </div>

                <div style="display: flex; gap: 16px; margin-top: 4px; font-family: var(--font-mono); font-size: 10px;">
                  <span>Qualifications: <strong style="color:#111;">${j.minQualifications}</strong></span>
                </div>
              </div>

              <!-- RIGHT COLUMN: CRM Tracker & Company Research -->
              <div style="border-left: 1px dotted #111; padding-left: 20px; display: flex; flex-direction: column; gap: 14px;">
                
                <!-- Application Tracker Panel -->
                <div style="border: 1px solid #111; padding: 12px; background: #FFF;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span style="font-family: var(--font-mono); font-size: 9px; text-transform: uppercase; font-weight: 700;">Tracker / CRM</span>
                    <button class="filter-btn" style="padding: 2px 6px; font-size: 9px; background: ${isFav ? '#FEF3C7' : '#F3F4F6'}; border: 1px solid #111;" onclick="event.stopPropagation(); window.JobDashboard.onFavToggle('${j.id}')">
                      ${isFav ? '★ Starred (Dream)' : '☆ Mark Dream'}
                    </button>
                  </div>
                  
                  <div style="display: flex; flex-direction: column; gap: 8px;">
                    <div>
                      <label style="font-size: 9.5px; font-family: var(--font-mono); font-weight: 700; display:block; margin-bottom:6px;">Recruitment Stage Progression</label>
                      <div class="job-progress-timeline" style="margin: 4px 0 10px 0; border: 1px solid #111; display: grid; grid-template-columns: repeat(5, 1fr); background: var(--color-background-primary); text-align: center; font-family: var(--font-mono); font-size: 8px;">
                        <div onclick="window.JobDashboard.onStatusChange('${j.id}', 'Not Applied')" style="padding: 4px 2px; cursor: pointer; border-right: 1px solid #111; font-weight: 700; background: ${crm.status === 'Not Applied' ? '#737373' : 'transparent'}; color: ${crm.status === 'Not Applied' ? '#FFF' : '#737373'};">NS</div>
                        <div onclick="window.JobDashboard.onStatusChange('${j.id}', 'Resume Sent')" style="padding: 4px 2px; cursor: pointer; border-right: 1px solid #111; font-weight: 700; background: ${crm.status === 'Resume Sent' ? '#2563EB' : 'transparent'}; color: ${crm.status === 'Resume Sent' ? '#FFF' : '#2563EB'};">APP</div>
                        <div onclick="window.JobDashboard.onStatusChange('${j.id}', 'OA Stage')" style="padding: 4px 2px; cursor: pointer; border-right: 1px solid #111; font-weight: 700; background: ${crm.status === 'OA Stage' ? '#D97706' : 'transparent'}; color: ${crm.status === 'OA Stage' ? '#FFF' : '#D97706'};">OA</div>
                        <div onclick="window.JobDashboard.onStatusChange('${j.id}', 'Interviewing')" style="padding: 4px 2px; cursor: pointer; border-right: 1px solid #111; font-weight: 700; background: ${crm.status === 'Interviewing' ? '#7C3AED' : 'transparent'}; color: ${crm.status === 'Interviewing' ? '#FFF' : '#7C3AED'};">INT</div>
                        <div onclick="window.JobDashboard.onStatusChange('${j.id}', 'Offer')" style="padding: 4px 2px; cursor: pointer; font-weight: 700; background: ${crm.status === 'Offer' ? '#16A34A' : 'transparent'}; color: ${crm.status === 'Offer' ? '#FFF' : '#16A34A'};">OFF</div>
                      </div>
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
                        <span style="font-size: 8px; color: var(--color-text-tertiary);">NS: Not Started · APP: Applied · OA: Assessment · INT: Interview · OFF: Offer</span>
                        <button onclick="window.JobDashboard.onStatusChange('${j.id}', 'Rejected')" style="background: ${crm.status === 'Rejected' ? '#DC2626' : 'transparent'}; color: ${crm.status === 'Rejected' ? '#FFF' : '#DC2626'}; border: 1px solid #DC2626; font-family: var(--font-mono); font-size: 7.5px; font-weight: 700; padding: 1px 4px; cursor: pointer;">REJECTED</button>
                      </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                      <div>
                        <label style="font-size: 8.5px; font-family: var(--font-mono); font-weight: 700; display:block; margin-bottom:1px;">Recruiter / Contact</label>
                        <input type="text" value="${crm.recruiter || ''}" placeholder="Name / Email" style="width:100%; padding:3px; border:1px solid #111; font-size:10px;" onchange="window.JobDashboard.onCrmTextChange('${j.id}', 'recruiter', this.value)">
                      </div>
                      <div>
                        <label style="font-size: 8.5px; font-family: var(--font-mono); font-weight: 700; display:block; margin-bottom:1px;">Referral Person</label>
                        <input type="text" value="${crm.referral || ''}" placeholder="Referrer Name" style="width:100%; padding:3px; border:1px solid #111; font-size:10px;" onchange="window.JobDashboard.onCrmTextChange('${j.id}', 'referral', this.value)">
                      </div>
                    </div>

                    <div>
                      <label style="font-size: 8.5px; font-family: var(--font-mono); font-weight: 700; display:block; margin-bottom:1px;">Follow-up / Deadline Date</label>
                      <input type="date" value="${crm.followup || ''}" style="width:100%; padding:2px; border:1px solid #111; font-family: var(--font-mono); font-size:10px;" onchange="window.JobDashboard.onCrmTextChange('${j.id}', 'followup', this.value)">
                    </div>

                    <div>
                      <label style="font-size: 8.5px; font-family: var(--font-mono); font-weight: 700; display:block; margin-bottom:1px;">Personal Notes</label>
                      <textarea placeholder="Paste links, message scripts, or interview notes..." rows="3" style="width:100%; padding:4px; border:1px solid #111; font-family:var(--font-body); font-size:10px;" onchange="window.JobDashboard.onCrmTextChange('${j.id}', 'notes', this.value)">${crm.notes || ''}</textarea>
                    </div>
                  </div>
                </div>

                <!-- Company Snapshot Panel -->
                <div style="border: 1px dotted #111; padding: 10px; font-size: 10.5px;">
                  <span style="font-family: var(--font-mono); font-size: 9px; text-transform: uppercase; font-weight: 700; display: block; margin-bottom: 6px;">Company Intelligence</span>
                  <div style="display: flex; flex-direction: column; gap: 3px; font-family: var(--font-mono);">
                    <span>Funding: <strong>${j.researchPanel.fundingStage}</strong></span>
                    <span>Valuation: <strong>${j.researchPanel.valuation}</strong></span>
                    <span>Employees: <strong>${j.researchPanel.employees}</strong></span>
                    <span>Glassdoor: <strong>${j.researchPanel.glassdoor}</strong></span>
                    <span>Interview: <strong>${j.researchPanel.interviewDifficulty}</strong></span>
                    <span>Visa: <strong>${j.researchPanel.visaFriendly}</strong></span>
                  </div>
                  <div style="margin-top: 8px; display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
                    <a href="${j.links.apply}" target="_blank" style="background:#111; color:#fff; padding:3px 8px; font-size:9.5px; text-decoration:none; font-weight:700;">Direct Apply →</a>
                    <a href="${j.researchPanel.engBlog}" target="_blank" style="border:1px solid #111; color:#111; padding:2px 7px; font-size:9.5px; text-decoration:none;">Eng Blog</a>
                    <button class="filter-btn" style="padding: 2px 6px; font-size: 9px; background: #FEF3C7; border: 1px solid #111; font-family: var(--font-mono); font-weight: 700;" onclick="event.stopPropagation(); window.JobDashboard.toggleProjectMatch('${j.id}')">Project Match</button>
                  </div>
                  <!-- Project Match Panel -->
                  <div id="project-match-panel-${j.id}" style="display: none; border-top: 1px dotted #111; margin-top: 10px; padding-top: 10px; text-align: left;">
                    <!-- Rendered dynamically -->
                  </div>
                </div>

              </div>

            </div>
          ` : ''}

        </div>
      `;
    }).join('');
  }

  // Set category tab
  function setCategory(cat) {
    currentCategory = cat;
    minSalaryThreshold = 0; // reset salary slider for new category limits
    
    // Toggle active classes on tab buttons
    ['india', 'nepal', 'worldwide'].forEach(c => {
      const btn = document.getElementById(`btn-cat-${c}`);
      if (btn) {
        if (c === cat) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      }
    });

    updateSalarySliderLimits();
    renderJobs();
  }

  // Toggle card expansion
  function toggleExpand(id) {
    if (activeExpandedJobId === id) {
      activeExpandedJobId = null;
    } else {
      activeExpandedJobId = id;
    }
    renderJobs();
  }

  // Dynamic project matcher logic
  function getMatchingProjects(techStack) {
    const stack = techStack.toLowerCase();
    const matches = [];

    // Project A: if.market CDC Pipeline
    const projATechs = ['go', 'golang', 'kafka', 'redis', 'timescaledb', 'debezium', 'postgres', 'postgresql', 'grpc', 'kubernetes', 'k8s', 'sre', 'microservices', 'systems', 'rust'];
    const projAMatched = projATechs.filter(t => stack.includes(t));
    if (projAMatched.length > 0) {
      matches.push({
        name: "if.market CDC Pipeline (Go/Kafka)",
        score: Math.min(100, Math.round((projAMatched.length / 4) * 100)),
        skills: projAMatched.join(', '),
        description: "High-throughput transaction ledger sync and distributed stress-testing.",
        link: "#skill-project-graph"
      });
    }

    // Project B: Multi-Agent Trading Backtester
    const projBTechs = ['python', 'pytorch', 'scikit-learn', 'langgraph', 'llm', 'nlp', 'pgvector', 'agents', 'pandas', 'webgpu', 'tensorflow', 'model', 'embeddings', 'ai'];
    const projBMatched = projBTechs.filter(t => stack.includes(t));
    if (projBMatched.length > 0) {
      matches.push({
        name: "Multi-Agent Trading Backtester (Python)",
        score: Math.min(100, Math.round((projBMatched.length / 3) * 100)),
        skills: projBMatched.join(', '),
        description: "Automated sentiment alpha signal extractor and LangGraph multi-agent flow.",
        link: "#skill-project-graph"
      });
    }

    return matches;
  }

  // Exported controller namespace
  window.JobDashboard = {
    init(containerId) {
      loadLocalState();
      initDashboardMarkup(containerId);
      updateSalarySliderLimits();
      renderJobs();
      renderStats();
    },
    setCategory,
    toggleExpand,
    toggleProjectMatch(jobId) {
      const panel = document.getElementById(`project-match-panel-${jobId}`);
      if (!panel) return;
      
      const isVisible = panel.style.display === 'block';
      if (isVisible) {
        panel.style.display = 'none';
      } else {
        const job = window.JOBS_DATA.find(j => j.id === jobId);
        if (!job) return;
        
        const matches = getMatchingProjects(job.techStack);
        if (matches.length === 0) {
          panel.innerHTML = `
            <div style="font-size: 9.5px; color: var(--color-text-tertiary); font-family: var(--font-body);">
              No direct matching portfolio projects found. Suggest building a new Go/Python microservice stack.
            </div>
          `;
        } else {
          panel.innerHTML = `
            <div style="font-weight: 700; text-transform: uppercase; font-size: 8.5px; margin-bottom: 6px; color: var(--color-border-primary); font-family: var(--font-mono);">
              Portfolio Project Alignment:
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${matches.map(m => `
                <div style="border-left: 2px solid var(--color-border-primary); padding-left: 8px; margin-bottom: 4px;">
                  <div style="font-weight: 700; font-family: var(--font-sans); font-size: 10.5px;">
                    ${m.name} 
                    <span style="background: #111; color: #fff; padding: 1px 4px; font-size: 8px; font-family: var(--font-mono); font-weight: 700; margin-left: 4px;">
                      ${m.score}% MATCH
                    </span>
                  </div>
                  <div style="font-size: 9px; color: var(--color-text-secondary); margin-top: 2px; font-family: var(--font-mono);">
                    Matched Stack: <strong>${m.skills}</strong>
                  </div>
                  <div style="font-size: 9.5px; color: var(--color-text-tertiary); margin-top: 1px; line-height: 1.3; font-family: var(--font-body);">
                    ${m.description}
                  </div>
                  <div style="margin-top: 4px;">
                    <a href="${m.link}" style="text-decoration: underline; color: #111; font-weight: 700; font-size: 9px; font-family: var(--font-mono);" onclick="window.JobDashboard.scrollAndHighlightProjects()">
                      Go to Project Details →
                    </a>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
        }
        panel.style.display = 'block';
      }
    },
    scrollAndHighlightProjects() {
      const section = document.getElementById('skill-project-graph');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        section.style.background = '#FEF3C7';
        setTimeout(() => {
          section.style.background = 'transparent';
        }, 1500);
      }
    },
    onSearchChange(val) {
      searchQuery = val;
      renderJobs();
    },
    onFilterModeChange(val) {
      filterMode = val;
      renderJobs();
    },
    onSortChange(val) {
      sortBy = val;
      renderJobs();
    },
    onSalarySliderChange(val) {
      minSalaryThreshold = parseFloat(val);
      const text = document.getElementById('job-salary-val');
      if (text) {
        if (currentCategory === 'india') {
          text.textContent = minSalaryThreshold ? `₹${(minSalaryThreshold/1000).toFixed(0)}K` : 'All';
        } else if (currentCategory === 'nepal') {
          text.textContent = minSalaryThreshold ? `NPR ${(minSalaryThreshold/1000).toFixed(0)}K` : 'All';
        } else {
          text.textContent = minSalaryThreshold ? `$${minSalaryThreshold}` : 'All';
        }
      }
      renderJobs();
    },
    onStatusChange(jobId, val) {
      saveJobCRM(jobId, { status: val });
      renderJobs();
    },
    onFavToggle(jobId) {
      toggleFavorite(jobId);
    },
    onCrmTextChange(jobId, field, val) {
      const change = {};
      change[field] = val;
      saveJobCRM(jobId, change);
    }
  };
})();
