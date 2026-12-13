const focusAreas = [
  {
    number: "01",
    title: "Web applications",
    description:
      "Fast, accessible experiences that make complicated workflows feel straightforward.",
    className: "web-art",
  },
  {
    number: "02",
    title: "Design systems",
    description:
      "Consistent, flexible UI foundations that help teams ship with clarity.",
    className: "system-art",
  },
  {
    number: "03",
    title: "Developer tools",
    description:
      "Small, dependable tools that remove friction from the way people build.",
    className: "tools-art",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Start with the people using the product and the job they need to get done.",
  },
  {
    number: "02",
    title: "Build with intention",
    description:
      "Choose the simplest sound solution, then make the details feel considered.",
  },
  {
    number: "03",
    title: "Refine and improve",
    description:
      "Use feedback and real-world results to make the next version better.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="M4.167 15.833 15.833 4.167M5.833 4.167h10v10"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a aria-label="Usman Khan, home" className="wordmark" href="#top">
            UK<span>.</span>
          </a>
          <nav aria-label="Main navigation" className="main-nav">
            <a href="#work">What I build</a>
            <a href="#approach">Approach</a>
            <a className="nav-contact" href="#contact">
              Say hello <ArrowIcon />
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section aria-labelledby="hero-title" className="hero container" id="top">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" />
              Software engineer · Product-minded
            </p>
            <h1 id="hero-title">
              Thoughtful software,
              <br />
              <span>built to be useful.</span>
            </h1>
            <p className="hero-description">
              I&apos;m Usman Khan. I turn complex problems into clear, reliable
              digital experiences—with care for every detail along the way.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore what I build <ArrowIcon />
              </a>
              <a
                className="text-link"
                href="https://github.com/usman-khan-dev"
                rel="noreferrer"
                target="_blank"
              >
                GitHub <ArrowIcon />
              </a>
            </div>
          </div>
          <div aria-hidden="true" className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-art-center">
              <span>UK</span>
              <span className="hero-art-star">✳</span>
            </div>
            <span className="art-note art-note-top">Ideas into interfaces</span>
            <span className="art-note art-note-bottom">Built with intention</span>
            <span className="art-coordinate">People · Products · Purpose</span>
          </div>
          <div aria-label="Areas of focus" className="hero-meta">
            <span>Based in software</span>
            <span className="meta-divider" />
            <span>Focused on people</span>
            <span className="meta-divider" />
            <span>Always learning</span>
          </div>
        </section>

        <section aria-labelledby="work-title" className="work-section" id="work">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">A few things I care about</p>
                <h2 id="work-title">
                  What I <span>build.</span>
                </h2>
              </div>
              <p className="section-intro">
                Good engineering is more than making things work. It&apos;s
                making them work well for the people who depend on them.
              </p>
            </div>
            <div className="focus-grid">
              {focusAreas.map((area) => (
                <article className="focus-card" key={area.number}>
                  <div
                    aria-hidden="true"
                    className={`focus-art ${area.className}`}
                  >
                    {area.className === "web-art" && (
                      <div className="browser-window">
                        <div className="browser-top">
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="browser-content">
                          <div className="browser-copy">
                            <span />
                            <span />
                            <span />
                          </div>
                          <div className="browser-block" />
                        </div>
                      </div>
                    )}
                    {area.className === "system-art" && (
                      <div className="system-panel">
                        <div className="system-colors">
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="system-line" />
                        <div className="system-button" />
                      </div>
                    )}
                    {area.className === "tools-art" && (
                      <div className="terminal-window">
                        <div className="terminal-top">
                          <span />
                          <span />
                          <span />
                        </div>
                        <p>
                          <span>$</span> npm run build
                        </p>
                        <div className="terminal-cursor" />
                      </div>
                    )}
                  </div>
                  <div className="focus-card-copy">
                    <span className="card-number">{area.number}</span>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="approach-title"
          className="approach-section container"
          id="approach"
        >
          <div className="approach-heading">
            <p className="eyebrow">How I work</p>
            <h2 id="approach-title">
              Clear thinking.
              <br />
              <span>Careful execution.</span>
            </h2>
            <p>
              The best solutions start by asking better questions, and get
              better through collaboration.
            </p>
          </div>
          <div className="approach-list">
            {approach.map((step) => (
              <article className="approach-step" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <span aria-hidden="true" className="step-plus">
                  +
                </span>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section" id="contact">
          <div className="container contact-inner">
            <div>
              <p className="eyebrow">Have a good problem to solve?</p>
              <h2 id="contact-title">
                Let&apos;s make
                <br />
                <span>something matter.</span>
              </h2>
            </div>
            <a
              aria-label="Connect with Usman Khan on GitHub"
              className="contact-link"
              href="https://github.com/usman-khan-dev"
              rel="noreferrer"
              target="_blank"
            >
              Connect on GitHub <ArrowIcon />
            </a>
            <span aria-hidden="true" className="contact-spark">
              ✳
            </span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a aria-label="Back to top" className="wordmark" href="#top">
            UK<span>.</span>
          </a>
          <p>Designed with care. Built with purpose.</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
