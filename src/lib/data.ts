import type { TechKey } from "./icons";

export const profile = {
  name: "Opeyemi Ayeni",
  fullName: "Opeyemi David Ayeni",
  role: "Senior Full-Stack Developer",
  location: "Frisco, Texas",
  timezone: "America/Chicago",
  email: "opyemiayeni0615@gmail.com",
  github: "https://github.com/CloudOps101",
  linkedin: "https://www.linkedin.com/in/opeyemi-ayeni-11b390234/",
  resume: "/Opeyemi_Ayeni_Resume.pdf",
};

export const stats = [
  { value: 8, suffix: "+", label: "Years building for the web" },
  { value: 5.0, decimals: 1, label: "Average client rating" },
  { value: 100, suffix: "%", label: "On-time delivery" },
  { value: 7, label: "Professional certifications" },
];

export const roles = ["React & Next.js engineer", "SaaS product builder", "API & back-end developer", "E-commerce specialist", "Mobile app developer"];

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  year: string;
  role: string;
  accent: string;
  cover: string;
  gallery?: string[];
  tags: string[];
  live?: { label: string; href: string };
  meta: { label: string; value: string }[];
  intro: string;
  challenge: string;
  solution: string;
  features: { title: string; body: string }[];
  tech: { label: string; value: string }[];
  result: string;
};

