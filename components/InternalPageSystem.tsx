import Link from "./SiteLink";
import type { ContentPage, ContentSection } from "../lib/site-content-v2";
import { navigation } from "../lib/site-data";

const themeLabels: Record<string, string> = {
  research: "Biological systems",
  publications: "Citation architecture",
  "evidence-mechanism": "Causal reasoning",
  "research-notes": "Scientific thinking",
  "peer-review-editorial-service": "Evidence appraisal",
  "talks-conferences": "Scientific exchange",
  "professional-engagement": "Professional networks",
  projects: "Research trajectory",
  cv: "Academic record",
  contact: "Correspondence",
};

export function ScientificMotif({ theme }: { theme: string }) {
  return (
    <div className={`internal-motif internal-motif--${theme}`} aria-hidden="true">
      <i className="motif-ring motif-ring-a" /><i className="motif-ring motif-ring-b" />
      <i className="motif-path motif-path-a" /><i className="motif-path motif-path-b" />
      <span className="motif-node motif-node-a" /><span className="motif-node motif-node-b" /><span className="motif-node motif-node-c" />
      <span className="motif-cell motif-cell-a" /><span className="motif-cell motif-cell-b" /><span className="motif-cell motif-cell-c" />
    </div>
  );
}

export function InternalHero({ eyebrow, title, intro, theme, action }: { eyebrow: string; title: string; intro: string; theme: string; action?: React.ReactNode }) {
  return (
    <section className={`internal-hero internal-hero--${theme}`}>
      {({
        "talks-conferences": "conference-atmosphere",
        publications: "publications-atmosphere",
        "research-notes": "research-notes-atmosphere",
        projects: "projects-atmosphere",
        research: "research-atmosphere",
        "peer-review-editorial-service": "peer-review-atmosphere",
        "evidence-mechanism": "evidence-atmosphere",
        "professional-engagement": "professional-engagement-atmosphere",
        cv: "cv-atmosphere",
        contact: "contact-atmosphere",
      } as Record<string, string>)[theme] && (
        <div className={({
          "talks-conferences": "conference-atmosphere",
          publications: "publications-atmosphere",
          "research-notes": "research-notes-atmosphere",
          projects: "projects-atmosphere",
          research: "research-atmosphere",
          "peer-review-editorial-service": "peer-review-atmosphere",
          "evidence-mechanism": "evidence-atmosphere",
          "professional-engagement": "professional-engagement-atmosphere",
          cv: "cv-atmosphere",
          contact: "contact-atmosphere",
        } as Record<string, string>)[theme]} aria-hidden="true" />
      )}
      <div className="internal-hero-copy">
        <div className="internal-hero-index"><span>{eyebrow}</span><i /><span>{themeLabels[theme] ?? "Research identity"}</span></div>
        <h1>{title}</h1>
        <p>{intro}</p>
        {action}
      </div>
      <ScientificMotif theme={theme} />
    </section>
  );
}

function statusFor(page: ContentPage, section: ContentSection) {
  if (page.slug === "publications") return section.number === "ACCEPTED" ? "Accepted" : section.number === "CONFERENCE" ? "Published conference abstract" : "Published";
  if (page.slug === "projects") return section.body.toLowerCase().includes("invited") ? "Invited" : "In development";
  if (page.slug === "talks-conferences") return section.number === "APT 2026" ? "Oral presentation" : "Accepted speaker";
  return null;
}

function SectionLink({ section }: { section: ContentSection }) {
  const links = section.links ?? (section.link ? [section.link] : []);
  if (!links.length) return null;
  return (
    <div className="internal-section-links">
      {links.map((item) => {
        const content = <>{item.label} <span aria-hidden="true">↗</span></>;
        return item.href.startsWith("http")
          ? <a key={item.href} className="internal-section-link" href={item.href} target="_blank" rel="noopener noreferrer">{content}</a>
          : <Link key={item.href} className="internal-section-link" href={item.href}>{content}</Link>;
      })}
    </div>
  );
}

function EvidencePathway() {
  return (
    <section className="evidence-pathway" aria-labelledby="evidence-pathway-title">
      <div><p>Evidence pathway</p><h2 id="evidence-pathway-title">From observation to stronger mechanistic inference.</h2></div>
      <ol>
        {["Observation", "Association", "Perturbation", "Dependency", "Rescue / Mediation", "Stronger mechanistic inference"].map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}
      </ol>
      <small>This pathway is a calibration framework, not a requirement that every study contain every stage.</small>
    </section>
  );
}

export function CrossPageNav({ currentPath }: { currentPath: string }) {
  const index = navigation.findIndex(([, href]) => href === currentPath);
  const previous = index > 0 ? navigation[index - 1] : null;
  const next = index >= 0 && index < navigation.length - 1 ? navigation[index + 1] : null;
  return (
    <nav className="internal-cross-nav" aria-label="Explore related sections">
      {previous ? <Link href={previous[1]}><span>Previous section</span><strong>← {previous[0]}</strong></Link> : <span />}
      {next ? <Link href={next[1]}><span>Next section</span><strong>{next[0]} →</strong></Link> : <Link href="/research"><span>Continue exploring</span><strong>Research →</strong></Link>}
    </nav>
  );
}

