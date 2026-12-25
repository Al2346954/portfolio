// The studies shown on the site. Each one gets a line on the home page and a page of its own.
// Wording is a draft for Albert to rewrite. Every fact has its source in `sources`.
export type Study = {
  /** Only problems with shown: true get a page and a line on the home page. The rest stay in this file, hidden. */
  shown?: boolean;
  slug: string;
  title: string;
  /** Two sentences for the home page list. */
  gist: string;
  /** Supporting facts in the gist (lilac): figures, dates, names. */
  gistMarks: string[];
  /** What goes wrong for people. */
  problem: string;
  /** Supporting facts in the problem (lilac): figures, dates, names. */
  problemMarks: string[];
  /** Findings in the problem (bright yellow): the words that say what was found. Empty when there is none yet. */
  problemFindings: string[];
  /** One picture that is evidence for the problem. */
  figure?: { src: string; width: number; height: number; alt: string; caption: string };
  /** One short line someone affected actually wrote, with where it comes from. */
  quote?: { text: string; from: string };
  stats?: { value: string; caption: string }[];
  /** Why it matters, in one or two sentences. */
  why?: string;
  /** What will be tested. */
  test: string;
  /** The result. Stays "Not run yet." until there is one. */
  result: string;
  sources: { label: string; href: string }[];
};

