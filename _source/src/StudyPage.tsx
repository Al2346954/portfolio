// One problem on its own page, built for reading: figures first, links to each section, then the sections.
// The design system has no picture component yet, so the picture is plain site markup (see site.css).
import { JumpLinks, StatStrip, TextLink } from "@ds";
import { withMarks } from "./marks";
import type { Study } from "./studies";

export function StudyPage({ study, position, total }: { study: Study; position: number; total: number }) {
  const sections = [
    { href: "#the-problem", label: "The problem" },
    ...(study.why ? [{ href: "#why-it-matters", label: "Why it matters" }] : []),
    { href: "#the-test", label: "The test" },
    { href: "#the-result", label: "The result" },
    { href: "#sources", label: "Sources" },
  ];
  return (
    <div className="site">
      <div className="site-top">
        <TextLink href="../" back>
          All problems
        </TextLink>
        <span className="t-meta site-muted">
          {position} of {total}
        </span>
      </div>
      <h1 className="t-display">{study.title}</h1>
      {study.stats ? <StatStrip stats={study.stats} /> : null}
      <JumpLinks links={sections} />

      <main>
        <section id="the-problem" className="site-block">
          <h2 className="t-heading">The problem</h2>
          <p className="t-body">{withMarks(study.problem, study.problemMarks, study.problemFindings)}</p>
          {study.quote ? (
            <figure className="site-figure">
              <blockquote className="t-body">“{study.quote.text}”</blockquote>
              <figcaption className="t-small site-muted">{study.quote.from}</figcaption>
            </figure>
          ) : null}
          {study.figure ? (
            <figure className="site-figure">
              <img src={`../${study.figure.src}`} width={study.figure.width} height={study.figure.height} alt={study.figure.alt} />
              <figcaption className="t-small">{study.figure.caption}</figcaption>
            </figure>
          ) : null}
        </section>

        {study.why ? (
          <section id="why-it-matters" className="site-block">
            <h2 className="t-heading">Why it matters</h2>
            <p className="t-body">{study.why}</p>
          </section>
        ) : null}

        <section id="the-test" className="site-block">
          <h2 className="t-heading">The test</h2>
          <p className="t-body">{study.test}</p>
        </section>

        <section id="the-result" className="site-block">
          <h2 className="t-heading">The result</h2>
          <p className="t-body">{study.result}</p>
        </section>

        <section id="sources" className="site-block">
          <h2 className="t-heading">Sources</h2>
          <ul className="site-list">
            {study.sources.map((s) => (
              <li key={s.href} className="t-small">
                <TextLink href={s.href} inline>
                  {s.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
