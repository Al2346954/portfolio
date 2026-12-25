// A case on its own page, told in order with the design system's Steps: what was asked, what a person meets,
// whose problem each thing is, what changes (Tabs compare before and after), and where it stands.
// The design system has no picture component yet, so pictures and the marks on them are plain site markup (see site.css).
import type { ReactNode } from "react";
import { Mark, Row, SectionLabel, Steps, Tabs, TextLink } from "@ds";
import { SiteMenu } from "./SiteMenu";

export const decidimCase = {
  slug: "decidim-surveys",
  title: "Can people finish a city survey on a phone?",
  gist: "Decidim is open-source software that cities use to consult residents. On a phone its survey hides how long it is, packs the answers tight and puts Submit over the next question.",
  intro: "Decidim is open-source software that cities use to consult residents. This is a proposal for how its surveys could work on a phone.",
};

type Shot = { src: string; width: number; height: number; alt: string; marks?: ReactNode };
type Side = { title: string; shot: Shot; text: string; status?: "Fixed" | "Partly" | "Open" };
type Entry = { before: Side; after: Side };

const pct = (n: number) => `${n}%`;
const Bracket = ({ l, t, h, caps }: { l: number; t: number; h: number; caps?: boolean }) => (
  <span aria-hidden="true" className={caps ? "case-bracket case-bracket--caps" : "case-bracket"} style={{ left: pct(l), top: pct(t), height: pct(h) }} />
);
// An arrow whose tip sits at (l, t) and points in the direction given.
const turns = { left: 0, up: 90, right: 180, down: 270 };
const Arrow = ({ l, t, to = "left" }: { l: number; t: number; to?: keyof typeof turns }) => (
  <svg aria-hidden="true" className="case-arrow" style={{ left: pct(l), top: pct(t), transform: `translateY(-50%) rotate(${turns[to]}deg)` }} viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 6 H2" />
    <path d="M7 1 L2 6 L7 11" />
  </svg>
);
const Tag = ({ l, t, up, children }: { l: number; t: number; up?: boolean; children: ReactNode }) => (
  <span aria-hidden="true" className={up ? "case-tag case-tag--up" : "case-tag"} style={{ left: pct(l), top: pct(t) }}>
    <Mark>{children}</Mark>
  </span>
);

const b = (n: number, width: number, height: number, alt: string, marks?: ReactNode): Shot => ({ src: `decidim-b${n}.jpg`, width, height, alt, marks });
const a = (n: number, height: number, alt: string, marks?: ReactNode): Shot => ({ src: `decidim-a${n}.png`, width: 780, height, alt, marks });

const termsShot = b(7, 800, 264, "A tick box to accept the Terms of Service, under the last question.", <Arrow l={6.5} t={19} to="right" />);
const bothTicked = b(
  5,
  800,
  294,
  "The same four answers with both Very satisfied and Dissatisfie ticked.",
  <>
    <Arrow l={37} t={13} />
    <Arrow l={32} t={86} />
    <Tag l={45} t={7.5}>Both ticked</Tag>
  </>,
);

