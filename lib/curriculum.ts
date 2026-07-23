/**
 * The single source of truth for the whole course.
 *
 * Structure: Course -> Levels -> Lessons.
 * A "lesson" is one page. Most lessons are teaching pages; the last lesson of
 * every level is a hands-on `practice` challenge. Content lives in MDX at
 * `content/<levelSlug>/<lessonSlug>.mdx`; this manifest holds all the metadata
 * (titles, order, analogy hooks) that powers nav, the curriculum map, progress
 * tracking, and static route generation.
 *
 * `draft: true` marks a lesson whose MDX isn't written yet — it shows as
 * "Coming soon" in the map and is not routable (excluded from static params).
 */

export type LessonKind = "lesson" | "practice";

/** Tailwind default-palette color name used to tint a level's UI. */
export type Accent =
  | "indigo"
  | "teal"
  | "amber"
  | "violet"
  | "rose"
  | "sky"
  | "emerald";

export interface Lesson {
  slug: string;
  title: string;
  summary: string;
  /** The real-world analogy hook, shown on cards. */
  analogy: string;
  minutes: number;
  kind: LessonKind;
  /** True while the lesson content is not yet authored. */
  draft?: boolean;
}

export interface Level {
  slug: string;
  order: number;
  title: string;
  /** Short punchy subtitle, e.g. "What even is a backend?". */
  tagline: string;
  description: string;
  /** lucide-react icon name. */
  icon: string;
  accent: Accent;
  lessons: Lesson[];
}

