import MotionController from "./MotionController";
import Opening from "./Opening";

const skills = [
  {
    label: "Machine Learning",
    items: ["Python", "TensorFlow / Keras", "CNN", "Transfer Learning", "Model Evaluation", "NumPy"],
  },
  {
    label: "Build & Deploy",
    items: ["Flask", "Docker", "Google Cloud Run", "Git / GitHub", "REST", "Black-box Testing"],
  },
  {
    label: "Software Engineering",
    items: ["JavaScript", "Node.js", "WebSocket", "Java", "PHP", "MySQL", "PostgreSQL"],
  },
  {
    label: "LLM & AI Fluency",
    items: ["ChatGPT", "Claude", "Kimi", "GLM"],
  },
];

const certificates = [
  {
    title: "AI Fluency for Builders",
    issuer: "Claude Academy · Anthropic · Sep 2026",
    image: "/claude-ai-fluency-builders-2026.png",
    file: "/claude-ai-fluency-builders-2026.png",
    tag: "Verified LLM course",
  },
  {
    title: "Claude 101",
    issuer: "Claude Academy · Anthropic · Sep 2026",
    image: "/claude-101-course-2026.png",
    file: "/claude-101-course-2026.png",
    tag: "Verified LLM course",
  },
  {
    title: "2nd Champion — Codefest 01",
    issuer: "Gunadarma I/O · 2023",
    image: "/cert-codefest.png",
    file: "/codefest-2023.pdf",
    tag: "Achievement",
  },
  {
    title: "Competitive Programming",
    issuer: "Gunadarma I/O · 360 minutes",
    image: "/cert-competitive.png",
    file: "/competitive-programming.pdf",
    tag: "Technical class",
  },
  {
    title: "Back End Weekly Class",
    issuer: "Gunadarma I/O · 450 minutes",
    image: "/cert-backend.png",
    file: "/backend-weekly-class.pdf",
    tag: "Technical class",
  },
];

