// A case on its own page: the finished design beside today's, then each problem shown on the real screen,
// with a switch between Before and After. The switch is two radio buttons and CSS, so the site stays free of scripts.
// The design system has no picture or switch component yet, so both are plain site markup (see site.css).
import type { ReactNode } from "react";
import { Mark, Row, SectionLabel, TextLink } from "@ds";

export const decidimCase = {
  slug: "decidim-surveys",
  title: "Can people finish a city survey on a phone?",
  gist: "Decidim is open-source software that cities use to consult residents. On a phone its survey hides how long it is, packs the answers tight and puts Submit over the next question.",
  intro:
    "Decidim is open-source software that cities use to consult residents. This is a proposal for how its surveys could work on a phone. The before is Decidim's public demo site on 25 December 2026.",
};

type Shot = { src: string; width: number; height: number; alt: string; marks?: ReactNode };
type Side = { title: string; shot: Shot; text: string; status?: "Fixed" | "Partly" | "Open" };
type Entry = { before: Side; after: Side };

const pct = (n: number) => `${n}%`;
const Box = ({ l, t, w, h }: { l: number; t: number; w: number; h: number }) => (
  <span aria-hidden="true" className="case-box" style={{ left: pct(l), top: pct(t), width: pct(w), height: pct(h) }} />
);
const Line = ({ t }: { t: number }) => <span aria-hidden="true" className="case-line" style={{ top: pct(t) }} />;
const Bracket = ({ l, t, h }: { l: number; t: number; h: number }) => (
  <span aria-hidden="true" className="case-bracket" style={{ left: pct(l), top: pct(t), height: pct(h) }} />
);
const Tag = ({ l, t, up, children }: { l: number; t: number; up?: boolean; children: ReactNode }) => (
  <span aria-hidden="true" className={up ? "case-tag case-tag--up" : "case-tag"} style={{ left: pct(l), top: pct(t) }}>
    <Mark>{children}</Mark>
  </span>
);

const b = (n: number, width: number, height: number, alt: string, marks?: ReactNode): Shot => ({ src: `decidim-b${n}.jpg`, width, height, alt, marks });
const a = (n: number, height: number, alt: string, marks?: ReactNode): Shot => ({ src: `decidim-a${n}.png`, width: 780, height, alt, marks });

const termsShot = b(7, 800, 264, "A tick box to accept the Terms of Service, under the last question.", <Box l={5} t={8} w={90} h={21} />);
const bothTicked = b(
  5,
  800,
  294,
  "The same four answers with both Very satisfied and Dissatisfie ticked.",
  <>
    <Box l={6.5} t={3.4} w={31} h={17} />
    <Box l={6.5} t={77} w={27} h={17} />
    <Tag l={40} t={4}>Both ticked</Tag>
  </>,
);

const beats: { name: string; entries: Entry[] }[] = [
  {
    name: "When you arrive",
    entries: [
      {
        before: {
          title: "You can't tell if it is 2 questions or 20",
          shot: b(
            1,
            800,
            336,
            "The survey title with an empty band under it.",
            <>
              <Box l={7.75} t={43.5} w={85.75} h={42} />
              <Tag l={9.5} t={49}>Nothing here</Tag>
            </>,
          ),
          text: "Under the title there is an empty band. Nothing says how long this will take, so you can't judge whether to start now.",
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
            "The top of the survey on a phone: a logo bar, a pink bar, the title, an empty band, and only then the first question.",
            <>
              <Line t={72.6} />
              <Tag l={3} t={72.6} up>
                The questions start here
              </Tag>
            </>,
          ),
          text: "Two bars, the title and the empty band come first. On this phone the question begins more than 40% of the way down the screen.",
        },
        after: {
          status: "Partly",
          title: "The gap is gone, the bars stay",
          shot: a(2, 840, "The top of the proposed screen: the same two bars, then the title, the count and the first question straight after."),
          text: "The empty band under the title is removed. The two bars belong to the whole site, so they are not this proposal's to change.",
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
              <Box l={6} t={5} w={68} h={22} />
              <Box l={80} t={68} w={8} h={26} />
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
              <Box l={13.5} t={54.5} w={31} h={11} />
              <Tag l={46.5} t={54.5}>An answer, cut off</Tag>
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

function SideView({ n, side, when }: { n: number; side: Side; when: "before" | "after" }) {
  return (
    <div className={when === "before" ? "is-before" : "is-after"}>
      <div className="case-head">
        <b className="case-num" aria-hidden="true">
          {n}
        </b>
        <div>
          {side.status ? (
            <SectionLabel as="p" rule={false}>
              {side.status === "Fixed" ? <Mark tone="result">Fixed</Mark> : side.status}
            </SectionLabel>
          ) : null}
          <h3 className="t-heading">{side.title}</h3>
        </div>
      </div>
      <Picture shot={side.shot} />
      <p className="t-body">{side.text}</p>
    </div>
  );
}

export function CasePage() {
  let n = 0;
  return (
    <div className="site case">
      <div className="site-top">
        <TextLink href="../" back>
          All work
        </TextLink>
        <span className="t-meta site-muted">Decidim · open source</span>
      </div>
      <h1 className="t-display">{decidimCase.title}</h1>
      <p className="t-body">{decidimCase.intro}</p>

      <div className="case-pair">
        <figure>
          <div className="case-shot">
            <img
              src="../assets/decidim-today.jpg"
              width={486}
              height={824}
              alt="The survey today: two bars, a title, a long gap, small tick boxes and a Submit button over the next question."
            />
          </div>
          <SectionLabel as="figcaption" rule={false}>
            Today
          </SectionLabel>
        </figure>
        <figure>
          <div className="case-shot">
            <img
              src="../assets/decidim-proposed.png"
              width={780}
              height={1688}
              alt="The proposed screen: the count of questions, one question, four wide answer rows and a Next question button."
            />
          </div>
          <SectionLabel as="figcaption" rule={false}>
            Proposed
          </SectionLabel>
        </figure>
      </div>

      <p className="t-body case-lead">Follow one person through the survey. Switch between what they meet today and what changes.</p>

      <input className="case-radio" type="radio" name="view" id="view-before" defaultChecked />
      <input className="case-radio" type="radio" name="view" id="view-after" />
      <div className="case-switch">
        <label className="ds-text-link" htmlFor="view-before">
          Before · 7 problems
        </label>
        <label className="ds-text-link" htmlFor="view-after">
          After · 4 fixed
        </label>
      </div>

      <main className="case-body">
        {beats.map((beat) => (
          <section key={beat.name} className="case-beat">
            <SectionLabel>{beat.name}</SectionLabel>
            {beat.entries.map((entry) => {
              n += 1;
              return (
                <article key={n} className="case-entry">
                  <div className="case-flip">
                    <SideView n={n} side={entry.before} when="before" />
                    <SideView n={n} side={entry.after} when="after" />
                  </div>
                  <div className="case-flip">
                    <label className="ds-text-link is-before" htmlFor="view-after">
                      See after
                    </label>
                    <label className="ds-text-link is-after" htmlFor="view-before">
                      See before
                    </label>
                  </div>
                </article>
              );
            })}
          </section>
        ))}

        <section id="where-this-stands" className="site-section">
          <SectionLabel>Where this stands</SectionLabel>
          <div className="t-small">
            <Row name="Tested with people">Not yet. Five people on their own phones is the next step.</Row>
            <Row name="Shared with Decidim">Not yet.</Row>
            <Row name="Screen reader">Not checked yet.</Row>
          </div>
        </section>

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
