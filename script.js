const spreads = [
  {
    left: `
      <p class="page-number">02 / THE PERSON</p>
      <p class="eyebrow">A LITTLE ABOUT ME</p>
      <h2 class="display-title">Operations<br>meets <em>possibility.</em></h2>
      <p class="body-copy">I'm Jason Gibbs, an AI-native builder with a background in luxury retail, showroom operations, and inventory management.</p>
      <p class="body-copy">I’m interested in what happens when real operational knowledge meets thoughtful technology. I use AI, data, automation, and design to make complicated workflows easier to understand and improve.</p>
      <p class="body-copy">My path is a bridge between the systems people rely on every day and the tools we can build to make them work better.</p>
      <p class="page-foot">PURSUIT — ABOUT</p>`,
    right: `
      <div class="portrait-page"><img src="./assets/jason-gibbs-cover.jpg" alt="Jason Gibbs portrait"><div class="portrait-caption">JASON GIBBS<br><span>CURIOUS BY NATURE. PRACTICAL BY DESIGN.</span></div></div>`
  },
  {
    left: `
      <p class="page-number">04 / SELECTED WORK</p>
      <p class="eyebrow">A PORTFOLIO OF BUILDS</p>
      <h2 class="display-title">Ideas into<br><em>working things.</em></h2>
      <p class="body-copy">A selection of projects where I applied technology, design, and operational thinking to solve meaningful problems—from AI-powered discovery to better inventory workflows.</p>
      <div class="pull-quote">“Build for the problem in front of you. Stay curious about what comes next.”</div>
      <p class="page-foot">PURSUIT — PROJECTS</p>`,
    right: `
      <p class="page-number">05 / PROJECT INDEX</p>
      <div class="project-list">
        <div class="project-row featured"><span>01</span><div><h3>FCNY AI Sprint Video Recommender</h3><p>Goal-first discovery for a library of 90+ peer-led demos.</p><small>AI · RECOMMENDATION · ANALYTICS</small></div><b>↗</b></div>
        <div class="project-row"><span>02</span><div><h3>SATT Outreach Agent</h3><p>Personalized creator outreach from a tracking workflow.</p><small>GEMINI API · GOOGLE SHEETS</small></div></div>
        <div class="project-row"><span>03</span><div><h3>TileBar Inventory Dashboard</h3><p>Sample visibility and operational tracking for a showroom.</p><small>DATA · INVENTORY · WORKFLOW</small></div></div>
        <div class="project-row"><span>04</span><div><h3>Day Off Planner</h3><p>A day plan shaped by mood, energy, time, and social preference.</p><small>PYTHON · PRODUCT THINKING</small></div></div>
        <div class="project-row"><span>05</span><div><h3>Depop Shipping Redesign</h3><p>A clearer, more reliable shipping experience for sellers.</p><small>UX · FIGMA · RESEARCH</small></div></div>
        <div class="project-row"><span>06</span><div><h3>Slack Clone</h3><p>A collaboration prototype focused on communication workflows.</p><small>WEB · PRODUCT PROTOTYPE</small></div></div>
      </div>
      <p class="page-foot">PURSUIT — PROJECT INDEX</p>`
  },
  {
    left: `
      <p class="page-number">06 / FEATURED CASE STUDY</p>
      <p class="eyebrow">FCNY · PURSUIT AI-NATIVE CAPSTONE</p>
      <h2 class="display-title">Find the right<br><em>learning moment.</em></h2>
      <p class="body-copy">FCNY’s AI Sprint library includes more than 90 peer-led demo videos for a community of roughly 1,700 alumni and current learners. The challenge: people often know what they need to do, but not the exact title, tool, or keyword to search.</p>
      <div class="stat-pair"><div><strong>90+</strong><span>PEER-LED VIDEOS</span></div><div><strong>1,700</strong><span>LEARNERS & ALUMNI</span></div></div>
      <p class="page-foot">PURSUIT — FCNY CASE STUDY</p>`,
    right: `
      <p class="page-number">07 / THE SOLUTION</p>
      <h2 class="section-title">Start with the learner’s goal.</h2>
      <p class="body-copy">The recommender accepts a plain-language request and returns relevant videos from the approved catalog—not invented titles or links.</p>
      <div class="steps">
        <div><span>01</span><section><h3>Describe</h3><p>The learner explains the task in everyday language.</p></section></div>
        <div><span>02</span><section><h3>Match</h3><p>Deterministic matching or a Haiku AI path interprets intent.</p></section></div>
        <div><span>03</span><section><h3>Discover</h3><p>Relevant catalog videos appear with titles, links, and context.</p></section></div>
      </div>
      <div class="case-note"><strong>DESIGN PRINCIPLE</strong><p>The catalog remains the source of truth. AI helps interpret intent; it does not make up resources.</p></div>
      <p class="page-foot">TEAM AJ3 · FCNY DEMO DAY</p>`
  },
  {
    left: `
      <p class="page-number">08 / HOW IT WORKS</p>
      <p class="eyebrow">BEHIND THE EXPERIENCE</p>
      <h2 class="display-title">Useful answers.<br><em>Grounded data.</em></h2>
      <p class="body-copy">The project connects learner intent to an existing video library. The experience was designed around two recommendation paths so the team could compare structured matching with an AI-assisted approach.</p>
      <ul class="editorial-list"><li>Plain-language learner prompts</li><li>Deterministic matching logic</li><li>Haiku AI recommendation path</li><li>Approved video titles, links, and descriptions</li></ul>
      <p class="page-foot">PURSUIT — PRODUCT THINKING</p>`,
    right: `
      <p class="page-number">09 / MEASURING ENGAGEMENT</p>
      <h2 class="section-title">Discovery is only the beginning.</h2>
      <p class="body-copy">The concept also considers how FCNY can understand which resources are surfaced and used, creating a foundation for better library maintenance and learner support.</p>
      <div class="analytics-panel"><span>ENGAGEMENT SIGNALS</span><div class="metric"><b>VIDEO CLICKS</b><i></i></div><div class="metric"><b>WATCH ACTIVITY</b><i></i></div><div class="metric"><b>TAG PATTERNS</b><i></i></div><small>Analytics concept: activity can help reveal what learners find useful and where the library needs attention.</small></div>
      <p class="page-foot">TEAM AJ3 — FCNY</p>`
  },
  {
    left: `
      <p class="page-number">10 / CAPABILITIES</p>
      <p class="eyebrow">TOOLS & TECHNOLOGY</p>
      <h2 class="display-title">A toolkit for<br><em>building forward.</em></h2>
      <div class="skill-columns"><div><h3>AI & DEVELOPMENT</h3><p>Python<br>JavaScript<br>HTML / CSS<br>Gemini API<br>Git & GitHub<br>Cursor · VS Code</p></div><div><h3>DATA & SYSTEMS</h3><p>Excel<br>Google Sheets<br>Airtable<br>SAP Fiori<br>SAP S/4HANA<br>Data organization</p></div><div><h3>DESIGN & OPERATIONS</h3><p>Figma<br>Workflow design<br>Inventory management<br>Process improvement<br>Product thinking<br>Cross-functional work</p></div></div>
      <p class="page-foot">PURSUIT — SKILLS</p>`,
    right: `
      <p class="page-number">11 / THE NEXT CHAPTER</p>
      <p class="eyebrow">WHAT I'M BUILDING TOWARD</p>
      <h2 class="display-title">Make the<br><em>complex clear.</em></h2>
      <p class="body-copy">I’m continuing to grow at the intersection of AI, data, product thinking, and business operations. I’m especially interested in work where technology improves how teams make decisions and get things done.</p>
      <div class="resume-panel"><span>WANT THE FULL STORY?</span><h3>Experience, skills<br>& selected work.</h3><a href="./assets/jason-gibbs-resume.pdf" target="_blank" rel="noreferrer">VIEW RESUME ↗</a></div>
      <div class="connect-panel"><span>LET'S CONNECT</span><a href="https://github.com/jasongibbs-ctrl" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/jasongibbs" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div>
      <p class="page-foot">JASON GIBBS — PURSUIT</p>`
  }
];

