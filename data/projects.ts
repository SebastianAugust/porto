/**
 * The shipped catalog — each entry is a full case study, not a brochure line.
 * Every project owns a `/projects/[slug]` detail page generated from this data,
 * so adding a project here automatically gives it a page, a sitemap entry, and
 * a card on the homepage.
 *
 * Order here is the order on the homepage. The `featured` project renders as
 * the full-width hero card; the rest fill an even 2-column grid below it, so
 * keep the non-featured count even to avoid an orphan card.
 *
 * Anything that was inferred rather than confirmed by the owner is marked with
 * a `// REVIEW:` comment. Search this file for `REVIEW` to find them.
 */
export type ProjectStatus = "Live" | "Deployed" | "In Dev" | "Demo";

export interface ProjectStat {
  /** Short caption, e.g. "features", "timeline", "real client". */
  label: string;
  /** The headline number/figure, e.g. "17", "1mo", "1". */
  value: string;
}

export interface Project {
  /** URL-friendly id — the page lives at /projects/[slug]. */
  slug: string;
  name: string;
  status: ProjectStatus;
  /** One line under the title. */
  tagline: string;
  /** Your role on the project, e.g. "Sole developer — frontend, backend, deployment". */
  role: string;
  /** How it came about: self-initiated / group / course. */
  context: string;
  /** When it ran, matching the CV, e.g. "Apr 2026 — Present". */
  period: string;
  /** What problem this solved. */
  problem: string;
  /** The solution + key features. */
  whatIBuilt: string;
  /** ONE hard technical challenge + how it was solved (the headline section). */
  hardProblem: string;
  /** The key takeaway — what building it taught you. */
  learned: string;
  /** Tech used, e.g. ["React", "Laravel", "MySQL"]. */
  stack: string[];
  /** Headline figures shown as a 3-up tile row. */
  stats: ProjectStat[];
  /**
   * Screenshot paths under /public/projects/<slug>/. The first image is the
   * card cover and detail-page hero; the rest fill the gallery.
   * Convention: cover.png (1600x1000), gallery-1.png, gallery-2.png.
   */
  images: string[];
  /** Live site, when there is one. */
  liveUrl?: string;
  /** Public source, when there is one. */
  sourceUrl?: string;
  /** Featured projects get a subtle blue border glow on their card. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "lawang-sewu-pos",
    name: "Lawang Sewu POS",
    status: "Live",
    tagline: "Point-of-sale system for a local small eatery",
    role: "Sole developer - frontend, backend, deployment",
    context: "Self-initiated through a scholarship's UMKM program",
    period: "Apr 2026 — Present",
    problem:
      "A small food business still recorded sales manually. The owner, who is dealing with a serious illness, struggled to find time to reconcile daily income accurately, leaving room for errors and employee fraud.",
    whatIBuilt:
      "A full-stack POS with a cashier transaction flow, an owner dashboard, WhatsApp daily reports (Fonnte), thermal receipt printing, and PDF/Excel export.",
    hardProblem:
      "The hardest part wasn't the code — it was understanding what the owner actually needed. She runs the business while dealing with a serious illness, isn't technical, and couldn't spare time to learn a complex tool. I had to translate vague, real-world pain points into a system simple enough that she could use it with no training, while still capturing every transaction for fraud prevention and accurate reporting. Getting that balance — powerful enough to be useful, simple enough to be effortless — was the real challenge.",
    learned:
      "How to turn a real person's pain points into working software, and how to handle messy production-deployment issues (storage paths, CORS, server config) that never show up in tutorials.",
    stack: ["React", "Laravel", "MySQL", "Tailwind", "Vercel", "Hostinger"],
    stats: [
      { value: "17", label: "features" },
      { value: "1mo", label: "timeline" },
      { value: "1", label: "real client" },
    ],
    images: [
      "/projects/lawang-sewu-pos/cover.png",
      "/projects/lawang-sewu-pos/gallery-1.png",
      "/projects/lawang-sewu-pos/gallery-2.png",
    ],
    liveUrl: undefined, // PLACEHOLDER — add live URL when ready
    sourceUrl: undefined, // PLACEHOLDER — private/owner repo, decide later
    featured: true,
  },
  {
    slug: "ai-orbit-solar",
    name: "AI-ORBIT Solar Monitoring",
    status: "Deployed",
    tagline: "Agentic ML system for solar power plant anomaly detection",
    role: "Fullstack - ML pipeline, dashboard, system integration",
    context: "Group project (3 members) - AI course final",
    period: "May 2026 — Jun 2026",
    problem:
      "Solar power plants need to catch performance anomalies early, but raw sensor data is noisy and hard to interpret manually.",
    whatIBuilt:
      "An agentic system combining 5 ML models with a 3-layer agent architecture, a real-time dashboard, and automated Telegram alerts, containerized with Docker.",
    // REVIEW: The models showed unrealistically high accuracy at first because of data leakage — the scaler was fit on the full dataset before the train/test split. I fixed the pipeline so scaling happens after the split, which gave honest, trustworthy performance.
    hardProblem:
      "The models showed unrealistically high accuracy at first because of data leakage - the scaler was fit on the full dataset before the train/test split. I fixed the pipeline so scaling happens after the split, which gave honest, trustworthy performance.",
    learned:
      "How to integrate multiple ML models into one working system, and that building AI is mostly about the pipeline around the model - not just training it.",
    stack: ["Python", "XGBoost", "LSTM", "Docker", "Railway", "Streamlit"],
    stats: [
      { value: "5", label: "ML models" },
      { value: "3", label: "agent layers" },
      { value: "Live", label: "alerts" },
    ],
    images: [
      "/projects/ai-orbit-solar/cover.png",
      "/projects/ai-orbit-solar/gallery-1.png",
      "/projects/ai-orbit-solar/gallery-2.png",
    ],
    liveUrl: undefined, // PLACEHOLDER — add deployed URL if public
    sourceUrl: "https://github.com/web-shooter-3-6/ai-orbit-solar-power-plant",
  },
  {
    slug: "roady",
    name: "Roady!",
    status: "In Dev",
    tagline: "Road accident warning system for drivers in Bandung",
    role: "Frontend - mobile app and web dashboard",
    context: "Group project (5 members) - Software Engineering course",
    period: "Sep 2026 — Present",
    problem:
      "Drivers in Bandung have no simple way to know which road spots are accident-prone before they reach them, and the transport agency (Dishub) lacks one place to see and act on those spots. The project is aligned with SDG 3.6: reducing deaths and injuries from road traffic accidents.",
    whatIBuilt:
      "A mobile app (Expo, React Native) that warns drivers of accident-prone spots on a map and lets them report incidents, plus a React web dashboard on Vercel for the transport agency and admins. Three roles: driver, agency (Dishub), and admin. API and database integration is in progress.",
    // REVIEW: inferred from the repo setup (mock/real API layer switched by an env flag). Confirm this is the challenge you want to headline.
    hardProblem:
      "Both frontends had to be built before the backend existed. I routed every API call through a single layer with a mock implementation that returns exactly the shapes defined in the team's API spec, switchable to the real HTTP client with one environment flag. That let the mobile and web screens be built and demoed early, and moving to the real API means swapping one implementation instead of rewriting screens.",
    // REVIEW: guessed takeaway, rewrite in your own words.
    learned:
      "How to keep two frontends (mobile and web) consistent against one shared contract, and how much smoother a team project runs when the API shape is agreed on before anyone writes code.",
    stack: ["React Native", "Expo", "React", "Vite", "TypeScript", "Vercel"],
    // REVIEW: stats picked from the brief (roles, apps, team size). Swap in stronger numbers if you have them.
    stats: [
      { value: "3", label: "user roles" },
      { value: "2", label: "apps" },
      { value: "5", label: "team size" },
    ],
    images: [
      "/projects/roady/cover.png",
      "/projects/roady/gallery-1.png",
      "/projects/roady/gallery-2.png",
    ],
    liveUrl: "https://roadyy.vercel.app",
    sourceUrl: "https://github.com/SebastianAugust/roady",
  },
  {
    slug: "carikos",
    name: "CariKos",
    status: "In Dev",
    tagline: "Boarding house recommendations ranked by your own criteria",
    role: "Frontend (Next.js) and backend integration",
    context: "Group project (5 members) - Decision Support Systems course",
    period: "Oct 2026 — Present",
    problem:
      "Students looking for a boarding house (kos) in Jatinangor care about very different things: price, distance to campus, facilities, house rules. Listing sites only offer a fixed set of filters, so comparing dozens of options by what actually matters to each person is slow and manual.",
    whatIBuilt:
      "A website where each user sets a budget and occupant type, then picks their own criteria from a large catalog and orders them by priority. Boarding houses are ranked with SAW using weights derived from that order (rank-sum), with TOPSIS as a comparison method, instead of one fixed criteria set for everyone.",
    // REVIEW: inferred from the README (rank-sum weights, no imputation of missing data). Confirm this is the challenge you want to headline.
    hardProblem:
      "Letting users pick any combination of criteria breaks the usual DSS assumption of a fixed criteria set. Weights have to be recomputed from whatever the user picks, and many boarding houses have no data for some criteria. Instead of silently filling the gaps, houses missing data for a chosen criterion are left out of the ranking and the count is shown, so the result stays honest.",
    // REVIEW: guessed takeaway, rewrite in your own words.
    learned:
      "How decision-support methods like SAW and TOPSIS behave on real, incomplete data, and that a flexible UI only works when the scoring engine underneath is just as flexible.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "SAW", "TOPSIS"],
    // REVIEW: 22 = criteria with data available (42 in the catalog), 360 = rows in dataset_kos_v1.csv. Confirm before publishing.
    stats: [
      { value: "22", label: "selectable criteria" },
      { value: "360", label: "kos in dataset" },
      { value: "5", label: "team size" },
    ],
    images: [
      "/projects/carikos/cover.png",
      "/projects/carikos/gallery-1.png",
      "/projects/carikos/gallery-2.png",
    ],
    liveUrl: undefined, // not deployed yet
    sourceUrl: "https://github.com/SebastianAugust/deeses",
  },
  {
    slug: "orbit-ecommerce",
    name: "Orbit E-Commerce",
    status: "Demo",
    tagline: "Electronics e-commerce store",
    role: "Fullstack - frontend, backend, deployment",
    context: "Group project — Web Development course final",
    period: "Oct 2025 — Dec 2025",
    problem:
      "Needed a full online store flow for electronics (phones, laptops, tablets, smartwatches) with browsing, cart, and checkout.",
    whatIBuilt:
      "A fullstack store deployed live on Railway - product catalog, cart, checkout, promo/discount system, and search autocomplete.",
    // REVIEW: During Railway deployment, duplicate migration pairs from two dev phases caused stub-migration conflicts and foreign-key mismatches. I resolved it by treating the application code as the source of truth and cleaning up the migration history.
    hardProblem:
      "During Railway deployment, duplicate migration pairs from two dev phases caused stub-migration conflicts and foreign-key mismatches. I resolved it by treating the application code as the source of truth and cleaning up the migration history.",
    learned:
      "How to manage many interconnected features and state in a larger app, and how to debug real deployment issues like migration conflicts.",
    stack: ["Laravel", "Blade", "MySQL", "Railway"],
    stats: [
      { value: "Full", label: "shopping flow" },
      { value: "Promo", label: "system" },
      { value: "Railway", label: "deployed" },
    ],
    images: [
      "/projects/orbit-ecommerce/cover.png",
      "/projects/orbit-ecommerce/gallery-1.png",
      "/projects/orbit-ecommerce/gallery-2.png",
    ],
    liveUrl: undefined, // PLACEHOLDER — add Railway URL
    sourceUrl: undefined, // PLACEHOLDER — add GitHub repo
  },
];

/** Look up a single project by slug. */
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/**
 * The next project in the catalog (wraps around to the first), used for the
 * "Next: … →" link at the bottom of each detail page.
 */
export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
