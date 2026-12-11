export const profile = {
  name: "Jesnar T. Tindogan",
  initials: "JTT",
  role: "Full-Stack Engineer · AI Integration · Project Lead",
  location: "Cebu City, PH",
  email: "tindoganjesnar@gmail.com",
  github: "https://github.com/jsnaur",
  linkedin: "https://www.linkedin.com/in/jesnartindogan",
  instagram: "https://instagram.com/jnaur",
  instagramHandle: "jnaur",
  facebook: "https://www.facebook.com/jesnartindogan/",
  facebookHandle: "jesnartindogan",
  tiktok: "https://www.tiktok.com/@jesnarrr",
  tiktokHandle: "jesnarrr",
  resumeHref: "/Tindogan_Resume.pdf",
  status: "Open to partnerships, SWE and AI engineering roles, and other work that fits",
  building: ["TaraCSE"],
} as const;

/** Sidebar tabs. Each is its own route; Home previews the rest. */
export const pages = [
  { id: "home", num: "01", label: "Home", href: "/", summary: "" },
  { id: "about", num: "02", label: "About", href: "/about", summary: "Engineer today, law school tomorrow, and how I work." },
  { id: "projects", num: "03", label: "Projects", href: "/projects", summary: "Products I built, co-founded, or led." },
  { id: "awards", num: "04", label: "Awards", href: "/awards", summary: "Hackathon and internship recognition." },
  { id: "leadership", num: "05", label: "Leadership", href: "/leadership", summary: "Teams I managed and the projects I ran." },
  { id: "events", num: "06", label: "Events", href: "/events", summary: "Where I show up, and what I run." },
  { id: "contact", num: "07", label: "Contact", href: "/contact", summary: "Email, LinkedIn, and where I post the build." },
] as const;

export type PageId = (typeof pages)[number]["id"];

/* TaraCSE — flagship */
export const taracse = {
  name: "TaraCSE",
  caseNo: "2026-0001",
  tagline: "AI-integrated Civil Service Exam preparation platform.",
  stack: ["Next.js", "TypeScript", "Supabase", "Gemini", "pgvector", "Tailwind"],
  role: "Personal project, solo build",
  period: "April 2026 to Present",
  github: "https://github.com/jsnaur/taracse",
  deployed: "https://taracse.tech/",
  domain: "taracse.tech",
  facebook: "https://www.facebook.com/taracseofficial/",
  facebookHandle: "taracseofficial",
  highlights: [
    "Architected a Next.js and Supabase platform alone, in TypeScript end to end.",
    "Built a custom RAG pipeline on Gemini embeddings and pgvector similarity search.",
    "Self-managed scope, roadmap, and shipping cadence. Every commit is mine.",
    "Hardened AI endpoints with in-memory rate limiting (10 req/min/user) for stability.",
  ],
  desktop: {
    // Web view intentionally features the landing page only.
    landing: "/projects/taracse/DesktopWeb/TaraCSE_LandingPageWeb.png",
  },
  mobile: {
    landing: "/projects/taracse/MobileWeb/TaraCSE_LandPageMobile.png",
    dashboard: "/projects/taracse/MobileWeb/TaraCSE_DashboardMobile.png",
    practice: "/projects/taracse/MobileWeb/TaraCSE_PracticeMobile.png",
    mock: "/projects/taracse/MobileWeb/TaraCSE_MockMobile.png",
    analytics: "/projects/taracse/MobileWeb/TaraCSE_AnalyticsMobile.png",
  },
} as const;

/* GesturiX */
export const gesturix = {
  name: "GesturiX",
  caseNo: "2025-0002",
  tagline: "Mobile app that recognizes ASL gestures and digits in real time.",
  stack: ["React Native", "Expo", "Python", "PyTorch"],
  role: "Project Manager & Full-Stack Developer",
  period: "Sept 2025 to Dec 2025",
  github: "https://github.com/jsnaur/GesturiX",
  highlights: [
    "Integrated a trained PyTorch ASL model for on-device, real-time gesture validation.",
    "Designed an interactive Quiz feature delivering immediate, accurate feedback.",
    "Led 4–6 cross-functional developers from ideation to production.",
  ],
  screens: [
    "/projects/gesturix/WelcomeScreen.png",
    "/projects/gesturix/TranslateScreen.png",
    "/projects/gesturix/LearnScreen.png",
    "/projects/gesturix/Pre-QuizScreen.png",
    "/projects/gesturix/MainQuizScreen.png",
  ],
} as const;

/* LYNK */
export const lynk = {
  name: "LYNK",
  caseNo: "2026-0003",
  tagline: "Campus questing and social app with AI content moderation.",
  stack: ["React Native", "Expo", "TypeScript", "Tailwind", "Supabase"],
  role: "Project Manager & Full-Stack Developer",
  period: "February 2026 to May 2026",
  github: "https://github.com/jsnaur/lynk",
  highlights: [
    "Engineered backend webhooks powering real-time AI content moderation.",
    "Built the social feed ranking on Supabase and Edge Functions.",
    "Shipped a multi-role product (player, moderator) with a unified design system.",
  ],
  screens: [
    "/projects/lynk/SplashScreen.png",
    "/projects/lynk/AuthScreen.png",
    "/projects/lynk/HomeFeedScreen.png",
    "/projects/lynk/LeaderBoardScreen.png",
    "/projects/lynk/ModeratorScreen.png",
    "/projects/lynk/ShopScreen.png",
  ],
} as const;