let currentSpread = 0;
const leftPage = document.getElementById('page-left');
const rightPage = document.getElementById('page-right');
const spread = document.getElementById('book-spread');
const prevButton = document.getElementById('prev-page');
const nextButton = document.getElementById('next-page');
const pageCount = document.getElementById('page-count');

function renderSpread(direction = 'next') {
  spread.classList.remove('turn-next', 'turn-prev');
  void spread.offsetWidth;
  spread.classList.add(direction === 'next' ? 'turn-next' : 'turn-prev');
  leftPage.innerHTML = spreads[currentSpread].left;
  rightPage.innerHTML = spreads[currentSpread].right;
  const first = 2 + currentSpread * 2;
  pageCount.textContent = String(first).padStart(2, '0') + ' — ' + String(first + 1).padStart(2, '0');
  prevButton.disabled = currentSpread === 0;
  nextButton.disabled = currentSpread === spreads.length - 1;
  nextButton.textContent = currentSpread === spreads.length - 1 ? 'End of lookbook' : 'Next spread →';
}

document.getElementById('open-book').addEventListener('click', () => {
  document.getElementById('book-shell').classList.add('is-open');
  renderSpread();
  document.getElementById('book-shell').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

prevButton.addEventListener('click', () => {
  if (currentSpread > 0) {
    currentSpread -= 1;
    renderSpread('prev');
  }
});

nextButton.addEventListener('click', () => {
  if (currentSpread < spreads.length - 1) {
    currentSpread += 1;
    renderSpread('next');
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