const beats: { name: string; entries: Entry[] }[] = [
  {
    name: "When you arrive",
    entries: [
      {
        before: {
          title: "Nothing says how long the survey is",
          shot: b(
            1,
            800,
            336,
            "The survey title. Nothing under it says how many questions there are.",
            <>
              <Arrow l={18} t={57} />
              <Tag l={26} t={52}>No question count</Tag>
            </>,
          ),
          text: "The survey has 2 questions. The screen doesn't say so, so you can't tell if you have time to start.",
        },
        after: {
          status: "Fixed",
          title: "It tells you: 2 questions",
          shot: a(1, 292, "The proposed title, with \"2 questions\" under it and a line showing question 1 of 2."),
          text: "The count sits under the title, and a line shows where you are.",
        },
      },
      {
        before: {
          title: "The first question starts almost halfway down",
          shot: b(
            2,
            972,
            940,
            "The top of the survey on a phone: a logo bar, a pink bar, the title, a band of empty space, and only then the first question.",
            <>
              <Bracket l={9} t={48.5} h={15.5} caps />
              <Tag l={13} t={54}>Empty space</Tag>
              <Arrow l={18} t={72.5} to="down" />
              <Tag l={23} t={71.5} up>
                First question
              </Tag>
            </>,
          ),
          text: "Two bars, the title and a band of empty space come first. On this phone the question begins more than 40% of the way down the screen.",
        },
        after: {
          status: "Partly",
          title: "The gap is gone, the bars stay",
          shot: a(2, 840, "The top of the proposed screen: the same two bars, then the title, the count and the first question straight after."),
          text: "The empty space under the title is removed. The two bars belong to the whole site, so they are not this proposal's to change.",
        },
      },
    ],
  },
  {
    name: "When you answer",
    entries: [
      {
        before: {
          title: "A small star is the only sign you must answer",
          shot: b(
            3,
            800,
            214,
            "A small grey line about required fields, then a question that ends in a star.",
            <>
              <Arrow l={74} t={17} />
              <Arrow l={88} t={83} />
            </>,
          ),
          text: "It sits after the question mark. The line that explains it is the smallest text on the screen.",
        },
        after: {
          status: "Fixed",
          title: "It says so in words",
          shot: a(3, 256, "The proposed question, with the line \"Choose one. This question needs an answer.\" under it."),
          text: "\"This question needs an answer\" sits right under the question.",
        },
      },
      {
        before: {
          title: "The answers are close enough to hit the wrong one",
          shot: b(
            4,
            800,
            294,
            "Four answers stacked closely, with a circle the size of a fingertip covering more than one row.",
            <>
              <Tag l={38} t={67}>A fingertip, 44 px</Tag>
              <Bracket l={62} t={24.1} h={24.5} />
              <Tag l={64} t={29}>One row, 36 px</Tag>
            </>,
          ),
          text: "Each answer is a row 36 px tall. The W3C's stricter guideline for touch asks for 44, so a tap can land on the row above or below.",
        },
        after: {
          status: "Fixed",
          title: "The whole row is the button",
          shot: a(
            4,
            524,
            "Four proposed answers as wide rows with round buttons. The chosen one has a frame and a tint.",
            <>
              <Bracket l={80} t={3.8} h={20.6} />
              <Tag l={82} t={8}>54 px</Tag>
            </>,
          ),
          text: "Tap anywhere on a row, 54 px tall. The chosen answer gets a frame and a tint, so you can see that it took.",
        },
      },
      {
        before: {
          title: "You can be very satisfied and dissatisfied at once",
          shot: bothTicked,
          text: "The survey lets you tick both. It was set up as \"choose several\". Decidim also has \"choose one\", which would have stopped this.",
        },
        after: {
          status: "Open",
          title: "Not a problem of this screen",
          shot: bothTicked,
          text: "The fix belongs where a survey is built, so that the person building it picks the right kind of question.",
        },
      },
    ],
  },
  {
    name: "When you finish",
    entries: [
      {
        before: {
          title: "Submit sits on top of the next question",
          shot: b(
            6,
            972,
            420,
            "A purple Submit button lying over the answers to the second question.",
            <>
              <Arrow l={43} t={60} />
              <Tag l={51} t={55}>An answer, cut off</Tag>
            </>,
          ),
          text: "The button is stuck to the bottom from the first second. It hides the answers under it, and you can send before you have seen them.",
        },
        after: {
          status: "Fixed",
          title: "One step at a time",
          shot: a(6, 496, "The bottom of the proposed screen: a button that says Next question, and under it \"1 of 2 answered\"."),
          text: "The button now says Next question. Submit only appears on the last screen, and a count shows how much you have answered.",
        },
      },
      {
        before: {
          title: "One more box waits after the last question",
          shot: termsShot,
          text: "A box to accept the terms sits at the very end, just above Submit. Nothing mentions it earlier.",
        },
        after: {
          status: "Open",
          title: "Still to decide",
          shot: termsShot,
          text: "Where the terms should go is a question for the people who run Decidim.",
        },
      },
    ],
  },
];