export function InternalContentPage({ page }: { page: ContentPage }) {
  return (
    <main className={`internal-page internal-page--${page.slug}`}>
      <InternalHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} theme={page.slug} />
      {page.slug === "peer-review-editorial-service" && (
        <section className="internal-sections" aria-label="Verified peer-review record">
          <article className="internal-section">
            <div className="internal-section-rail"><span>WOS</span><i /></div>
            <div className="internal-section-content">
              <div className="internal-section-heading"><h2>Verified Peer-Review Record</h2></div>
              <p>Explore my publicly documented peer-review contributions through my Web of Science Researcher Profile.</p>
              <a className="internal-section-link" href="https://www.webofscience.com/wos/author/record/OXB-6292-2025" target="_blank" rel="noopener noreferrer">View Web of Science Record <span aria-hidden="true">↗</span></a>
            </div>
            <div className="internal-section-geometry" aria-hidden="true"><i /><i /><i /></div>
          </article>
        </section>
      )}
      {page.slug === "evidence-mechanism" && <EvidencePathway />}
      <section className="internal-sections" aria-label={`${page.title} sections`}>
        {page.sections.map((section) => {
          const status = statusFor(page, section);
          return (
            <div key={`${section.number}-${section.title}`}>
              {page.slug === "publications" && section.number === "CONFERENCE" && <header className="publication-group-heading"><span>Published Conference Abstracts</span><h2>Conference contributions with an official published record.</h2></header>}
            <article className={`internal-section internal-section--${section.number.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              {page.slug === "peer-review-editorial-service" && section.title.startsWith("Phytomedicine") && (
                <div className="phytomedicine-corner-seal" aria-label="Elsevier reviewer recognition — 100 completed reviews">
                  <span>Elsevier</span><strong>100</strong><small>REVIEWS</small>
                </div>
              )}
              <div className="internal-section-rail"><span>{section.number}</span><i /></div>
              <div className="internal-section-content">
                <div className="internal-section-heading">{status && <span className="internal-status">{status}</span>}<h2>{section.title}</h2></div>
                <p>{section.body}</p>
                {section.meta && <dl className="internal-meta">{section.meta.map((item) => { const [label, ...value] = item.split(": "); return <div key={item}><dt>{label}</dt><dd>{value.join(": ") || label}</dd></div>; })}</dl>}
                {section.points && <ul className="internal-points">{section.points.map((point) => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul>}
                <SectionLink section={section} />
                {page.slug === "talks-conferences" && section.number === "APT 2026" && (
                  <>
                    <div className="conference-certificate" aria-labelledby="apt-certificate-title">
                      <div className="conference-certificate-preview">
                        <a href="/apt-2026-certificate-of-presentation.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open the official Certificate of Presentation PDF">
                          <img
                            src="/apt-2026-certificate-preview.png"
                            alt="Official Certificate of Presentation issued by The Physiological Society to Elnaz Kyavar for oral communication OC10 at Advancing Physiology Together 2026"
                          />
                        </a>
                      </div>
                      <div className="conference-certificate-copy">
                        <span className="conference-certificate-kicker">OFFICIAL RECOGNITION</span>
                        <h3 id="apt-certificate-title">Certificate of Presentation</h3>
                        <p>Official recognition of oral communication OC10 at Advancing Physiology Together 2026, issued by The Physiological Society and signed by Professor Mike Tipton, President.</p>
                      </div>
                    </div>
                    <section className="conference-anniversary-book" aria-labelledby="apt-anniversary-book-title">
                      <div className="conference-anniversary-mark" aria-hidden="true">
                        <span>1876</span>
                        <strong>150</strong>
                        <span>2026</span>
                      </div>
                      <div className="conference-anniversary-copy">
                        <span className="conference-anniversary-kicker">THE PHYSIOLOGICAL SOCIETY · 150TH ANNIVERSARY</span>
                        <h3 id="apt-anniversary-book-title">A contribution to the Society’s historical record</h3>
                        <p>The Physiological Society designated 2026 as its 150th anniversary year. Abstracts presented across the year are being preserved in a special 150th Anniversary Abstract Booklet — a historical archive capturing a snapshot of physiological research in 2026.</p>
                        <div className="conference-anniversary-feature">
                          <small>FEATURED CONTRIBUTION · OC10 · ABSTRACT BOOK p. 19</small>
                          <strong>When physiological responses diverge: What environmental interactions reveal about biological acclimation</strong>
                          <span>Elnaz Kyavar · Neda Soltani · Sara Saadatmand · Nariman Mosaffa · Hadi Tabani</span>
                        </div>
                        <div className="conference-anniversary-actions">
                          <a className="conference-anniversary-link" href="/APT2026-Abstract_Book.pdf#page=19" target="_blank" rel="noopener noreferrer">Open the official Abstract Book · p. 19 <span aria-hidden="true">↗</span></a>
                          <a className="conference-anniversary-link conference-anniversary-link--secondary" href="https://www.physoc.org/events/advancing-physiology-together/" target="_blank" rel="noopener noreferrer">Explore APT 2026 at The Physiological Society <span aria-hidden="true">↗</span></a>
                        </div>
                      </div>
                    </section>
                    <a className="conference-poster-qr" href="https://api.ltb.io/show/ACUIL" target="_blank" rel="noopener noreferrer" aria-label="Open APT 2026 interactive conference poster">
                      <img src="/apt2026-interactive-poster-qr.svg" alt="QR code for the APT 2026 interactive conference poster" />
                      <span><small>INTERACTIVE POSTER</small><strong>Scan to explore</strong></span>
                    </a>
                  </>
                )}
              </div>
              <div className="internal-section-geometry" aria-hidden="true"><i /><i /><i /></div>
            </article>
            </div>
          );
        })}
      </section>
      {page.closing && <blockquote className="internal-closing">{page.closing}</blockquote>}
      <CrossPageNav currentPath={`/${page.slug}`} />
    </main>
  );
}
