import { renderToStaticMarkup } from "react-dom/server";
import { CasePage, decidimCase } from "./CasePage";
import { Home } from "./Home";
import { StudyPage } from "./StudyPage";
import { shownStudies as studies } from "./studies";

// Prints every page as JSON: where it goes, its title and description, and its HTML.
const pages = [
  { path: "", title: "", description: "", html: renderToStaticMarkup(<Home />) },
  { path: `${decidimCase.slug}/`, title: decidimCase.title, description: decidimCase.intro, html: renderToStaticMarkup(<CasePage />) },
  ...studies.map((study, i) => ({
    path: `${study.slug}/`,
    title: study.title,
    description: study.problem,
    html: renderToStaticMarkup(<StudyPage study={study} position={i + 1} total={studies.length} />),
  })),
];
process.stdout.write(JSON.stringify(pages));