export default function Home() {
  return (
    <main>
      <MotionController />
      <a className="skip-link" href="#work">Skip to selected work</a>
      <div className="scroll-progress" aria-hidden="true" />
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="Mufli Agnal home">
          M<span>/</span>A
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a className="nav-cta" href="#contact">Let&apos;s talk</a>
        </div>
      </nav>

      <Opening>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-atmosphere" aria-hidden="true">
          <i className="snow-orb snow-orb-one" />
          <i className="snow-orb snow-orb-two" />
          <span>AI</span>
        </div>

        <div className="hero-copy" data-reveal>
          <div className="eyebrow"><i /> Open to AI / ML internships</div>
          <p className="kicker">Informatics graduate · South Jakarta</p>
          <h2 className="hero-title" id="hero-title" tabIndex={-1}>
            <span>I build</span>
            <span><em>practical AI</em></span>
            <span>that ships.</span>
          </h2>
          <p className="hero-lede">
            I&apos;m Mufli Agnal — an AI builder combining machine learning with hands-on
            LLM fluency to create useful, human-centered products.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <span>↘</span></a>
            <a className="button button-ghost" href="https://github.com/LytroPlay" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Portrait of Mufli Agnal Noorshodiq" data-reveal>
          <div className="portrait-aura" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="portrait-cutout" data-parallax="0.025">
            <img
              src="/mufli-winter-cutout-v2.webp"
              alt="Mufli Agnal Noorshodiq wearing a navy winter jacket"
              width="702"
              height="1153"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="floating-card model-card" data-parallax="0.065">
            <span>FLAGSHIP AI</span>
            <strong>EfficientNetV2B0</strong>
            <small>86.88% accuracy · deployed</small>
          </div>
          <div className="floating-card status-card" data-parallax="-0.045">
            <i />
            <span>Open for opportunities</span>
          </div>
        </div>
      </section>
      </Opening>

      <section className="proof-bar" aria-label="Career highlights">
        <div data-reveal><strong data-count="3.63" data-decimals="2">3.63</strong><span>GPA / 4.00</span></div>
        <div data-reveal><strong data-count="86.88" data-decimals="2" data-suffix="%">86.88%</strong><span>ML accuracy</span></div>
        <div data-reveal><strong data-count="20">20</strong><span>Batik classes</span></div>
        <div data-reveal><strong data-count="2" data-prefix="#">#2</strong><span>Codefest 2023</span></div>
      </section>

      <section className="section-shell work-section" id="work">
        <div className="section-heading" data-reveal>
          <p>01 / Flagship case study</p>
          <h2>From research question to <em>working AI.</em></h2>
        </div>

        <article className="flagship-card" data-reveal data-tilt>
          <div className="flagship-copy">
            <div className="case-topline">
              <span>BATIKAI</span>
              <span>2026</span>
            </div>
            <h3>Classifying Indonesia&apos;s batik heritage with computer vision.</h3>
            <p>
              A full machine-learning product that classifies 20 Nusantara batik motifs,
              explains the result, and makes the model accessible through a responsive web app.
            </p>
            <div className="tag-row" aria-label="BatikAI technologies">
              <span>TensorFlow</span><span>EfficientNetV2B0</span><span>Flask</span><span>Docker</span><span>Cloud Run</span>
            </div>
            <div className="case-links">
              <a href="https://batikai-efficientnetv2b0-skripsi-328527056299.asia-southeast2.run.app/" target="_blank" rel="noreferrer">Live product ↗</a>
              <a href="https://github.com/LytroPlay/BatikAI-Efficientnetv2b0-Skripsi" target="_blank" rel="noreferrer">Source code ↗</a>
            </div>
          </div>
          <div className="flagship-visual" data-parallax="0.018">
            <div className="browser-chrome" aria-hidden="true"><i /><i /><i /><span>batikai · model v2</span></div>
            <img src="/batikai-full-v2.png" alt="Full BatikAI landing page showing the EfficientNetV2B0 classifier" loading="lazy" decoding="async" />
          </div>
        </article>

        <div className="case-metrics">
          <div data-reveal><small>Evaluation accuracy</small><strong>86.875%</strong><p>139 of 160 evaluation images classified correctly.</p></div>
          <div data-reveal><small>External testing</small><strong>80%</strong><p>16 matched predictions across 20 internet images.</p></div>
          <div data-reveal><small>User acceptance</small><strong>98.8%</strong><p>20 respondents rated the product experience.</p></div>
          <div data-reveal><small>Quality assurance</small><strong>17/17</strong><p>All black-box scenarios produced expected results.</p></div>
        </div>

        <div className="process-strip" aria-label="BatikAI development process" data-reveal>
          <p>Problem framing</p><i>→</i><p>800-image dataset</p><i>→</i><p>Transfer learning</p><i>→</i><p>Model evaluation</p><i>→</i><p>Cloud deployment</p>
        </div>
      </section>

      <section className="projects-section">
        <div className="section-shell">
          <div className="section-heading split-heading" data-reveal>
            <div><p>02 / Selected builds</p><h2>Engineering beyond the <em>model.</em></h2></div>
            <p className="section-intro">Projects where I explore real-time systems, product thinking, and usable interfaces.</p>
          </div>

          <div className="project-grid">
            <article className="project-card ecommerce-card" data-reveal data-tilt>
              <div className="project-number">01</div>
              <div className="ecommerce-visual">
                <img src="/ecommerce-homepage.png" alt="MufliShop computer components e-commerce homepage" />
              </div>
              <div className="project-copy">
                <span className="project-type">Full-stack web application</span>
                <h3>Computer Components E-Commerce</h3>
                <p>A PHP and MySQL storefront with technical product filters, cart, wishlist, payment simulation, and complete customer and admin workflows.</p>
                <div className="tag-row"><span>PHP</span><span>MySQL</span><span>JavaScript</span><span>UI/UX</span></div>
                <a href="https://github.com/LytroPlay/Website-Ecommerce-Komputer-Dengan-Filtering-Teknis" target="_blank" rel="noreferrer">Explore repository ↗</a>
              </div>
            </article>

            <article className="project-card flight-card" data-reveal data-tilt>
              <div className="project-number">02</div>
              <div className="flight-visual" aria-hidden="true">
                <div className="flight-head"><span>FLIGHT</span><span>STATUS</span></div>
                <div><b>GA203</b><span>DELAY 30&apos;</span></div>
                <div><b>QZ220</b><span>GATE 04</span></div>
                <div><b>QG120</b><span className="boarding">BOARDING</span></div>
                <small>TCP BROADCAST · MULTI CLIENT</small>
              </div>
              <div className="project-copy">
                <span className="project-type">Real-time desktop system</span>
                <h3>Flight Information System</h3>
                <p>A Python client-server application broadcasting live schedule updates to multiple clients using TCP sockets and threading.</p>
                <div className="tag-row"><span>Python</span><span>TCP Socket</span><span>Threading</span><span>Tkinter</span></div>
                <a href="https://github.com/LytroPlay/-SISTEM-INFORMASI-JADWAL-PENERBANGAN-REALTIME-BERBASIS-CLIENT-SERVER-MENGGUNAKAN-PYTHON" target="_blank" rel="noreferrer">Explore repository ↗</a>
              </div>
            </article>
          </div>

          <article className="mini-project" data-reveal>
            <div><span>03 / Desktop productivity</span><h3>Attendance & Payroll App</h3></div>
            <p>Employee records, attendance tracking, hourly and overtime salary calculation, plus Excel report export.</p>
            <div className="tag-row"><span>Python</span><span>Desktop UI</span><span>Excel export</span></div>
            <a href="https://github.com/LytroPlay/App-Absensi-dan-gaji-karyawan-simple" target="_blank" rel="noreferrer">View ↗</a>
          </article>
        </div>
      </section>

      <section className="section-shell about-section" id="about">
        <div className="about-statement" data-reveal>
          <p>03 / About</p>
          <h2>Curious by nature.<br /><em>Rigorous by practice.</em></h2>
        </div>
        <div className="about-copy" data-reveal>
          <p className="about-lead">
            I&apos;m an Informatics graduate from Gunadarma University who loves learning how AI works — then finding a practical way to ship it.
          </p>
          <p>
            My path started with web, Java, databases, and competitive programming. It grew into machine learning through my thesis: training, evaluating, and deploying an image classifier instead of stopping at a notebook.
          </p>
          <p>
            I work across ChatGPT, Claude, Kimi, and GLM for research, prompt design,
            prototyping, debugging, and technical documentation — while verifying outputs
            and staying aware of model limitations. I&apos;m looking for a team where I can
            learn fast, contribute carefully, and grow into an AI or machine learning engineer.
          </p>
        </div>

        <div className="skill-grid">
          {skills.map((group, index) => (
            <article className="skill-card" key={group.label} data-reveal data-tilt>
              <span>0{index + 1}</span>
              <h3>{group.label}</h3>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-shell">
          <div className="section-heading split-heading" data-reveal>
            <div><p>04 / Experience</p><h2>Learn, teach, <em>repeat.</em></h2></div>
            <p className="section-intro">Teaching strengthened the way I communicate technical ideas and support people with different learning speeds.</p>
          </div>

          <div className="timeline">
            <article data-reveal>
              <div className="timeline-date">Apr — Sep 2024</div>
              <div><span>Lembaga Pengembangan Komputer · Gunadarma University</span><h3>Java Practicum Instructor</h3><p>Taught beginner Java through 10 structured modules and guided 18 students toward completing their practicum projects on time.</p></div>
              <strong>18<small>learners guided</small></strong>
            </article>
            <article data-reveal>
              <div className="timeline-date">Sep 2023 — Sep 2024</div>
              <div><span>Lembaga Pengembangan Komputer · Gunadarma University</span><h3>Laboratory Assistant</h3><p>Supported 30–40 students per session across Database, Java, and Web Programming practical classes.</p></div>
              <strong>30–40<small>students / session</small></strong>
            </article>
          </div>
        </div>
      </section>

      <section className="section-shell credentials-section">
        <div className="section-heading split-heading" data-reveal>
          <div><p>05 / Credentials</p><h2>Proof of <em>progress.</em></h2></div>
          <p className="section-intro">Verified learning in LLM fluency, software engineering, and competitive programming — backed by hands-on project work.</p>
        </div>
        <div className="certificate-grid">
          {certificates.map((certificate) => (
            <a className="certificate-card" href={certificate.file} target="_blank" rel="noreferrer" key={certificate.title} data-reveal data-tilt>
              <div className="certificate-image"><img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" decoding="async" /></div>
              <span>{certificate.tag}</span>
              <h3>{certificate.title}</h3>
              <p>{certificate.issuer}</p>
              <b>Open certificate ↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="personal-section">
        <div className="personal-image"><img src="/mufli-street-car-v2.jpeg" alt="Mufli on a city street in Japan with a car in the background" data-parallax="0.025" loading="lazy" decoding="async" /></div>
        <div className="personal-copy" data-reveal>
          <p>06 / Beyond the screen</p>
          <h2>Technology is how I build.<br /><em>Curiosity is why.</em></h2>
          <p>I enjoy discovering new places, cultures, and ideas. That same curiosity drives how I learn technology: observe closely, ask better questions, and keep exploring.</p>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-glow" aria-hidden="true" />
        <div className="section-shell contact-inner" data-reveal>
          <p>Have a role, project, or idea?</p>
          <h2>Let&apos;s build what&apos;s <em>next.</em></h2>
          <div className="contact-links">
            <a href="mailto:kimimufli@gmail.com"><span>Email</span><strong>kimimufli@gmail.com</strong><i>↗</i></a>
            <a href="https://wa.me/6285183311404" target="_blank" rel="noreferrer"><span>WhatsApp</span><strong>0851 8331 1404</strong><i>↗</i></a>
            <a href="https://www.linkedin.com/in/mufliagnalnoorshodiq/" target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Connect professionally</strong><i>↗</i></a>
          </div>
          <div className="availability"><i /> Available for internships · AI / ML / Software Engineering</div>
        </div>
      </section>

      <footer>
        <a className="wordmark" href="#top">M<span>/</span>A</a>
        <p>Built with curiosity in South Jakarta · © 2026</p>
        <a href="https://github.com/LytroPlay" target="_blank" rel="noreferrer">GitHub ↗</a>
      </footer>
    </main>
  );
}