export const curriculum: Level[] = [
  {
    slug: "foundations",
    order: 1,
    title: "Foundations",
    tagline: "What even is a backend?",
    description:
      "Build the mental model. Where does data live, who does the work, and what actually happens between clicking a link and seeing a page.",
    icon: "Compass",
    accent: "indigo",
    lessons: [
      {
        slug: "frontend-vs-backend",
        title: "Frontend vs Backend",
        summary:
          "The two halves of every app, and why you only ever see one of them.",
        analogy: "A restaurant: dining room vs kitchen",
        minutes: 7,
        kind: "lesson",
      },
      {
        slug: "client-server",
        title: "The Client–Server Model",
        summary:
          "Who asks, who answers, and what a 'server' really is underneath the buzzword.",
        analogy: "You order; the kitchen cooks and the waiter replies",
        minutes: 8,
        kind: "lesson",
      },
      {
        slug: "how-the-web-works",
        title: "How a Click Becomes a Webpage",
        summary:
          "Domains, DNS, and IP addresses — the plumbing that connects your browser to a server.",
        analogy: "DNS = the web's contacts app; IP = a street address",
        minutes: 9,
        kind: "lesson",
      },
      {
        slug: "the-stack",
        title: "The Stack & Who Does What",
        summary:
          "Frontend, backend, full-stack, and where no-code tools like Webflow fit in.",
        analogy: "Layers of a cake",
        minutes: 7,
        kind: "lesson",
      },
      {
        slug: "practice-trace-a-request",
        title: "Practice: Trace a Request",
        summary:
          "Put the steps of a page load in the right order, from click to pixels.",
        analogy: "Follow the order ticket end to end",
        minutes: 10,
        kind: "practice",
      },
    ],
  },
  {
    slug: "web-language",
    order: 2,
    title: "The Language of the Web",
    tagline: "How computers talk",
    description:
      "The vocabulary every app speaks: HTTP requests and responses, APIs, status codes, and the JSON that carries data between them.",
    icon: "ArrowRightLeft",
    accent: "teal",
    lessons: [
      {
        slug: "http-basics",
        title: "HTTP: The Web's Postal System",
        summary: "Requests, responses, and the envelopes they travel in.",
        analogy: "Sending letters back and forth",
        minutes: 8,
        kind: "lesson",
      },
      {
        slug: "methods-and-status",
        title: "Methods & Status Codes",
        summary:
          "GET, POST, PUT, DELETE and what 200, 404, and 500 are trying to tell you.",
        analogy: "Verbs for actions; traffic lights for outcomes",
        minutes: 8,
        kind: "lesson",
      },
      {
        slug: "apis",
        title: "APIs: Menus Between Apps",
        summary: "How one app asks another for data or actions — on contract.",
        analogy: "A restaurant menu and a waiter who takes the order",
        minutes: 9,
        kind: "lesson",
      },
      {
        slug: "json",
        title: "JSON: The Universal Data Format",
        summary: "Keys, values, objects, and arrays — how apps package data.",
        analogy: "A labelled form filled out in a standard way",
        minutes: 7,
        kind: "lesson",
      },
      {
        slug: "rest",
        title: "REST & Friends",
        summary:
          "The most common style for designing APIs — plus a nod to GraphQL.",
        analogy: "Table manners: a shared style, not a hard law",
        minutes: 7,
        kind: "lesson",
      },
      {
        slug: "practice-read-the-response",
        title: "Practice: Read the Response",
        summary:
          "Match user stories to the right method and status code, then read a real JSON payload.",
        analogy: "Decode the reply the server sent back",
        minutes: 12,
        kind: "practice",
      },
    ],
  },
  {
    slug: "databases",
    order: 3,
    title: "Where Data Lives",
    tagline: "Databases",
    description:
      "The long-term memory of an app. How data is stored, organized, related, and retrieved — and why the shape you choose matters.",
    icon: "Database",
    accent: "amber",
    lessons: [
      {
        slug: "what-is-a-database",
        title: "What Is a Database?",
        summary:
          "Why not just a spreadsheet? Persistence, and the idea of long-term memory.",
        analogy: "A warehouse vs a note scribbled on a whiteboard",
        minutes: 7,
        kind: "lesson",
      },
      {
        slug: "sql-vs-nosql",
        title: "SQL vs NoSQL",
        summary: "Two ways to organize data, and when you'd reach for each.",
        analogy: "A strict spreadsheet vs a flexible drawer of folders",
        minutes: 9,
        kind: "lesson",
      },
      {
        slug: "tables-and-relationships",
        title: "Tables, Rows & Relationships",
        summary:
          "Records, fields, primary keys, and how data points link together.",
        analogy: "Linking a customer to all of their orders",
        minutes: 9,
        kind: "lesson",
      },
      {
        slug: "queries-and-crud",
        title: "Queries, CRUD & Indexes",
        summary:
          "Asking the database questions — and why some questions are fast.",
        analogy: "Asking a librarian; the index at the back of a book",
        minutes: 8,
        kind: "lesson",
      },
      {
        slug: "practice-design-tables",
        title: "Practice: Design the Tables",
        summary: "Sort fields into the right tables for a simple booking app.",
        analogy: "Draw the blueprint for the app's memory",
        minutes: 12,
        kind: "practice",
      },
    ],
  },
  {
    slug: "server-logic",
    order: 4,
    title: "The Brains",
    tagline: "Server logic & the app layer",
    description:
      "Where decisions get made. Business rules, validation, functions, environments, secrets, and calling other services.",
    icon: "Cpu",
    accent: "violet",
    lessons: [
      {
        slug: "what-the-server-does",
        title: "What the Server Actually Does",
        summary:
          "Business logic and validation: the rules that turn a request into a result.",
        analogy: "The recipe and the bouncer checking IDs",
        minutes: 8,
        kind: "lesson",
      },
      {
        slug: "variables-functions-logic",
        title: "Variables, Functions & Logic",
        summary:
          "The building blocks of any program, explained without the jargon.",
        analogy: "Labelled boxes and a coffee machine: input in, output out",
        minutes: 9,
        kind: "lesson",
      },
      {
        slug: "environments-and-secrets",
        title: "Environments & Secrets",
        summary:
          "Dev vs production, environment variables, and keeping API keys safe.",
        analogy: "Rehearsal vs opening night; house keys you don't hand out",
        minutes: 7,
        kind: "lesson",
      },
      {
        slug: "talking-to-services",
        title: "Talking to Other Services",
        summary:
          "When your backend becomes a customer of other APIs — and webhooks.",
        analogy: "Hiring specialists; a doorbell that says 'something happened'",
        minutes: 8,
        kind: "lesson",
      },
      {
        slug: "practice-order-flow",
        title: "Practice: Walk the Order Through",
        summary:
          "Step an order through the server and spot the missing validation.",
        analogy: "Trace the recipe and find the skipped step",
        minutes: 12,
        kind: "practice",
      },
    ],
  },
  {
    slug: "security",
    order: 5,
    title: "Trust & Safety",
    tagline: "Auth & security essentials",
    description:
      "Who gets in, what they're allowed to do, and how apps keep data safe. The literacy you need to ask the right questions.",
    icon: "ShieldCheck",
    accent: "rose",
    lessons: [
      {
        slug: "authn-vs-authz",
        title: "Authentication vs Authorization",
        summary: "'Who are you?' versus 'what are you allowed to do?'",
        analogy: "Showing ID at the door vs a VIP wristband",
        minutes: 7,
        kind: "lesson",
      },
      {
        slug: "how-login-works",
        title: "How Login Really Works",
        summary:
          "Password hashing, sessions, cookies, and tokens — demystified.",
        analogy: "A one-way blender; a coat-check ticket; a festival wristband",
        minutes: 9,
        kind: "lesson",
      },
      {
        slug: "keeping-things-safe",
        title: "Keeping Things Safe",
        summary:
          "HTTPS, encryption, never trusting user input, and why passwords are never stored plainly.",
        analogy: "A sealed, locked envelope",
        minutes: 8,
        kind: "lesson",
      },
      {
        slug: "rate-limiting",
        title: "Rate Limits & Abuse",
        summary: "Why APIs have keys and quotas, and how apps resist abuse.",
        analogy: "A bouncer limiting how fast you can re-enter",
        minutes: 6,
        kind: "lesson",
      },
      {
        slug: "practice-spot-the-risk",
        title: "Practice: Spot the Security Risk",
        summary: "Review short scenarios and flag the risky one — and why.",
        analogy: "Play the security reviewer",
        minutes: 12,
        kind: "practice",
      },
    ],
  },
  {
    slug: "infrastructure",
    order: 6,
    title: "Into the World",
    tagline: "Infrastructure & deployment",
    description:
      "How code gets from your laptop to millions of users: hosting, deployment pipelines, scaling, caching, and what to do when it breaks.",
    icon: "Cloud",
    accent: "sky",
    lessons: [
      {
        slug: "where-code-runs",
        title: "Where Code Runs",
        summary:
          "Your computer vs the cloud; servers, VMs, containers, and serverless.",
        analogy: "A house, an apartment, a shipping box, a rented food truck",
        minutes: 9,
        kind: "lesson",
      },
      {
        slug: "deployment-and-pipelines",
        title: "Deployment & Pipelines",
        summary: "What 'deploy' means, and how CI/CD ships changes safely.",
        analogy: "Moving from your kitchen to the restaurant; an assembly line",
        minutes: 8,
        kind: "lesson",
      },
      {
        slug: "scaling-and-performance",
        title: "Scaling & Performance",
        summary: "Handling more users: scaling, load balancers, caching, CDNs.",
        analogy: "A bigger oven vs more ovens; popular items on the counter",
        minutes: 9,
        kind: "lesson",
      },
      {
        slug: "when-things-break",
        title: "When Things Break",
        summary: "Logs, monitoring, alerts, and the dreaded 500 error.",
        analogy: "A flight recorder and smoke detectors",
        minutes: 7,
        kind: "lesson",
      },
      {
        slug: "practice-diagnose",
        title: "Practice: Diagnose the Layer",
        summary:
          "The app is slow or down — decide which layer you'd investigate first.",
        analogy: "Play the on-call engineer",
        minutes: 12,
        kind: "practice",
      },
    ],
  },
  {
    slug: "blueprint",
    order: 7,
    title: "Read the Blueprint",
    tagline: "Putting it all together",
    description:
      "The synthesis. Trace a real feature through every layer, sketch an architecture, and learn to talk shop with backend engineers.",
    icon: "PencilRuler",
    accent: "emerald",
    lessons: [
      {
        slug: "anatomy-of-a-request",
        title: "Anatomy of a Real Request",
        summary:
          "Follow 'a user signs up and books a call' through every layer you've learned.",
        analogy: "One order, traced across the whole restaurant",
        minutes: 10,
        kind: "lesson",
      },
      {
        slug: "system-design",
        title: "System Design, Gently",
        summary:
          "Reading and sketching architecture diagrams; monolith vs microservices.",
        analogy: "One big kitchen vs many specialized food stalls",
        minutes: 9,
        kind: "lesson",
      },
      {
        slug: "talking-the-talk",
        title: "Talking the Talk",
        summary:
          "A vocabulary recap, how to scope a feature, and questions to ask devs.",
        analogy: "Speak the language, spot the red flags",
        minutes: 8,
        kind: "lesson",
      },
      {
        slug: "where-to-go-next",
        title: "Where to Go Next",
        summary:
          "A map of the ecosystem — and how this very app is (barely) built.",
        analogy: "Your trail map for the climb ahead",
        minutes: 6,
        kind: "lesson",
      },
      {
        slug: "practice-build-the-blueprint",
        title: "Capstone: Build the Blueprint",
        summary:
          "Assemble an app's architecture by placing each component where it belongs.",
        analogy: "Draw the whole system from memory",
        minutes: 15,
        kind: "practice",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Derived helpers                                                     */
/* ------------------------------------------------------------------ */

export interface FlatLesson {
  level: Level;
  lesson: Lesson;
  /** Stable id: "<levelSlug>/<lessonSlug>". Used for progress + MDX path. */
  id: string;
  /** Route href. */
  href: string;
}

export function lessonId(levelSlug: string, lessonSlug: string): string {
  return `${levelSlug}/${lessonSlug}`;
}

export function lessonHref(levelSlug: string, lessonSlug: string): string {
  return `/learn/${levelSlug}/${lessonSlug}`;
}

/** Every lesson across every level, in course order. */
export const flatLessons: FlatLesson[] = curriculum.flatMap((level) =>
  level.lessons.map((lesson) => ({
    level,
    lesson,
    id: lessonId(level.slug, lesson.slug),
    href: lessonHref(level.slug, lesson.slug),
  }))
);

/** Only lessons whose content is authored (routable / countable). */
export const readyLessons: FlatLesson[] = flatLessons.filter(
  (f) => !f.lesson.draft
);

export const totalLessons = flatLessons.length;

export function getLevel(slug: string): Level | undefined {
  return curriculum.find((l) => l.slug === slug);
}

export function getLesson(
  levelSlug: string,
  lessonSlug: string
): FlatLesson | undefined {
  return flatLessons.find(
    (f) => f.level.slug === levelSlug && f.lesson.slug === lessonSlug
  );
}

/** Previous / next across the whole course, skipping drafts. */
export function getAdjacent(levelSlug: string, lessonSlug: string) {
  const routable = readyLessons;
  const idx = routable.findIndex(
    (f) => f.level.slug === levelSlug && f.lesson.slug === lessonSlug
  );
  return {
    prev: idx > 0 ? routable[idx - 1] : undefined,
    next:
      idx >= 0 && idx < routable.length - 1 ? routable[idx + 1] : undefined,
  };
}

export function levelLessonCount(level: Level) {
  return {
    total: level.lessons.length,
    ready: level.lessons.filter((l) => !l.draft).length,
  };
}

/** Params for generateStaticParams — authored lessons only. */
export function allLessonParams(): { level: string; lesson: string }[] {
  return readyLessons.map((f) => ({
    level: f.level.slug,
    lesson: f.lesson.slug,
  }));
}