/* CampuSee — archive */
export const campusee = {
  name: "CampuSee",
  caseNo: "2025-0004",
  tagline: "Campus social network with real-time messaging and feeds.",
  stack: ["React Native", "Supabase", "TypeScript"],
  role: "Project Manager & Full-Stack Developer",
  github: "https://github.com/jsnaur/CampuSee",
  screens: [
    "/projects/campusee/WelcomeScreen.png",
    "/projects/campusee/HomeFeedScreen.png",
    "/projects/campusee/MessageScreen.png",
    "/projects/campusee/ProfileScreen.png",
  ],
} as const;

/* Managed Teams — PM artifacts */
/** Teams I ran as project manager, newest first. Photos are team photos, not PM boards. */
export const managedTeams = [
  {
    id: "branch-0",
    name: "Branch 0",
    role: "Project Manager & Full-Stack Developer",
    period: "June 2026",
    context: "Alliance Software Summer Bridge internship",
    projectHref: "/awards#alliance-bridge-2026",
    linkLabel: "See the award",
    photos: [
      {
        src: "/projects/ManagedTeams/branch0-craveit.webp",
        alt: "Branch 0 and the Alliance team in front of a projected CraveIt landing page",
        caption: "Branch 0 with CraveIt on screen",
        objectPosition: "center",
      },
      {
        src: "/projects/ManagedTeams/branch0-certificates.webp",
        alt: "Four members of Branch 0 holding Alliance Certificates of Merit and Completion beside an Alliance banner",
        caption: "Certificates of Merit and Completion",
        objectPosition: "center",
      },
      {
        src: "/projects/ManagedTeams/branch0-team.webp",
        alt: "Four members of Branch 0 posing against a white wall, wearing intern lanyards",
        caption: "Branch 0",
        objectPosition: "50% 45%",
      },
    ],
  },
  {
    id: "hardwere",
    name: "HARDwe're",
    role: "Project Manager & Full-Stack Developer",
    period: "August 2026 to December 2026",
    context: "Built Tagumpai, Software Development 3, CIT-U",
    projectHref: "/projects#tagumpai",
    linkLabel: "See the project",
    photos: [
      {
        src: "/projects/tagumpai/team-2.webp",
        alt: "The Tagumpai team with their instructor in front of the Tagumpai title slide in a CIT-U classroom",
        caption: "The team after presenting Tagumpai in class",
        objectPosition: "center",
      },
    ],
  },
  {
    id: "lynk",
    name: "LYNK",
    role: "Project Manager & Full-Stack Developer",
    period: "February 2026 to May 2026",
    projectHref: "/projects#lynk",
    linkLabel: "See the project",
    photos: [
      {
        src: "/projects/ManagedTeams/LYNK-PM.jpg",
        alt: "The LYNK team standing in front of a screen showing the LYNK app",
        caption: "The LYNK team, with the app on screen",
        objectPosition: "50% 72%",
      },
    ],
  },
  {
    id: "medibridge",
    name: "MediBridge",
    role: "Project Manager & Full-Stack Developer",
    period: "June 2025 to July 2025",
    projectHref: null,
    linkLabel: null,
    photos: [
      {
        src: "/projects/ManagedTeams/MediBridge1-PM.jpeg",
        alt: "The MediBridge team standing in front of a screen showing the project",
        caption: "The MediBridge team, with the project on screen",
        objectPosition: "center",
      },
      {
        src: "/projects/ManagedTeams/MediBridge2-PM.jpg",
        alt: "The MediBridge team in front of the Cebu Institute of Technology University seal",
        caption: "The team at CIT-U",
        objectPosition: "50% 70%",
      },
    ],
  },
  {
    id: "campusee",
    name: "CampuSee",
    role: "Project Manager & Full-Stack Developer",
    period: "2024",
    projectHref: "/projects#campusee",
    linkLabel: "See the project",
    photos: [
      {
        src: "/projects/ManagedTeams/CampuSee-PM.jpg",
        alt: "The CampuSee team standing in front of a screen showing the CampuSee app",
        caption: "The CampuSee team, with the app on screen",
        objectPosition: "center",
      },
    ],
  },
] as const;

/** About page story, in the owner's own reasons. Edited for flow only, no added facts. */
export const about = {
  heading: "Engineer today. Lawyer someday.",
  paragraphs: [
    "Law school has been my dream since I was a kid. When it came time to choose a pre-law course, practicality won, and I took Computer Engineering instead of Political Science. The route changed. The destination did not.",
    "What draws me to law is simple: helping people who need justice, and making the unheard feel heard. When time allows, I will go back for it.",
    "Until then, I ship systems. Building software taught me that every system has bugs, and that someone has to own fixing them. One day I want to do that for the justice system: so that whoever needs justice gets it, and whoever needs to be held accountable is.",
  ],
} as const;

/** How I work. Each proof point comes from a project or award on this site. */
export const methodology = [
  {
    title: "Backend first",
    manifesto: "Systems should hold under load, fail loud, and recover quietly. Schema before syntax.",
    evidence: [
      "Postgres on Supabase with pgvector and Edge Functions (TaraCSE, LYNK)",
      "Webhook pipelines for real-time AI moderation (LYNK)",
      "Rate limiting on AI endpoints, 10 requests a minute per user (TaraCSE)",
    ],
  },
  {
    title: "AI, grounded",
    manifesto: "Models are tools, not magic. Ground them with retrieval and bound them with rules.",
    evidence: [
      "RAG on Gemini embeddings and pgvector search (TaraCSE)",
      "A trained PyTorch model for real-time ASL recognition (GesturiX)",
      "AI tutor walkthroughs for licensure exams (Tagumpai)",
    ],
  },
  {
    title: "Leading the build",
    manifesto: "I manage the project and write the code. Clear specs keep a team shipping.",
    evidence: [
      "Project manager and full-stack developer on six team projects",
      "Led 4 to 6 developers from idea to production (GesturiX)",
      "Outstanding Project Manager, Alliance Software Summer Bridge 2026",
    ],
  },
] as const;