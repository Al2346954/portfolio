// The portfolio home page: a plain list to browse. Built only from the design system and Albert's own words.
import { ProjectEntry, SectionLabel, TextLink } from "@ds";
import { decidimCase } from "./CasePage";
import { withMarks } from "./marks";
import { SiteMenu } from "./SiteMenu";
import { shownStudies as studies } from "./studies";

export function Home() {
  return (
    <div className="site">
      <header className="site-header">
        <h1 className="t-name">Albert Nambiaparambil Grashious</h1>
        <SiteMenu home="" />
        <p className="t-small site-muted site-role">
          Product designer · Discovery and prototyping
          <br />
          Madrid, Spain
        </p>
      </header>

      <main>
        <p className="t-body">
          I start from evidence, prototype early at the fidelity each question needs, and let teams experience an idea
          before investing in it.
        </p>

        <section id="work" className="site-section">
          <SectionLabel>Work</SectionLabel>
          <ProjectEntry title={decidimCase.title} story={decidimCase.gist} href={`${decidimCase.slug}/`} linkLabel="Read the case" />
        </section>

        {studies.length ? (
          <section id="problems" className="site-section">
            <SectionLabel count={studies.length}>Problems</SectionLabel>
            {studies.map((study) => (
              <ProjectEntry
                key={study.slug}
                title={study.title}
                story={withMarks(study.gist, study.gistMarks)}
                href={`${study.slug}/`}
                linkLabel="Read the problem"
              />
            ))}
          </section>
        ) : null}

        <section id="speaking" className="site-section">
          <SectionLabel>Speaking</SectionLabel>
          <p className="t-heading site-gap-s">Design thinking in day-to-day life</p>
          <p className="t-meta site-muted">Live talk · 17 Nov 2026</p>
        </section>

        <section id="contact" className="site-section">
          <SectionLabel>Contact</SectionLabel>
          <p>
            <TextLink href="mailto:albert.gracious@gmail.com">albert.gracious@gmail.com</TextLink>
          </p>
        </section>
      </main>
    </div>
  );
}