const sources = [
  { label: "Decidim's demo site: the survey as it is today", href: "https://try.decidim.org/en/processes/sup2035/f/2/surveys/3" },
  { label: "Decidim manual: the kinds of survey question", href: "https://docs.decidim.org/en/admin/components/surveys/" },
  { label: "Decidim design group: activity report 2023 to 2025", href: "https://meta.decidim.org/assemblies/eix-px/f/1990/posts/375" },
  { label: "W3C: target size for touch", href: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html" },
];

function Picture({ shot }: { shot: Shot }) {
  return (
    <div className="case-shot">
      <img src={`../assets/${shot.src}`} width={shot.width} height={shot.height} alt={shot.alt} />
      {shot.marks}
    </div>
  );
}

function Head({ n, title, status }: { n: number; title: string; status?: Side["status"] }) {
  return (
    <div className="case-head">
      <b className="case-num" aria-hidden="true">
        {n}
      </b>
      <div>
        {status ? (
          <SectionLabel as="p" rule={false}>
            {status === "Fixed" ? <Mark tone="result">Fixed</Mark> : status}
          </SectionLabel>
        ) : null}
        <h3 className="t-heading">{title}</h3>
      </div>
    </div>
  );
}

const numbered = beats.flatMap((beat) => beat.entries).map((entry, i) => ({ n: i + 1, ...entry }));
const numberOf = (entry: Entry) => numbered.find((e) => e.before === entry.before)!.n;
const report = sources[2];

export function CasePage() {
  const asked = (
    <>
      <p className="t-body">
        Decidim's design group lists <Mark>surveys</Mark> as a priority to improve. Its{" "}
        <TextLink href={report.href} inline>
          report for 2023 to 2025
        </TextLink>{" "}
        also says designers are mostly missing from its community.
      </p>
      <figure className="case-figure">
        <div className="case-shot">
          <img
            src="../assets/decidim-today.jpg"
            width={486}
            height={824}
            alt="The survey today: two bars, a title, a long gap, small tick boxes and a Submit button over the next question."
          />
        </div>
        <figcaption className="t-small">A survey on Decidim's demo site, 25 December 2026.</figcaption>
      </figure>
    </>
  );

  const meets = beats.map((beat) => (
    <section key={beat.name} className="case-beat">
      <SectionLabel as="h3">{beat.name}</SectionLabel>
      {beat.entries.map((entry) => (
        <article key={numberOf(entry)} className="case-entry">
          <Head n={numberOf(entry)} title={entry.before.title} />
          <Picture shot={entry.before.shot} />
          <p className="t-body">{entry.before.text}</p>
        </article>
      ))}
    </section>
  ));

  const whose = (
    <>
      <p className="t-body">Not all seven are for this screen to fix.</p>
      <div className="t-small case-rows">
        <Row name="This screen">No sign of length (1), the empty space (2), the star (3), the tight answers (4), Submit over the next question (6).</Row>
        <Row name="The whole site">The two bars above every page (2).</Row>
        <Row name="The survey builder">A pick-one question set up to take several answers (5).</Row>
        <Row name="Decidim's call">Where the terms box goes (7).</Row>
      </div>
    </>
  );

  const changes = numbered
    .filter((entry) => entry.after.status !== "Open")
    .map((entry) => (
      <article key={entry.n} className="case-entry">
        <Head n={entry.n} title={entry.after.title} status={entry.after.status} />
        <Tabs
          name={`problem-${entry.n}`}
          selected={1}
          keepHeight
          label="Before or after"
          tabs={[
            {
              label: "Before",
              content: (
                <>
                  <Picture shot={entry.before.shot} />
                  <p className="t-body">{entry.before.text}</p>
                </>
              ),
            },
            {
              label: "After",
              content: (
                <>
                  <Picture shot={entry.after.shot} />
                  <p className="t-body">{entry.after.text}</p>
                </>
              ),
            },
          ]}
        />
      </article>
    ));

  const stands = (
    <>
      <figure className="case-figure case-figure--first">
        <div className="case-shot">
          <img
            src="../assets/decidim-proposed.png"
            width={780}
            height={1688}
            alt="The proposed screen: the count of questions, one question, four wide answer rows and a Next question button."
          />
        </div>
        <figcaption className="t-small">The proposed screen.</figcaption>
      </figure>
      <div className="t-small case-rows">
        <Row name="Tested with people">Not yet.</Row>
        <Row name="Shared with Decidim">Not yet.</Row>
      </div>
    </>
  );

  return (
    <div className="site case">
      <header className="site-header">
        <p className="t-name">
          <TextLink href="../" inline>
            Albert Nambiaparambil Grashious
          </TextLink>
        </p>
        <SiteMenu home="../" />
      </header>
      <main>
        <h1 className="t-display">{decidimCase.title}</h1>
        <p className="t-body">{decidimCase.intro}</p>

        <div className="case-steps">
          <Steps
            label="The case, step by step"
            steps={[
              { id: "asked", label: "What Decidim asked for", content: asked },
              { id: "meets", label: "What a person meets today", content: meets },
              { id: "whose", label: "Whose problem each one is", content: whose },
              { id: "changes", label: "What changes on the screen", content: changes },
              { id: "stands", label: "Where it stands", content: stands },
            ]}
          />
        </div>

        <section id="sources" className="site-section">
          <SectionLabel>Sources</SectionLabel>
          <ul className="site-list">
            {sources.map((s) => (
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
