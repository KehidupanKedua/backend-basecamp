export interface GlossaryTerm {
  term: string;
  def: string;
}

export interface GlossaryGroup {
  title: string;
  /** Matches a level slug for accent color, or "general". */
  accent: string;
  terms: GlossaryTerm[];
}

/** A plain-English dictionary of every term taught in the course. */
export const glossary: GlossaryGroup[] = [
  {
    title: "Foundations",
    accent: "indigo",
    terms: [
      { term: "Frontend", def: "The part of an app that runs in the user's browser — the HTML, CSS, and JavaScript that draw what you see and respond to clicks." },
      { term: "Backend", def: "The part of an app that runs on a server, out of sight — it stores data, enforces rules, and does the heavy work the frontend can't." },
      { term: "Client", def: "Whoever is asking — usually a browser or app on the user's device. It sends requests and displays what comes back." },
      { term: "Server", def: "An always-on computer that waits for requests and sends back responses. 'Server' can mean the machine or the program running on it." },
      { term: "Request", def: "A message from a client to a server asking for data or an action." },
      { term: "Response", def: "A server's reply to a request — the data, page, or confirmation the client asked for (or an error)." },
      { term: "IP address", def: "A unique numeric address for a device on the internet, like 203.0.113.42. It tells data where to go." },
      { term: "Domain name", def: "The human-friendly name of a website, like google.com, that stands in for a numeric IP address." },
      { term: "DNS", def: "Domain Name System — the internet's directory that translates domain names into IP addresses." },
      { term: "The stack", def: "The full set of technologies an app is built from, across all its layers — frontend, backend, and database." },
      { term: "Full-stack", def: "Able to work across all layers of an app — frontend, backend, and database." },
    ],
  },
  {
    title: "The Language of the Web",
    accent: "teal",
    terms: [
      { term: "HTTP", def: "HyperText Transfer Protocol — the standard format for requests and responses on the web." },
      { term: "HTTP method", def: "The verb of a request: GET (read), POST (create), PUT (update), DELETE (remove)." },
      { term: "Status code", def: "A 3-digit number summarising how a request went: 2xx success, 3xx redirect, 4xx client error, 5xx server error." },
      { term: "CRUD", def: "Create, Read, Update, Delete — the four basic operations on data." },
      { term: "Header", def: "Metadata attached to a request or response — the info 'on the envelope'." },
      { term: "Body", def: "The main content of a request or response — the data itself." },
      { term: "API", def: "Application Programming Interface — a defined menu of requests one program offers so others can use its data or features." },
      { term: "Endpoint", def: "A single URL in an API you can send a request to, representing one resource or action." },
      { term: "JSON", def: "JavaScript Object Notation — a lightweight text format for structured data, built from key/value pairs." },
      { term: "Object (JSON)", def: "A single record wrapped in { }, with labelled fields." },
      { term: "Array (JSON)", def: "A list of items wrapped in [ ]." },
      { term: "REST", def: "A popular style for designing APIs around resources (nouns) acted on by HTTP methods (verbs)." },
      { term: "Resource", def: "A type of thing an API exposes, named by a noun, like coaches or bookings." },
    ],
  },
  {
    title: "Databases",
    accent: "amber",
    terms: [
      { term: "Database", def: "An organised, persistent store of data that many users can read and write safely and quickly." },
      { term: "Persistence", def: "Saving data to disk so it survives restarts and outlives the current moment." },
      { term: "SQL database", def: "A database that stores data in tables with a fixed structure and lets you link tables together. Also called 'relational'." },
      { term: "NoSQL database", def: "A family of databases that don't require a fixed structure — records can vary in shape. Often stores flexible 'documents'." },
      { term: "Schema", def: "The agreed structure of a database — which tables exist and what columns each has." },
      { term: "Table", def: "A collection of records of the same type, like a spreadsheet — e.g. all coaches." },
      { term: "Row", def: "A single record in a table — one row of the spreadsheet." },
      { term: "Column", def: "A single field that every record has — one column of the spreadsheet." },
      { term: "Primary key", def: "A unique identifier for each row in a table, so it can be referenced without ambiguity." },
      { term: "Foreign key", def: "A field in one table that stores the primary key of a row in another table, creating a link between them." },
      { term: "Query", def: "A precise request to a database for data or a change." },
      { term: "Index", def: "A helper structure that lets the database find matching rows quickly, without scanning every row." },
    ],
  },
  {
    title: "Server Logic",
    accent: "violet",
    terms: [
      { term: "Business logic", def: "The rules and decisions specific to an app — what's allowed, what happens when, and in what order." },
      { term: "Validation", def: "Checking that incoming data is present, well-formed, and allowed before acting on it." },
      { term: "Variable", def: "A named container that holds a value, like slotsLeft = 3." },
      { term: "Function", def: "A reusable block of logic that takes inputs, does something, and returns an output." },
      { term: "Conditional", def: "An if/else decision — the code takes one path or another depending on whether something is true." },
      { term: "Loop", def: "Repeating the same steps for each item in a list." },
      { term: "Environment", def: "A separate place an app runs — like development (your machine) or production (live for real users)." },
      { term: "Environment variable", def: "A setting kept outside the code, so the same code runs differently per environment and secrets stay out of the codebase." },
      { term: "API key", def: "A secret token that identifies and authorises your app when it calls another service." },
      { term: "Third-party service", def: "An outside company's service your app uses via its API — like payments, email, or SMS." },
      { term: "Webhook", def: "A URL another service calls automatically when an event happens, so your app is notified instead of having to keep asking." },
    ],
  },
  {
    title: "Trust & Safety",
    accent: "rose",
    terms: [
      { term: "Authentication", def: "Verifying who a user is — proving identity, usually by logging in." },
      { term: "Authorization", def: "Deciding what an authenticated user is allowed to access or do — their permissions." },
      { term: "Hashing", def: "Turning a password into an irreversible scrambled value. The stored hash can't be turned back into the password." },
      { term: "Session", def: "A record that you're logged in, kept by the server; the browser holds a matching id in a cookie." },
      { term: "Cookie", def: "A small piece of data the browser stores and sends back to the server with each request." },
      { term: "Token", def: "A signed piece of data the client carries that proves who they are, sent with each request. JWT is a common format." },
      { term: "HTTPS", def: "Encrypted HTTP. Data is scrambled in transit so only the sender and receiver can read it — the 'S' in https://." },
      { term: "SQL injection", def: "An attack where a malicious user sneaks database commands into a form field, tricking the server into running them." },
      { term: "Rate limiting", def: "Capping how many requests a user or client can make in a period of time, to prevent abuse and overload." },
    ],
  },
  {
    title: "Infrastructure",
    accent: "sky",
    terms: [
      { term: "Cloud", def: "Renting computing power and storage from a provider's data centres instead of owning the hardware." },
      { term: "Virtual machine (VM)", def: "A software-simulated computer that shares one physical machine with others." },
      { term: "Container", def: "A lightweight, standardised package holding an app and everything it needs, so it behaves the same anywhere." },
      { term: "Serverless", def: "A model where your code runs on demand per request and you don't manage any always-on server." },
      { term: "Deploy", def: "Releasing a new version of your code so it runs live for real users." },
      { term: "CI/CD", def: "Continuous Integration / Continuous Delivery — an automated pipeline that builds, tests, and ships code changes." },
      { term: "Scaling", def: "Making an app handle more load — with a more powerful machine (up) or more machines (out)." },
      { term: "Load balancer", def: "A component that spreads incoming requests across several servers so no single one is overwhelmed." },
      { term: "Caching", def: "Temporarily storing the result of expensive work so it can be reused instantly instead of recomputed." },
      { term: "CDN", def: "A Content Delivery Network — servers spread worldwide that serve content from a location near each user." },
      { term: "Logs", def: "A timestamped record of events an app writes as it runs, used to understand what happened when something breaks." },
      { term: "Monitoring", def: "Automatically watching an app's health and alerting the team when something goes wrong." },
      { term: "Uptime", def: "The percentage of time a service is up and working, e.g. 99.9%." },
    ],
  },
];

export const glossaryCount = glossary.reduce((n, g) => n + g.terms.length, 0);
