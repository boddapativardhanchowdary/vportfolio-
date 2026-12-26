import {
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  CERTIFICATIONS,
  STORY_CHAPTERS,
  EDUCATION,
} from '../data.js';

function subBar(label = 'Back to the doors') {
  return `
    <header class="sub__bar">
      <button type="button" class="sub__pill" data-sub-back>← ${label}</button>
      <button type="button" class="sub__pill" data-open-menu>≡ Menu</button>
    </header>
  `;
}

function medTrackerMockup() {
  return `
    <div class="showcase">
      <div class="frame">
        <div class="frame__top">
          <span class="frame__dot"></span><span class="frame__dot"></span><span class="frame__dot"></span>
          <span class="frame__url">medication-tracker.local/dashboard</span>
        </div>
        <div class="frame__body">
          <div class="mock-med">
            <aside class="mock-med__side">
              <div class="mock-med__brand">MedTrack</div>
              <div class="mock-med__nav on">Prescriptions</div>
              <div class="mock-med__nav">Schedules</div>
              <div class="mock-med__nav">Patients</div>
              <div class="mock-med__nav">REST Status</div>
            </aside>
            <div>
              <div class="mock-med__kpis">
                <div class="mock-kpi"><span>Architecture</span><b>Spring MVC</b></div>
                <div class="mock-kpi"><span>API Layer</span><b>REST JSON</b></div>
                <div class="mock-kpi"><span>Storage</span><b>MySQL</b></div>
              </div>
              <table class="mock-table">
                <thead>
                  <tr><th>Patient</th><th>Medication</th><th>Schedule</th><th>Status</th></tr>
                </thead>
                <tbody>
                  <tr><td>Sample Record A</td><td>Morning Dose</td><td>08:00 AM Daily</td><td><span class="mock-badge">Active</span></td></tr>
                  <tr><td>Sample Record B</td><td>Evening Course</td><td>08:30 PM Daily</td><td><span class="mock-badge">Logged</span></td></tr>
                  <tr><td>Sample Record C</td><td>Follow-up Refill</td><td>Next Week</td><td><span class="mock-badge mock-badge--wait">Pending</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function songBotMockup() {
  return `
    <div class="showcase">
      <div class="frame frame--dark">
        <div class="frame__top">
          <span class="frame__dot"></span><span class="frame__dot"></span><span class="frame__dot"></span>
          <span class="frame__url">flask-songbot.local/chat</span>
        </div>
        <div class="frame__body">
          <div class="mock-chat">
            <div class="bubble bubble--user">Suggest something calm and melodic for late-night coding.</div>
            <div class="bubble bubble--bot">
              Routing request via Python Flask &amp; querying SQLite recommendation store — here are matching picks for a focused mood:
              <div class="mock-tracks">
                <div class="mock-track"><strong>Ambient Focus</strong><span>Instrumental · Calm</span></div>
                <div class="mock-track"><strong>Acoustic Drift</strong><span>Soft Melody · Chill</span></div>
                <div class="mock-track"><strong>Midnight Keys</strong><span>Lo-fi · Study</span></div>
              </div>
            </div>
            <div class="bubble bubble--user">Save this preference for next time.</div>
            <div class="bubble bubble--bot">Saved to SQLite user recommendation history via Flask endpoint.</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderBackend() {
  return `
    <div class="sub__wrap">
      <div class="sub__kicker">Door 01 · Backend Engineering</div>
      <h1 class="sub__h1">Java &amp; Spring Backend</h1>
      <p class="sub__intro">
        Structured server-side applications built with Core Java, Spring Boot, Spring MVC, RESTful APIs, and MySQL — designed for clean separation between controllers, business logic, and persistence.
      </p>

      <div class="arch">
        <div class="arch__node">
          <span>01 · Client</span>
          <h4>HTML / CSS / JS</h4>
          <p>Responsive UI sending asynchronous HTTP requests to REST endpoints.</p>
        </div>
        <div class="arch__node">
          <span>02 · Controller</span>
          <h4>Spring MVC</h4>
          <p>Clean route mapping, request validation, and JSON response formatting.</p>
        </div>
        <div class="arch__node">
          <span>03 · Service</span>
          <h4>Core Java Logic</h4>
          <p>OOP modeling, Collections, and structured exception handling.</p>
        </div>
        <div class="arch__node">
          <span>04 · Persistence</span>
          <h4>MySQL &amp; JDBC</h4>
          <p>Relational schemas storing patient, prescription, and application data.</p>
        </div>
      </div>

      <div class="showcase">
        <div class="frame frame--dark">
          <div class="frame__top">
            <span class="frame__dot"></span><span class="frame__dot"></span><span class="frame__dot"></span>
            <span class="frame__url">PrescriptionController.java — illustrative Spring MVC pattern</span>
          </div>
          <div class="frame__body" style="padding:1.2rem;">
            <pre class="sub__code" style="margin:0;border:0;"><span class="cm">// Illustrative REST endpoint pattern used in Java / Spring Boot projects</span>
<span class="kw">@RestController</span>
<span class="kw">@RequestMapping</span>(<span class="st">"/api/prescriptions"</span>)
<span class="kw">public class</span> <span class="fn">PrescriptionController</span> {

  <span class="kw">@GetMapping</span>
  <span class="kw">public</span> ResponseEntity&lt;List&lt;Prescription&gt;&gt; <span class="fn">listAll</span>() {
    <span class="kw">return</span> ResponseEntity.ok(service.findAllSchedules());
  }

  <span class="kw">@PostMapping</span>
  <span class="kw">public</span> ResponseEntity&lt;Prescription&gt; <span class="fn">create</span>(<span class="kw">@RequestBody</span> Prescription entry) {
    <span class="kw">return</span> ResponseEntity.status(201).body(service.save(entry));
  }
}</pre>
          </div>
        </div>
      </div>

      <div class="sub__grid">
        <div class="sub__card">
          <h3>Core Capabilities</h3>
          <ul class="sub__list">
            <li>Core Java: OOP, Collections Framework, Exception Handling</li>
            <li>Spring Boot &amp; Spring MVC layered web architecture</li>
            <li>RESTful API design &amp; frontend-backend integration</li>
            <li>MySQL database modeling &amp; JDBC connectivity</li>
            <li>Endpoint verification with Postman &amp; version control with Git/GitHub</li>
          </ul>
        </div>
        <div class="sub__card">
          <h3>Applied In Experience</h3>
          <p>
            Used daily across <strong>Magneq Software</strong> (Java Full Stack Intern, on-site) and <strong>Infosys Springboard</strong> (Java Full Stack Developer Intern, remote) to deliver full-stack modules, REST endpoints, and MySQL-backed scheduling logic.
          </p>
          <div class="sub__tags">
            <span class="sub__tag">Java</span>
            <span class="sub__tag">Spring Boot</span>
            <span class="sub__tag">Spring MVC</span>
            <span class="sub__tag">REST APIs</span>
            <span class="sub__tag">MySQL</span>
            <span class="sub__tag">Postman</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderProjects() {
  return `
    <div class="sub__wrap">
      <div class="sub__kicker">Door 02 · Featured Applications</div>
      <h1 class="sub__h1">Projects</h1>
      <p class="sub__intro">
        Two end-to-end team projects spanning healthcare prescription tracking (Java Spring Boot + MySQL + JS) and conversational song recommendation (Python Flask + SQLite + HTML5/CSS3).
      </p>

      ${PROJECTS.map(
        (p) => `
          <div style="margin-top:3.8rem;">
            <div class="sub__kicker">${p.tag}</div>
            <h2 style="font-size:clamp(1.8rem,3.4vw,2.6rem);font-weight:700;letter-spacing:-0.03em;color:#F2EEEB;">${p.title}</h2>
            <p class="sub__intro" style="margin-top:0.65rem;">${p.summary}</p>
            ${p.mockupType === 'medtracker' ? medTrackerMockup() : songBotMockup()}
            <div class="sub__grid">
              <div class="sub__card">
                <h3>Key Contributions</h3>
                <p style="margin-bottom:0.5rem;"><strong>Role:</strong> ${p.role}</p>
                <ul class="sub__list">
                  ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
                </ul>
              </div>
              <div class="sub__card">
                <h3>Technology Stack</h3>
                <p>Built with clean separation between interface, routing/API logic, and relational data storage.</p>
                <div class="sub__tags">
                  ${p.stack.map((s) => `<span class="sub__tag">${s}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
        `
      ).join('')}
    </div>
  `;
}

function renderFrontend() {
  return `
    <div class="sub__wrap">
      <div class="sub__kicker">Door 03 · Interfaces &amp; Data</div>
      <h1 class="sub__h1">Frontend &amp; Databases</h1>
      <p class="sub__intro">
        Clean, responsive web interfaces crafted with HTML5, CSS3, and JavaScript — backed by well-structured MySQL and SQLite databases connected through REST APIs and JDBC.
      </p>

      ${medTrackerMockup()}

      <div class="sub__grid">
        <div class="sub__card">
          <h3>Frontend Craft</h3>
          <ul class="sub__list">
            <li>Semantic HTML5 document structure &amp; accessible forms</li>
            <li>Modern responsive CSS3 layouts, grids, and micro-interactions</li>
            <li>Vanilla JavaScript state handling &amp; REST API integration</li>
            <li>User-friendly prescription &amp; chat UI experiences</li>
          </ul>
          <div class="sub__tags">
            <span class="sub__tag">HTML5</span>
            <span class="sub__tag">CSS3</span>
            <span class="sub__tag">JavaScript</span>
            <span class="sub__tag">Responsive UI</span>
          </div>
        </div>
        <div class="sub__card">
          <h3>Databases &amp; Tooling</h3>
          <ul class="sub__list">
            <li>MySQL table design for patients, prescriptions &amp; schedules</li>
            <li>JDBC connectivity for direct Java-to-SQL operations</li>
            <li>SQLite for lightweight Python Flask recommendation persistence</li>
            <li>Daily tools: Git, GitHub, Postman, IntelliJ IDEA, Eclipse &amp; VS Code</li>
          </ul>
          <div class="sub__tags">
            <span class="sub__tag">MySQL</span>
            <span class="sub__tag">JDBC</span>
            <span class="sub__tag">SQLite</span>
            <span class="sub__tag">Git &amp; GitHub</span>
            <span class="sub__tag">VS Code</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCredentials() {
  return `
    <div class="sub__wrap">
      <div class="sub__kicker">Door 04 · Modern Workflow &amp; Learning</div>
      <h1 class="sub__h1">AI Tools &amp; Certifications</h1>
      <p class="sub__intro">
        Pairing solid Java full-stack fundamentals with AI-assisted development tools — Cursor, Claude, and Google Antigravity — to accelerate coding, debugging, and problem-solving.
      </p>

      <div class="sub__grid">
        <div class="sub__card">
          <h3>AI-Assisted Development Workflow</h3>
          <p>
            Actively using AI coding assistants during both internships to speed up feature prototyping, debug Spring MVC &amp; API issues, and reason through backend architecture.
          </p>
          <div class="sub__tags">
            <span class="sub__tag">Cursor</span>
            <span class="sub__tag">Claude</span>
            <span class="sub__tag">Google Antigravity</span>
          </div>
        </div>
        <div class="sub__card">
          <h3>Learning Focus</h3>
          <p>
            Cloud 101 Certified and OpenAI AI Foundations trained, with ongoing focus on emerging technologies, full-stack Java engineering, and pragmatic AI tooling.
          </p>
          <div class="sub__tags">
            <span class="sub__tag">Cloud 101</span>
            <span class="sub__tag">AI Foundations</span>
            <span class="sub__tag">Java Full Stack</span>
          </div>
        </div>
      </div>

      <div style="margin-top:3rem;">
        <div class="sub__kicker">Verified Credentials (${CERTIFICATIONS.length} Listed)</div>
        <div class="sub__grid" style="margin-top:1.2rem;">
          ${CERTIFICATIONS.map(
            (c) => `
              <div class="sub__card">
                <div style="display:flex;justify-content:space-between;gap:1rem;align-items:baseline;">
                  <h3 style="margin:0;">${c.title}</h3>
                  <span class="sub__tag" style="margin:0;">${c.year}</span>
                </div>
                <p style="margin-top:0.45rem;">Issued by ${c.issuer}</p>
              </div>
            `
          ).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderResume() {
  return `
    <div class="sub__wrap">
      <div class="sub__kicker">Secret Door · Full Profile</div>
      <h1 class="sub__h1">Resume &amp; Links</h1>
      <p class="sub__intro">
        Complete summary of Vardhan Boddapati's resume with quick print/PDF support and direct links to existing portfolios and contact channels.
      </p>

      <div style="margin-top:1.8rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
        <button type="button" class="sub__pill" id="cv-print">Print / Save PDF ↗</button>
        <a class="sub__pill" href="mailto:${PROFILE.email}">Email ${PROFILE.email}</a>
        <a class="sub__pill" href="${PROFILE.existingPortfolio}" target="_blank" rel="noopener noreferrer">Intro Card ↗</a>
        <a class="sub__pill" href="${PROFILE.githubPortfolio}" target="_blank" rel="noopener noreferrer">GitHub Portfolio ↗</a>
      </div>

      <article class="cv-sheet">
        <div class="cv-sheet__top">
          <div>
            <h2>${PROFILE.fullName.toUpperCase()}</h2>
            <p style="color:#5B5050;font-style:italic;margin-top:0.15rem;">Computer Science Undergraduate · Java Full Stack Developer</p>
          </div>
          <div style="font-size:0.86rem;line-height:1.6;color:#3D3535;">
            <div>${PROFILE.email}</div>
            <div>${PROFILE.phone}</div>
            <div>${PROFILE.location}</div>
          </div>
        </div>

        <div class="cv-sheet__sec">
          <h3>Professional Summary</h3>
          <p style="font-size:0.94rem;line-height:1.62;">${PROFILE.summary}</p>
        </div>

        <div class="cv-sheet__sec">
          <h3>Technical Skills</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.85rem;">
            ${SKILL_GROUPS.map(
              (g) => `<div><strong style="font-size:0.86rem;">${g.category}</strong><div style="font-size:0.86rem;color:#4D4444;">${g.items.join(', ')}</div></div>`
            ).join('')}
          </div>
        </div>

        <div class="cv-sheet__sec">
          <h3>Experience</h3>
          ${STORY_CHAPTERS.slice(0, 2)
            .map(
              (e) => `
                <div style="margin-bottom:1.1rem;">
                  <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
                    <strong>${e.org} — ${e.role}</strong>
                    <span style="font-size:0.84rem;color:#6B5C5C;">${e.range}</span>
                  </div>
                  <ul style="margin:0.4rem 0 0 1.2rem;font-size:0.88rem;line-height:1.55;color:#332C2C;">
                    ${e.bullets.map((b) => `<li>${b}</li>`).join('')}
                  </ul>
                </div>
              `
            )
            .join('')}
        </div>

        <div class="cv-sheet__sec">
          <h3>Projects</h3>
          ${PROJECTS.map(
            (p) => `
              <div style="margin-bottom:1rem;">
                <strong>${p.title}</strong> <span style="font-size:0.84rem;color:#6B5C5C;">(${p.tag})</span>
                <p style="font-size:0.88rem;color:#332C2C;margin-top:0.2rem;">${p.summary}</p>
              </div>
            `
          ).join('')}
        </div>

        <div class="cv-sheet__sec">
          <h3>Certifications</h3>
          <ul style="margin-left:1.2rem;font-size:0.88rem;line-height:1.65;color:#332C2C;columns:2;gap:2rem;">
            ${CERTIFICATIONS.map((c) => `<li>${c.title}${c.year === '2025' ? ' (2025)' : ''}</li>`).join('')}
          </ul>
        </div>

        <div class="cv-sheet__sec">
          <h3>Education</h3>
          ${EDUCATION.map(
            (ed) => `
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.5rem;font-size:0.9rem;">
                <div><strong>${ed.degree}</strong> — ${ed.school}</div>
                <span style="color:#6B5C5C;">${ed.period} · ${ed.place}</span>
              </div>
            `
          ).join('')}
        </div>
      </article>
    </div>
  `;
}

function renderLegal() {
  return `
    <div class="sub__wrap">
      <div class="sub__kicker">Privacy &amp; Credits</div>
      <h1 class="sub__h1">Simple, honest, no trackers.</h1>
      <p class="sub__intro">
        This portfolio stores zero analytics cookies or tracking scripts. The only browser preference saved locally is your Light/Dark mode choice from the pull-cord toggle.
      </p>
      <div class="sub__grid">
        <div class="sub__card">
          <h3>Typography</h3>
          <p>Set in <strong>Onest</strong> (UI &amp; display), <strong>EB Garamond</strong> (ability card caption), and system monospace for tabular counters and dates.</p>
        </div>
        <div class="sub__card">
          <h3>Built With</h3>
          <p>Vite, vanilla HTML/CSS/JavaScript, custom HTML5 Canvas Verlet pull-cord physics, Lenis smooth scrolling, and pure CSS 3D transforms.</p>
        </div>
      </div>
    </div>
  `;
}

export function renderSubpage(route, footerHtml) {
  let content = '';
  let backLabel = 'Back to the doors';
  switch (route) {
    case '/backend':
      content = renderBackend();
      break;
    case '/projects':
      content = renderProjects();
      break;
    case '/frontend':
      content = renderFrontend();
      break;
    case '/credentials':
      content = renderCredentials();
      break;
    case '/resume':
      content = renderResume();
      break;
    case '/legal':
      content = renderLegal();
      backLabel = 'Back to the portfolio';
      break;
    default:
      content = renderProjects();
  }
  return `
    <div class="subpage">
      <div class="room-glow" aria-hidden="true"></div>
      ${subBar(backLabel)}
      ${content}
      ${footerHtml}
    </div>
  `;
}