export const projects: Project[] = [
  {
    slug: "limen-learning",
    title: "Limen Learning",
    kicker: "EdTech · Full-stack SaaS",
    summary:
      "An adaptive science platform for grades 6–8 with diagnostics, mastery tracking, teacher analytics and a content CMS.",
    year: "2026",
    role: "Solo full-stack developer",
    accent: "#5eead4",
    cover: "/work/limen.webp",
    gallery: ["/work/limen-2.webp", "/work/limen-3.webp"],
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    live: { label: "limen-learning.vercel.app", href: "https://limen-learning.vercel.app" },
    meta: [
      { label: "Industry", value: "EdTech / K-12" },
      { label: "Audience", value: "Grades 6–8 schools" },
      { label: "Stack", value: "Next.js · Supabase" },
      { label: "Completed", value: "August 2026" },
    ],
    intro:
      "A full-stack SaaS MVP that helps middle school students close science knowledge gaps through diagnostic assessments, mastery-based lessons and personalised recommendations, while giving teachers clear class analytics and administrators full content control.",
    challenge:
      "Many students reach eighth grade without mastering foundational science from earlier grades, so teachers lose valuable class time reteaching old content. The founder had a detailed product vision, requirements and UI concepts, and needed a developer to turn them into a secure, scalable, production-ready web platform.",
    solution:
      "I built the Limen MVP as a full-stack Next.js and TypeScript application on Supabase and PostgreSQL, deployed on Vercel. It delivers three role-based experiences (student, teacher and admin) covering diagnostics, lessons, assessments, mastery tracking, class analytics and content management.",
    features: [
      { title: "Landing & secure login", body: "Separate student, teacher and admin login with password reset and secure sessions." },
      { title: "Student dashboard", body: "Overall mastery, Continue Learning, assigned lessons, badges and a progress snapshot." },
      { title: "Science HQ", body: "Lesson library with grade selector, unit and lesson cards, vocabulary, embedded media and practice activities." },
      { title: "Discovery Scan", body: "A 20–25 question diagnostic with topic mastery breakdown, bar and radar charts and lesson recommendations." },
      { title: "Lesson assessments", body: "Assessment engine with automatic scoring, immediate feedback and saved results." },
      { title: "Mission Log", body: "Mastery graph, assessment history, lessons completed, time spent and an achievements timeline." },
      { title: "Mission Control", body: "Teacher dashboard: class overview, student analytics, assignment manager and CSV export." },
      { title: "Admin CMS", body: "Lesson builder, assessment builder, user and class management, image upload and reports." },
    ],
    tech: [
      { label: "Frontend", value: "Next.js · TypeScript · Tailwind CSS" },
      { label: "Backend & auth", value: "Supabase · role-based access control" },
      { label: "Database", value: "PostgreSQL relational schema" },
      { label: "Storage", value: "Supabase Storage" },
      { label: "Hosting & code", value: "Vercel · GitHub" },
    ],
    result:
      "A live, production-deployed MVP with a clean, scalable codebase, ready for classroom pilots and future phases such as an AI tutor and virtual labs. The client approved the MVP and extended the engagement.",
  },
  {
    slug: "resolve-field-collections",
    title: "Resolve Field Collections",
    kicker: "B2B · Next.js website",
    summary:
      "A Squarespace site rebuilt as a custom nine-page Next.js website with an AI chat assistant, service intake and technical SEO.",
    year: "2026",
    role: "Design & development",
    accent: "#e3b04b",
    cover: "/work/resolve.webp",
    tags: ["Next.js", "React", "AI chat", "SEO", "Cloudflare"],
    live: { label: "resolvefieldcollections.com", href: "https://www.resolvefieldcollections.com" },
    meta: [
      { label: "Industry", value: "B2B financial services" },
      { label: "Platform", value: "Squarespace → Next.js" },
      { label: "Scope", value: "9 pages · AI chat · forms" },
      { label: "Completed", value: "October 2026" },
    ],
    intro:
      "A fast, professional website for a commercial field collections firm, designed to turn business owners with past-due accounts into qualified service requests.",
    challenge:
      "The client had a Squarespace site with its core layout in place but needed a polished, on-brand website that explains a specialised B2B service clearly, works well on every device and makes it easy for businesses to request help with difficult commercial accounts.",
    solution:
      "The project started with refining the Squarespace site and grew into a full rebuild as a custom Next.js website. I designed a premium navy-and-gold brand system, wrote a structured nine-page site, and added a detailed service request form, an AI chat assistant and technical SEO.",
    features: [
      { title: "AI chat assistant", body: "“Resolve Assistant” answers questions about services, process, fees and coverage, with suggested quick questions." },
      { title: "Service request intake", body: "Detailed form for account details, location and approximate balance, with spam protection and a sensitive-data notice." },
      { title: "Nine-page structure", body: "Home, Services, How It Works, About, Contact, Recovery & Fees, Request Service, Privacy and Terms." },
      { title: "Conversion-focused design", body: "Clear calls to action on every page, plus a sticky “Request Service / Call Now” bar on phones." },
      { title: "Technical SEO", body: "Keyword-targeted titles and descriptions, ProfessionalService structured data and social share images." },
      { title: "Premium brand system", body: "Navy, gold and cream palette, serif headlines with gold italic accents, and consistent components." },
    ],
    tech: [
      { label: "Framework", value: "Next.js (React)" },
      { label: "Migration", value: "Squarespace → Next.js" },
      { label: "Features", value: "AI chat assistant · intake & contact forms" },
      { label: "SEO", value: "Meta tags · structured data · Open Graph" },
      { label: "Delivery", value: "Cloudflare · responsive on all devices" },
    ],
    result:
      "A credible, fast website that explains the firm’s No Recovery, No Fee model in plain language, answers questions instantly and guides business owners straight to a service request.",
  },
  {
    slug: "chargesini",
    title: "ChargeSini",
    kicker: "CleanTech · Mobile & web platform",
    summary:
      "EV charging apps for iOS and Android plus the operator platform behind a 1,300+ point charging network in Malaysia.",
    year: "2022",
    role: "Team project · Webby Group",
    accent: "#2dd4e0",
    cover: "/work/chargesini.webp",
    tags: ["iOS", "Android", "Web app", "OCPP", "Payments"],
    live: { label: "chargesini.com", href: "https://www.chargesini.com" },
    meta: [
      { label: "Industry", value: "EV · CleanTech" },
      { label: "Platforms", value: "iOS · Android · Web" },
      { label: "Engagement", value: "Team project" },
      { label: "Year", value: "2022" },
    ],
    intro:
      "An end-to-end EV charging solution for Malaysia: driver apps built around a simple Locate, Charge, Pay flow, plus a web application and backend platform that operate a growing public and private charging network.",
    challenge:
      "ChargeSini set out to build a secure, scalable EV charging network for public and private sites, but had no in-house software or hardware team. Drivers needed a simple way to find a free charger, hold the bay, charge and pay, while the operator needed tools to run, price and monitor every charger.",
    solution:
      "As part of the Webby Group development team, we delivered the driver mobile apps, the web application and an all-in-one backend for the charge point operator, integrated with OCPP-compliant chargers, smart parking locks, payments and the client’s business systems.",
    features: [
      { title: "Find nearby stations", body: "Map and list search with filters, showing venue, free bays, distance and opening hours." },
      { title: "Reserve & smart parking lock", body: "Hold a bay for 10, 20 or 30 minutes; a smart lock keeps the spot free until the driver arrives." },
      { title: "Real-time charging monitor", body: "Live session duration, energy delivered, cost and estimated range while the car charges." },
      { title: "Secure in-app payments", body: "Linked cards charged automatically at the end of each session, with a detailed receipt." },
      { title: "Operator backend", body: "All-in-one CPO platform to run chargers, sites, users, tariffs and sessions." },
      { title: "Dynamic load management", body: "Spreads available power across active chargers, with OCPP integration tuned alongside hardware." },
      { title: "ERP & CRM integrations", body: "API integrations with the client’s business systems and automatic fee calculation." },
      { title: "Light & dark UI", body: "Full screen set in both themes, including empty, error and permission states." },
    ],
    tech: [
      { label: "Client apps", value: "iOS and Android driver apps · web application" },
      { label: "Platform", value: "Charge point operator backend" },
      { label: "Hardware", value: "OCPP chargers · smart parking locks" },
      { label: "Integrations", value: "Payments · ERP · CRM" },
      { label: "Today", value: "Live on the App Store and Google Play" },
    ],
    result:
      "A production EV charging platform that drivers use daily across condos, malls, hotels and public sites, with simple booking, live charging data and seamless payment, backed by an operator platform built to scale.",
  },
  {
    slug: "jacks-medical-apparel",
    title: "JACKS Medical Apparel",
    kicker: "E-commerce · Custom Shopify build",
    summary:
      "A luxury gold-and-black Shopify store with embroidery, pre-order and sizing features written in theme code, with no paid apps.",
    year: "2026",
    role: "Shopify development",
    accent: "#c9a45c",
    cover: "/work/jacks.webp",
    tags: ["Shopify", "Liquid", "JavaScript", "Cart AJAX API", "i18n"],
    live: { label: "liveinjacks.com", href: "https://liveinjacks.com" },
    meta: [
      { label: "Industry", value: "Medical apparel" },
      { label: "Platform", value: "Shopify (Dawn, custom)" },
      { label: "Market", value: "United States" },
      { label: "Completed", value: "October 2026" },
    ],
    intro:
      "A complete, mobile-first Shopify store for a healthcare professional-founded brand, with a 16-product catalog and custom embroidery, pre-order and sizing features.",
    challenge:
      "A new medical apparel brand needed a premium, mobile-friendly store on a free theme, with sized and coloured products, pre-orders, optional name and title embroidery recorded exactly on each order, payments, shipping, tax, discounts and SEO. Every account had to stay under the client’s ownership, with no paid apps.",
    solution:
      "I chose Shopify with the free Dawn theme and turned it into a fully branded store. I wrote the custom features in Liquid and JavaScript, imported the catalog by CSV and worked through rounds of client feedback on a staging theme before every live update, finishing well beyond the original scope.",
    features: [
      { title: "Custom embroidery add-on", body: "Name and title fields with placement choice; adds a linked $10 line with the exact text saved on the order." },
      { title: "Pre-order system", body: "Pre-order notices with estimated timing, buttons and collection badges, sold at zero inventory." },
      { title: "Order & sizing fields", body: "Separate top and pants sizes, preferred fit, required waist and inseam, and optional fit notes." },
      { title: "Colour choice per set", body: "Each signature set offers its own shade plus 8 standard colours, with no extra variants." },
      { title: "On-site product catalog", body: "A 43-page catalog to browse on the site, with a one-click PDF download." },
      { title: "Light & dark switch", body: "Visitors toggle a gold-and-black or cream look, remembered on their device." },
      { title: "Multilingual store", body: "English, Spanish and French with a language switcher; technical settings protected from translation." },
      { title: "Programs & lead forms", body: "Ambassador, group order, student discount, partner and referral pages with routed inquiry forms." },
    ],
    tech: [
      { label: "Platform", value: "Shopify · Online Store 2.0" },
      { label: "Theme", value: "Dawn (free), heavily customised" },
      { label: "Code", value: "Liquid · JavaScript (Cart AJAX API) · CSS" },
      { label: "Tools", value: "Shopify CLI · Theme Check · Git" },
      { label: "Process", value: "Staging theme · 100+ tracked updates" },
    ],
    result:
      "A live, premium Shopify store that matches the brand’s luxury positioning, takes pre-orders with personalised embroidery from day one, and that the client can run on their own, with no recurring app costs.",
  },
  {
    slug: "kingdom-smoke",
    title: "Kingdom Smoke",
    kicker: "Lifestyle · Premium Shopify store",
    summary:
      "A dark, luxury lounge-style storefront for apparel, signature coffee blends and drinkware, built on Shopify’s Horizon theme.",
    year: "2026",
    role: "Shopify development",
    accent: "#e0a526",
    cover: "/work/kingdom-smoke.webp",
    tags: ["Shopify", "Horizon theme", "Shop Pay", "SEO"],
    live: { label: "shopkingdomsmoke.com", href: "https://shopkingdomsmoke.com" },
    meta: [
      { label: "Industry", value: "Lifestyle brand" },
      { label: "Platform", value: "Shopify · Horizon theme" },
      { label: "Catalog", value: "16 products" },
      { label: "Completed", value: "November 2026" },
    ],
    intro:
      "A premium storefront for a brand built around conversation and community, finished on Shopify’s Horizon theme and ready to sell on every device.",
    challenge:
      "The brand had a partially built Shopify store and a clear vision: a professional, mobile-friendly luxury lounge experience, not a generic template. The store needed brand storytelling, product and collection pages, email capture, payments and shipping, basic SEO and full testing.",
    solution:
      "I completed the store with a custom dark-and-gold lounge design, built storytelling sections around the brand’s “Pull up a chair” message, set up the coffee, apparel and drinkware catalog with its options, configured checkout and shipping, and tested every page on phones and desktops.",
    features: [
      { title: "Custom lounge homepage", body: "Hero, brand pillars, coffee, apparel, founder story, drinkware and email signup." },
      { title: "Brand storytelling", body: "“Pull up a chair” narrative, a stories feature area and a founder story section." },
      { title: "Coffee collection & bundle", body: "Three signature blends with grind options, plus a three-bag bundle with a grind choice per bag." },
      { title: "Apparel & matching sets", body: "T-shirts, hoodies, joggers and a hoodie-and-jogger set with separate sizes across 30 variants." },
      { title: "Product & collection setup", body: "16 products with descriptions, pricing, imagery and variants, organised for easy browsing." },
      { title: "Email capture", body: "Newsletter signup promising exclusive deals and early access, growing the list from day one." },
      { title: "Checkout & shipping", body: "Shopify checkout with Shop Pay and accelerated payments, plus clear shipping notes." },
      { title: "Mobile-first testing", body: "Every page tested on phones and desktops, with a sticky header and full-width buttons." },
    ],
    tech: [
      { label: "Platform", value: "Shopify" },
      { label: "Theme", value: "Horizon, customised" },
      { label: "Checkout", value: "Shopify Checkout · Shop Pay" },
      { label: "Catalog", value: "16 products · size and grind variants" },
    ],
    result:
      "A finished, on-brand store that feels like stepping into the lounge, with every product, option and checkout step ready for customers on mobile and desktop.",
  },
  {
    slug: "medunitus",
    title: "MedUnitUS",
    kicker: "Healthcare · WordPress website",
    summary:
      "A single mock-up image turned into a polished, responsive four-page WordPress site the client edits without code.",
    year: "2026",
    role: "Design, copy & development",
    accent: "#6aa9e0",
    cover: "/work/medunitus.webp",
    tags: ["WordPress", "Elementor Pro", "HubSpot", "Accessibility"],
    live: { label: "medunitus.com", href: "https://medunitus.com" },
    meta: [
      { label: "Industry", value: "Healthcare consulting" },
      { label: "Platform", value: "WordPress + Elementor" },
      { label: "Scope", value: "4 pages · copy · images" },
      { label: "Completed", value: "November 2026" },
    ],
    intro:
      "A professional website for a firm that helps independent medical practices strengthen operations, cyber readiness and compliance.",
    challenge:
      "The client had only a finished mock-up image of a new homepage. They needed it turned into a pixel-faithful, responsive WordPress site, with About, Services and Contact pages, starter text and royalty-free images supplied, and content they could easily edit later.",
    solution:
      "I built the site with WordPress and Elementor Pro, matching the mock-up’s layout, typography and spacing, then designed the three inner pages in the same visual language. I wrote the copy, sourced the imagery and connected every call to action to the client’s meeting scheduler.",
    features: [
      { title: "Pixel-faithful homepage", body: "Built from the mock-up: hero, disruption scenarios, six focus areas, process, offer and calls to action." },
      { title: "Solutions, About & Contact", body: "Three inner pages designed in the same visual language and linked from every key button." },
      { title: "Copywriting & imagery", body: "Clear, practice-focused copy and royalty-free photography sourced for all four pages." },
      { title: "Meeting scheduler", body: "Every “Schedule a conversation” button opens the client’s HubSpot booking page." },
      { title: "Contact form", body: "Elementor Pro form with practice details, plus a “what happens next” panel." },
      { title: "FAQ & Readiness Snapshot", body: "An accordion FAQ and a visual readiness-checklist section that drives assessments." },
      { title: "Accessibility toolbar", body: "An on-page widget so visitors can adjust contrast, text size and more." },
      { title: "Editable without code", body: "Every section built with Elementor, so the client changes text, images and buttons visually." },
    ],
    tech: [
      { label: "CMS", value: "WordPress" },
      { label: "Page builder", value: "Elementor Pro (forms, accordion, breakpoints)" },
      { label: "Integrations", value: "HubSpot Meetings scheduling" },
      { label: "Accessibility", value: "Ally accessibility toolbar" },
      { label: "Devices", value: "Mobile, tablet and desktop breakpoints" },
    ],
    result:
      "A calm, credible website that explains a specialised service in plain language and turns visitors into booked conversations, which the client can keep up to date entirely on their own.",
  },
];

