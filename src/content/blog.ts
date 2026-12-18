export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: readonly string[] }
  | { type: "quote"; text: string };

export type BlogCategory =
  | "AI"
  | "Business Automation"
  | "Healthcare"
  | "Custom Software"
  | "Mobile"
  | "HR Tech";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  /** ISO date, YYYY-MM-DD */
  date: string;
  author: string;
  featured?: boolean;
  body: readonly BlogBlock[];
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "what-is-retrieval-augmented-generation",
    title: "What Is Retrieval-Augmented Generation (RAG)?",
    excerpt:
      "Large language models are powerful but they don't know your business. RAG fixes that by letting AI answer from your own documents, with sources.",
    category: "AI",
    date: "2026-12-07",
    author: "YAA Creations AI Team",
    featured: true,
    body: [
      {
        type: "p",
        text: "Generative AI tools can write, summarise and answer questions remarkably well. Ask one about your company's leave policy, your product catalogue or last quarter's service tickets, though, and it will either refuse or confidently make something up. The model simply was never trained on your private information.",
      },
      {
        type: "p",
        text: "Retrieval-Augmented Generation, usually shortened to RAG, is the most practical way to close that gap. Instead of retraining a model, RAG retrieves the most relevant pieces of your own content at the moment a question is asked and hands them to the model as context.",
      },
      { type: "h2", text: "How RAG works, step by step" },
      {
        type: "ul",
        items: [
          "Ingest: documents such as PDFs, policies, manuals, tickets and web pages are collected and split into small, meaningful chunks.",
          "Embed: each chunk is converted into a numerical vector that captures its meaning, and stored in a vector database.",
          "Retrieve: when a user asks a question, the question is embedded too, and the closest matching chunks are found in milliseconds.",
          "Generate: the model receives the question plus those chunks and writes an answer grounded in them, ideally citing which documents it used.",
        ],
      },
      { type: "h2", text: "Why businesses choose RAG over fine-tuning" },
      {
        type: "p",
        text: "Fine-tuning changes a model's behaviour, but it is slow and expensive to repeat every time your information changes. With RAG, updating knowledge is as simple as adding or replacing a document. It also lets you enforce access control, so a user only ever retrieves content they are allowed to see.",
      },
      {
        type: "quote",
        text: "RAG turns a general-purpose AI into a specialist that has read every document your company owns, and can show its working.",
      },
      { type: "h2", text: "Where RAG delivers value quickly" },
      {
        type: "ul",
        items: [
          "Internal knowledge assistants for HR, IT and operations policies.",
          "Customer support bots that answer from product manuals and past tickets.",
          "Clinical and compliance teams searching large volumes of guidelines.",
          "Sales teams pulling accurate answers from proposals and case studies.",
        ],
      },
      { type: "h2", text: "What to get right" },
      {
        type: "p",
        text: "The quality of a RAG system depends far more on the data pipeline than on the model. Clean source documents, sensible chunk sizes, good metadata and a way to measure answer accuracy matter more than chasing the newest model. Start with one well-defined knowledge domain, measure the results with real users, then expand.",
      },
      {
        type: "p",
        text: "At YAA Creations we design and build RAG solutions end to end, from data preparation and vector search to secure integration with your existing apps. If you have a library of documents your team searches every day, it is probably a great first candidate.",
      },
    ],
  },
  {
    slug: "choose-your-first-business-process-to-automate",
    title: "How to Choose Your First Business Process to Automate",
    excerpt:
      "Automation projects fail when they start in the wrong place. Here's a simple scoring method to pick a first process that pays back fast.",
    category: "Business Automation",
    date: "2026-12-07",
    author: "YAA Creations Delivery Team",
    body: [
      {
        type: "p",
        text: "Almost every business has dozens of processes that could be automated: invoice approvals, employee onboarding, purchase requests, customer follow-ups. The hard part isn't finding candidates, it's choosing the one that will build confidence and deliver a visible return within weeks.",
      },
      { type: "h2", text: "Look for these five signals" },
      {
        type: "ul",
        items: [
          "High volume: the task happens many times a day or week.",
          "Rule-based: decisions follow clear rules rather than judgement calls.",
          "Digital inputs: data already arrives by email, form, spreadsheet or system.",
          "Painful errors: mistakes are costly, embarrassing or slow to fix.",
          "Clear owner: one team owns the process and wants it improved.",
        ],
      },
      { type: "h2", text: "Score your candidates" },
      {
        type: "p",
        text: "List five to ten candidate processes and score each from 1 to 5 against the signals above. Add a sixth column for effort, judged by how many systems the process touches. Processes with the highest value score and the lowest effort score are your shortlist.",
      },
      {
        type: "quote",
        text: "The best first automation is rarely the biggest. It's the one people complain about every day and that touches only two or three systems.",
      },
      { type: "h2", text: "Common winners for a first project" },
      {
        type: "ul",
        items: [
          "Invoice capture and approval routing.",
          "Leave and attendance approvals.",
          "New employee onboarding checklists.",
          "Lead capture from website forms into a CRM.",
          "Daily or weekly management reports.",
        ],
      },
      { type: "h2", text: "Measure before you build" },
      {
        type: "p",
        text: "Before automating, record how long the process takes today, how many people touch it and how often errors occur. Those numbers become your baseline, and the before-and-after comparison is what earns support for the next automation project.",
      },
      {
        type: "p",
        text: "Our business process automation team helps you map, score and automate workflows, combining integrations, intelligent document processing and AI where it genuinely helps.",
      },
    ],
  },
  {
    slug: "how-custom-software-is-transforming-healthcare",
    title: "How Custom Software Is Transforming Healthcare",
    excerpt:
      "From AI-powered appointment scheduling to e-prescriptions and teleconsultation, purpose-built software is changing how clinics care for patients.",
    category: "Healthcare",
    date: "2025-01-15",
    author: "YAA Creations Healthcare Team",
    body: [
      {
        type: "p",
        text: "Clinics and hospitals run on information: appointments, histories, prescriptions, lab reports and billing. For years that information lived on paper registers and disconnected tools. Purpose-built software is changing that, giving doctors more time with patients and patients a far better experience.",
      },
      { type: "h2", text: "Where the biggest changes are happening" },
      {
        type: "ul",
        items: [
          "Smart scheduling: AI-assisted booking reduces no-shows and balances doctor workloads.",
          "Digital records: patient histories, allergies and reports available in seconds, from any device.",
          "E-prescriptions: legible, error-checked prescriptions that can be shared straight to a pharmacy.",
          "Teleconsultation: secure video and chat consultations for follow-ups and remote patients.",
          "Integrated pharmacy and billing: stock, invoices and payments in one place.",
        ],
      },
      { type: "h2", text: "Why off-the-shelf tools often fall short" },
      {
        type: "p",
        text: "Every specialty works differently. A dental clinic needs tooth-wise charts and X-ray history, while a multi-specialty hospital needs department routing and bed management. Generic tools force staff to work around the software. Custom or configurable platforms fit the clinical workflow instead.",
      },
      {
        type: "quote",
        text: "The goal of healthcare software isn't more screens. It's fewer clicks between a doctor and the information they need.",
      },
      { type: "h2", text: "What we've learned building DocMotez and Doc DentQ" },
      {
        type: "p",
        text: "Building our own clinical platform, DocMotez, and our dental practice app, Doc DentQ, taught us that adoption depends on speed and simplicity at the front desk. Features like WhatsApp sharing of prescriptions and reports, one-tap follow-up reminders and clear billing matter just as much as advanced AI.",
      },
      { type: "h2", text: "Security and privacy come first" },
      {
        type: "p",
        text: "Health data is among the most sensitive information there is. Role-based access, encryption in transit and at rest, audit trails and regular patching should be designed in from day one rather than added later.",
      },
      {
        type: "p",
        text: "If your clinic or hospital is still juggling registers and spreadsheets, a well-designed digital platform can pay for itself quickly in saved time, fewer errors and happier patients.",
      },
    ],
  },
  {
    slug: "custom-software-vs-off-the-shelf",
    title: "Custom Software vs Off-the-Shelf: How to Decide",
    excerpt:
      "Buy or build? A practical framework for deciding when a ready-made product is enough, and when custom software becomes a competitive advantage.",
    category: "Custom Software",
    date: "2026-11-20",
    author: "YAA Creations Consulting Team",
    body: [
      {
        type: "p",
        text: "It's one of the first questions every growing business faces: should we buy an existing software product or build something of our own? Both are valid answers. The right choice depends on how central the process is to your business and how unusual your way of working is.",
      },
      { type: "h2", text: "When off-the-shelf makes sense" },
      {
        type: "ul",
        items: [
          "The process is standard across industries, such as email, accounting or basic CRM.",
          "You need to be live in days, not months.",
          "Your team is happy to adapt to the tool's way of working.",
          "Licensing costs remain reasonable as you grow.",
        ],
      },
      { type: "h2", text: "When custom software wins" },
      {
        type: "ul",
        items: [
          "The process is how you differentiate from competitors.",
          "You're paying for several tools and stitching them together by hand.",
          "Per-user licence costs are climbing faster than your revenue.",
          "You need integrations, reports or rules the market simply doesn't offer.",
        ],
      },
      {
        type: "quote",
        text: "Buy software for the things that keep the lights on. Build software for the things that make you different.",
      },
      { type: "h2", text: "The hybrid approach" },
      {
        type: "p",
        text: "Many of our clients end up somewhere in between: they keep proven tools for accounting or email and build a custom layer that connects them, automates hand-offs and adds the workflows unique to their business. This often delivers most of the benefit at a fraction of the cost of replacing everything.",
      },
      { type: "h2", text: "Look at total cost, not just price" },
      {
        type: "p",
        text: "Compare five-year costs: licences, add-ons, integrations and the hidden cost of manual workarounds on one side, and build, hosting and maintenance on the other. Then weigh the value of owning your roadmap. That comparison usually makes the decision clear.",
      },
    ],
  },
  {
    slug: "native-vs-cross-platform-mobile-apps",
    title: "Native vs Cross-Platform: Choosing Your Mobile App Approach",
    excerpt:
      "Swift and Kotlin, or Flutter and React Native? We compare performance, cost, time to market and long-term maintenance.",
    category: "Mobile",
    date: "2026-10-28",
    author: "YAA Creations Mobile Team",
    body: [
      {
        type: "p",
        text: "Once you decide to build a mobile app, the next big decision is how. Native apps are built separately for iOS and Android. Cross-platform frameworks such as Flutter and React Native let one codebase run on both. Each approach has clear strengths.",
      },
      { type: "h2", text: "Cross-platform: one codebase, two stores" },
      {
        type: "ul",
        items: [
          "Faster time to market, because features are built once.",
          "Lower development and maintenance cost.",
          "Consistent design and behaviour across iOS and Android.",
          "Excellent performance for most business, booking and e-commerce apps.",
        ],
      },
      { type: "h2", text: "Native: maximum control" },
      {
        type: "ul",
        items: [
          "Best performance for graphics-heavy or real-time apps.",
          "Immediate access to the newest platform features.",
          "Deep integration with device hardware such as sensors and Bluetooth.",
          "Platform-perfect look and feel.",
        ],
      },
      {
        type: "quote",
        text: "For most businesses, cross-platform is the right default. Choose native when the app's core value depends on the device itself.",
      },
      { type: "h2", text: "Our recommendation" },
      {
        type: "p",
        text: "We build most client apps, including booking platforms like TurfyLock, with cross-platform frameworks, because they balance speed, cost and quality well. When an app needs heavy camera processing, complex animations or specialised hardware, we recommend native modules or a fully native build.",
      },
      {
        type: "p",
        text: "Whatever the approach, invest early in good UX, offline behaviour, analytics and automated testing. Those decisions affect user ratings far more than the framework does.",
      },
    ],
  },
  {
    slug: "face-liveness-attendance-hrms",
    title: "Why Face Liveness Attendance Is Replacing Punch Machines",
    excerpt:
      "Shared fingerprint scanners are slow, unhygienic and easy to cheat. Here's how face liveness detection in a modern HRMS makes attendance accurate.",
    category: "HR Tech",
    date: "2026-09-15",
    author: "Yaa Connect Product Team",
    body: [
      {
        type: "p",
        text: "For decades, attendance meant a punch card or a fingerprint scanner at the office door. Today's workforce is spread across sites, field locations and homes, and those systems struggle to keep up. Face recognition with liveness detection, built into a mobile HRMS app, is fast becoming the new standard.",
      },
      { type: "h2", text: "What is liveness detection?" },
      {
        type: "p",
        text: "Face recognition alone checks whether a face matches an employee. Liveness detection checks that the face is real and present, not a printed photo, a screen or a video. Together they stop buddy punching while keeping check-in to a couple of seconds.",
      },
      { type: "h2", text: "The benefits for HR and employees" },
      {
        type: "ul",
        items: [
          "No shared hardware to buy, maintain or queue at.",
          "Contactless and hygienic check-in from any smartphone.",
          "Geo-fencing confirms employees are at the right site.",
          "Attendance flows straight into leave, shift and payroll calculations.",
          "Real-time dashboards for managers across every location.",
        ],
      },
      {
        type: "quote",
        text: "When attendance is accurate and automatic, payroll stops being a monthly fire drill.",
      },
      { type: "h2", text: "Privacy by design" },
      {
        type: "p",
        text: "Biometric data must be handled with care. Employees should give clear consent, face data should be encrypted and stored securely, and access should be limited to the attendance purpose. Transparent policies build trust and adoption.",
      },
      { type: "h2", text: "How Yaa Connect approaches it" },
      {
        type: "p",
        text: "Our HRMS, Yaa Connect, combines face liveness attendance, GPS geo-fencing, leave and shift management and automated payroll with digital payslips in a single platform, so HR teams spend less time reconciling data and more time on people.",
      },
    ],
  },
];

export const BLOG_CATEGORIES: readonly BlogCategory[] = [
  "AI",
  "Business Automation",
  "Healthcare",
  "Custom Software",
  "Mobile",
  "HR Tech",
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Deterministic date formatting (identical on server and client). */
export function formatPostDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

export function readingMinutes(post: BlogPost): number {
  const words = post.body
    .map((block) => (block.type === "ul" ? block.items.join(" ") : block.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function slugifyHeading(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/** Newest first. */
export function getSortedPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const others = getSortedPosts().filter((p) => p.slug !== post.slug);
  const sameCategory = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category);
  return [...sameCategory, ...rest].slice(0, count);
}