export const studies: Study[] = [
  {
    slug: "sepe-menu",
    title: "Can people find the form that protects their benefit?",
    gist: "Lose your job in Spain and you have 15 working days to claim your benefit. Some pay 30 to 99 euros for an appointment that is free.",
    gistMarks: ["15 working days", "30 to 99 euros"],
    problemMarks: ["15 working days", "30 to 99 euros"],
    problemFindings: ["much of the public does not know it exists"],
    problem:
      "Lose your job in Spain and you have 15 working days to claim your benefit from SEPE, the public employment service. Claiming in person needs an appointment, and often none is free. An online form protects your claim date without one, but much of the public does not know it exists, and some pay 30 to 99 euros for an appointment that is free.",
    figure: {
      src: "assets/sepe-first-notice.jpg",
      width: 464,
      height: 740,
      alt: "A pop-up on sepe.es titled Aviso importante, filled with long paragraphs of administrative text.",
      caption:
        "What a visitor meets first on sepe.es, after the cookie box: a notice written in the organisation's own language. I found no mention of the form on the front page. Seen 24 Dec 2026.",
    },
    stats: [
      { value: "15 days", caption: "working days to claim before benefit days are lost" },
      { value: "€30–99", caption: "paid by some for an appointment that is free" },
      { value: "1.2 million", caption: "people use the site each month, by SEPE's own count" },
    ],
    why: "In 2020 Spain's ombudsman asked SEPE to make the information on its website simple, clear and accessible. SEPE accepted.",
    test: "I will ask 8 to 10 people to find five things in the site's menu, starting with the form that protects a claim when no appointment is free. Then I will rename and regroup what they could not find, and ask new people to try again.",
    result: "Not run yet.",
    sources: [
      { label: "Genbeta: the market in SEPE appointments, 3 Dec 2025", href: "https://www.genbeta.com/laboral/para-no-perder-su-prestacion-cada-vez-desempleados-recurren-a-venta-ilegal-citas-sepe-les-sale-99-euros" },
      { label: "Qué!: getting a SEPE appointment, 16 Jul 2026", href: "https://www.que.es/2026/07/16/problemas-cita-sepe-saturacion/" },
      { label: "Defensor del Pueblo: recommendation on SEPE's website, 2020", href: "https://www.defensordelpueblo.es/resoluciones/informacion-publicada-en-la-pagina-web-del-sepe" },
      { label: "sepe.es front page, seen 24 Dec 2026", href: "https://www.sepe.es/HomeSepe/" },
    ],
  },
  {
    slug: "renfe-ticket",
    title: "Can people choose the right Renfe ticket?",
    gist: "Type Madrid and you choose among 11 stations. Then come four kinds of ticket and four named extras for changes and refunds.",
    gistMarks: ["11 stations", "four kinds of ticket", "four named extras"],
    problemMarks: ["11 stations", "four kinds of ticket", "four named extras"],
    problemFindings: [],
    problem:
      "Buying a Renfe train ticket is a string of choices in Renfe's own vocabulary. Type Madrid and you choose among 11 stations. Then come four kinds of ticket and four named extras for changes and refunds, which can only be added at the moment you buy.",
    figure: {
      src: "assets/renfe-first-step.jpg",
      width: 486,
      height: 838,
      alt: "Renfe's ticket search on a phone-size screen: a list of Madrid stations with long official names, and a cookie message covering the lower half.",
      caption:
        "Step one on a phone-size screen. Typing Madrid gives 11 stations to choose from, under their full official names, while a cookie message covers the lower half of the screen. Seen 24 Dec 2026.",
    },
    stats: [
      { value: "11", caption: "stations offered when you type Madrid" },
      { value: "4", caption: "kinds of ticket: Básico, Elige Estándar, Elige Confort, Prémium" },
      { value: "4", caption: "named extras for changes and refunds, sold only at the moment of buying" },
    ],
    why: "One report scored Renfe's online ticket sales 4.8 out of 10.",
    test: "I will give five people one task: buy the right ticket for a trip they might have to move, stopping before any personal details. I will note which choices stop them and why, build a clickable version with fewer and plainer choices, and give the same task to five new people.",
    result: "Not run yet.",
    sources: [
      { label: "Renfe: what each ticket includes, and the extras", href: "https://www.renfe.com/es/es/viajar/prepara-tu-viaje/billetes-ave-y-largadistancia/todos-los-billetes.html" },
      { label: "Vozpopuli: the report on Renfe's online sales", href: "https://www.vozpopuli.com/economia/transporte/renfe-gasta-164-millones-en-mejorar-su-web-pero-las-redes-senalan-a-puente-la-venta-es-terrible.html" },
      { label: "renfe.com ticket search, seen 24 Dec 2026", href: "https://www.renfe.com/es/es" },
    ],
  },
  {
    slug: "electricity-contract",
    title: "Can people tell what electricity contract they have?",
    gist: "In Spain a household's electricity is either on a regulated price or on a free-market offer. In the energy regulator's 2019 survey, 64% of households could not say which one they had.",
    gistMarks: ["64% of households"],
    problem:
      "In Spain a household's electricity is either on a price the government regulates or on an offer from a company in the free market. In the energy regulator CNMC's household survey for the first half of 2019, 77% of households did not know that difference existed, and 64% could not say which of the two they had. 22% did not know how much power they had contracted.",
    problemMarks: ["77% of households", "22%"],
    problemFindings: ["64% could not say which of the two they had"],
    stats: [
      { value: "77%", caption: "of households did not know a regulated and a free-market price both exist, CNMC survey, first half of 2019" },
      { value: "64%", caption: "could not say which market their electricity was in, same survey" },
      { value: "22%", caption: "did not know their contracted power, same survey" },
    ],
    why: "The same gap showed in the regulator's 2017 survey, where more than 70% of households did not know which market they were in. Contracted power is one of the fixed costs on the bill: the higher it is, the higher that cost.",
    test: "Five people each look at their own latest electricity bill and try to say which market they are in, how much power they have contracted and what that power cost them.",
    result: "Not run yet.",
    sources: [
      { label: "CNMC, press note on the household panel for electricity and gas, first half of 2019", href: "https://www.cnmc.es/prensa/electricidad-gas-panel-hogares-CNMC-20191115" },
      { label: "CNMC, press note on the household panel, second quarter of 2017", href: "https://www.cnmc.es/node/365511" },
    ],
  },
  {
    slug: "digital-certificate",
    title: "Can people get Spain's digital certificate at the first try?",
    gist: "Spain's digital certificate is free and lets a person do public paperwork online. Getting it takes four steps in a fixed order, on the same computer and the same browser from start to finish.",
    gistMarks: ["four steps", "the same computer and the same browser"],
    problem:
      "Spain's digital certificate lets a person do public paperwork online, from taxes to the town register. Getting it takes four steps in a fixed order: install software, request it online, prove who you are at an office, then download it. The request and the download must happen on the same computer, with the same user and the same browser. The mint that issues it says that if a step is more complex than you might expect, it is for your security.",
    problemMarks: ["four steps", "the same computer, with the same user and the same browser"],
    problemFindings: ["more complex than you might expect"],
    figure: {
      src: "assets/fnmt-four-steps.jpg",
      width: 500,
      height: 900,
      alt: "The issuer's page on a phone-size screen: four numbered steps written as long sentences, with a cookie notice covering the lower part of the screen.",
      caption: "The official instructions on a phone-size screen. The four steps are long sentences, and a cookie notice covers the last ones. Seen 24 Dec 2026.",
    },
    stats: [
      { value: "4 steps", caption: "that must be done in the order given, by the issuer's own page" },
      { value: "1 hour", caption: "about how long after the identity check the download opens, by the issuer's page" },
      { value: "€2.99", caption: "plus taxes to prove identity by video instead of at an office, by the government's portal" },
    ],
    why: "The government's own portal calls it the most used electronic certificate. Some offices, the tax agency and Social Security among them, ask for an appointment for the identity check.",
    test: "Five people who have never had the certificate read the official page and say, before starting, what they need, in what order, and what would force them to start again.",
    result: "Not run yet.",
    sources: [
      { label: "FNMT, getting the certificate with an in-person identity check", href: "https://www.sede.fnmt.gob.es/certificados/persona-fisica/obtener-certificado-software" },
      { label: "FNMT, frequent question 1133 on the steps", href: "https://www.sede.fnmt.gob.es/ca-ES-VALENCIA/preguntas-frecuentes/-/asset_publisher/5a9kmeLaGgXw/content/1133-que-pasos-he-de-seguir-para-obtener-un-certificado-fnmt-de-persona-fisica-" },
      { label: "Spanish government portal, getting the FNMT electronic certificate", href: "https://administracion.gob.es/pag_Home/Tramites/ServiciosElectronicosFrecuentes/Obtencion-Certificado-Electronico-FNMT.html" },
    ],
  },
];

/** The problems shown on the site. */
export const shownStudies = studies.filter((study) => study.shown);