export const services = [
  {
    key: "saas",
    title: "Web apps & SaaS platforms",
    body: "Custom products from first wireframe to production: role-based auth, dashboards, admin panels, analytics and the data model underneath.",
    tags: ["React", "Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    key: "api",
    title: "APIs & back ends",
    body: "REST APIs, JWT and OAuth authentication, payments, CRMs and third-party services wired together reliably.",
    tags: ["Node.js", "Express", "Laravel", "PHP"],
  },
  {
    key: "commerce",
    title: "E-commerce stores",
    body: "Shopify and WooCommerce builds with custom themes, product logic written in code, checkout, shipping and SEO.",
    tags: ["Shopify", "Liquid", "WooCommerce"],
  },
  {
    key: "mobile",
    title: "Mobile apps",
    body: "Cross-platform iOS and Android apps with real-time cloud sync, from one Flutter codebase.",
    tags: ["Flutter", "iOS", "Android"],
  },
  {
    key: "ai",
    title: "AI-powered features",
    body: "Chat assistants and smart features that answer customers instantly and guide them to the next step.",
    tags: ["AI chat", "LLM APIs", "Next.js"],
  },
  {
    key: "launch",
    title: "Launch & scale",
    body: "Fast hosting, deployment and monitoring on Vercel, AWS or Azure, so what ships stays fast.",
    tags: ["Vercel", "AWS", "Docker"],
  },
];

export const toolkit: { group: string; items: TechKey[] }[] = [
  { group: "Front end", items: ["react", "next", "typescript", "javascript", "vue", "tailwind", "redux", "vite"] },
  { group: "Back end", items: ["node", "express", "laravel", "php", "python", "graphql", "jwt", "postman"] },
  { group: "Data", items: ["postgres", "mysql", "mongodb", "supabase", "firebase", "redis", "prisma"] },
  { group: "Commerce & CMS", items: ["shopify", "woocommerce", "wordpress", "webflow", "squarespace", "elementor", "stripe", "hubspot"] },
  { group: "Mobile & design", items: ["flutter", "ios", "android", "figma"] },
  { group: "Cloud & tools", items: ["vercel", "aws", "azure", "docker", "cloudflare", "git", "github", "jira"] },
];

export const steps = [
  { n: "01", title: "Discover", body: "We agree on goals, users and scope. You get a clear plan, a realistic timeline and a fixed set of deliverables." },
  { n: "02", title: "Design", body: "Flows and interfaces in Figma, reviewed with you before a line of production code is written." },
  { n: "03", title: "Build", body: "Typed, tested code with a staging preview of every change and a written progress update every day." },
  { n: "04", title: "Launch & support", body: "Deployment, SEO and handover of code and accounts, with long-term support after launch." },
];

export const experience = [
  {
    period: "2018 — Present",
    title: "Senior Full-Stack Developer",
    company: "Independent Consultant",
    place: "Remote · US, Canada & Europe",
    points: [
      "End-to-end delivery for startups, education, lifestyle and retail brands: discovery, UI/UX, front end, APIs, databases, deployment and support.",
      "Built Limen, an adaptive science learning SaaS on Next.js, Supabase and PostgreSQL; the client approved the MVP and extended the engagement.",
      "Launched Shopify stores with custom themes, pre-orders, product add-ons and referral programs, and shipped a cross-platform mobile app.",
    ],
  },
  {
    period: "2021 — 2026",
    title: "DevOps Engineer",
    company: "Select Data",
    place: "Maryland, USA",
    points: [
      "Led CI/CD architecture with Jenkins, GitLab and Ansible, and GitOps with ArgoCD and Helm, cutting deployment time by 40%.",
      "Ran Kubernetes on EKS, AKS and GKE with autoscaling, image scanning and Grafana/Prometheus monitoring.",
    ],
  },
  {
    period: "2019 — 2021",
    title: "DevOps Engineer",
    company: "Window Nation",
    place: "Fulton, Maryland, USA",
    points: [
      "Automated Linux and Windows provisioning with Ansible; delivered blue-green releases with automated rollbacks on AWS EKS.",
    ],
  },
  {
    period: "2016 — 2019",
    title: "Linux Administrator / Systems Engineer",
    company: "iSeries Integrated Solutions",
    place: "Lagos, Nigeria",
    points: [
      "Built Docker and Jenkins delivery pipelines and monitoring tools; administered Apache, Tomcat and Jira in production.",
    ],
  },
];

export const certifications = [
  { name: "AWS Certified Solutions Architect – Professional", issuer: "Amazon Web Services" },
  { name: "Azure Administrator Associate", issuer: "Microsoft" },
  { name: "Azure Security Engineer Associate", issuer: "Microsoft" },
  { name: "Terraform Associate (003)", issuer: "HashiCorp" },
  { name: "Certified Associate in Python Programming", issuer: "Python Institute" },
  { name: "Security+", issuer: "CompTIA" },
  { name: "Linux+", issuer: "CompTIA" },
];
