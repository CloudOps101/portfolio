// Builds resume/resume.html with inline brand logos (simple-icons) and line icons.
// Usage: node resume/build.mjs  → then print resume.html to PDF (see README).
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as si from "simple-icons";

const here = dirname(fileURLToPath(import.meta.url));

/* ---------- icons ---------- */
const brand = (slug, color) => {
  const icon = si[slug];
  if (!icon) throw new Error(`missing icon ${slug}`);
  const hex = color ?? `#${icon.hex}`;
  return `<svg class="logo" viewBox="0 0 24 24" fill="${hex}" aria-hidden="true"><path d="${icon.path}"/></svg>`;
};
const textLogo = (t, color) =>
  `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="16.5" text-anchor="middle" font-size="${t.length > 2 ? 11.5 : 13}" font-weight="800" font-family="Segoe UI, Arial" fill="${color}">${t}</text></svg>`;

// Lucide-style line icons
const line = (d) =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  pin: line('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
  phone: line('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>'),
  mail: line('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  user: line('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  brief: line('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>'),
  layers: line('<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'),
  code: line('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),
  award: line('<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>'),
  cap: line('<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/>'),
  spark: line('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>'),
  ext: line('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),
  check: line('<path d="M20 6 9 17l-5-5"/>'),
};
const gh = brand("siGithub", "currentColor").replace('class="logo"', 'class="ico"');
const li = `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`;

/* ---------- content ---------- */
const skills = [
  ["Front end", [["siReact", "React"], ["siNextdotjs", "Next.js"], ["siTypescript", "TypeScript"], ["siJavascript", "JavaScript", "#c9a400"], ["siVuedotjs", "Vue.js"], ["siTailwindcss", "Tailwind"], ["siRedux", "Redux"]]],
  ["Back end", [["siNodedotjs", "Node.js"], ["siExpress", "Express"], ["siLaravel", "Laravel"], ["siPhp", "PHP"], ["siPython", "Python"], ["siGraphql", "GraphQL"], ["siJsonwebtokens", "JWT / OAuth"]]],
  ["Data", [["siPostgresql", "PostgreSQL"], ["siMysql", "MySQL"], ["siMongodb", "MongoDB"], ["siSupabase", "Supabase"], ["siFirebase", "Firebase"], ["siRedis", "Redis"]]],
  ["Commerce & CMS", [["siShopify", "Shopify / Liquid"], ["siWoocommerce", "WooCommerce"], ["siWordpress", "WordPress"], ["siWebflow", "Webflow"], ["siStripe", "Stripe"]]],
  ["Cloud & delivery", [["AWS", "AWS", "#ff9900"], ["Az", "Azure", "#0078d4"], ["siVercel", "Vercel"], ["siDocker", "Docker"], ["siKubernetes", "Kubernetes"], ["siTerraform", "Terraform"], ["siGithubactions", "CI/CD"]]],
  ["Mobile, AI & design", [["siFlutter", "Flutter"], ["siClaude", "Claude AI"], ["siLangchain", "LangChain"], ["siFigma", "Figma"], ["siGit", "Git"]]],
];

const chip = ([slug, label, color]) =>
  `<span class="chip">${slug.startsWith("si") ? brand(slug, color) : textLogo(slug, color)}${label}</span>`;

const projects = [
  {
    name: "Limen Learning",
    meta: "EdTech · Full-stack SaaS · 2026",
    url: "https://limen-learning.vercel.app",
    label: "limen-learning.vercel.app",
    body: "Adaptive science platform for grades 6–8: interactive lessons, a 20–25 question diagnostic with radar-chart reports, mastery badges, a teacher dashboard with CSV export and an admin CMS with lesson and assessment builders.",
    stack: ["siNextdotjs", "siTypescript", "siSupabase", "siPostgresql", "siTailwindcss", "siVercel"],
  },
  {
    name: "Resolve Field Collections",
    meta: "B2B · Next.js website · 2026",
    url: "https://www.resolvefieldcollections.com",
    label: "resolvefieldcollections.com",
    body: "Squarespace site rebuilt as a custom nine-page Next.js app with an AI chat assistant, a spam-protected service intake flow, a sticky mobile action bar and ProfessionalService structured data.",
    stack: ["siNextdotjs", "siReact", "siTypescript", "siCloudflare"],
  },
  {
    name: "JACKS Premium Medical Apparel",
    meta: "E-commerce · Custom Shopify · 2026",
    url: "https://liveinjacks.com",
    label: "liveinjacks.com",
    body: "16-product store with a linked $10 embroidery add-on, pre-orders at zero inventory, waist and inseam fields, a light/dark switch and three languages, all in theme code with no paid apps.",
    stack: ["siShopify", "siJavascript", "siGit"],
  },
  {
    name: "ChargeSini EV Charging",
    meta: "CleanTech · Mobile & web · Team project",
    url: "https://www.chargesini.com",
    label: "chargesini.com",
    body: "With the Webby Group team: iOS and Android driver apps and the operator platform, including station search, bay reservation with smart locks, live charging data, in-app payments and OCPP charger integration.",
    stack: ["siApple", "siAndroid", "siNodedotjs"],
  },
  {
    name: "Kingdom Smoke",
    meta: "Lifestyle · Shopify store · 2026",
    url: "https://shopkingdomsmoke.com",
    label: "shopkingdomsmoke.com",
    body: "Dark-and-gold lounge storefront on the Horizon theme: storytelling homepage, size and grind variants, a three-bag coffee bundle with per-bag grind choice, email capture and Shop Pay checkout.",
    stack: ["siShopify", "siShopify"],
  },
  {
    name: "MedUnitUS",
    meta: "Healthcare · WordPress · 2026",
    url: "https://medunitus.com",
    label: "medunitus.com",
    body: "A single homepage mock-up turned into a responsive four-page WordPress site with original copy, HubSpot meeting scheduling, an FAQ, a contact form and an accessibility toolbar.",
    stack: ["siWordpress", "siElementor", "siHubspot"],
  },
];

const certs = [
  ["AWS Certified Solutions Architect – Professional", "Amazon Web Services", textLogo("AWS", "#ff9900")],
  ["Azure Administrator Associate", "Microsoft", textLogo("Az", "#0078d4")],
  ["Azure Security Engineer Associate", "Microsoft", textLogo("Az", "#0078d4")],
  ["Terraform Associate (003)", "HashiCorp", brand("siTerraform")],
  ["Certified Associate in Python Programming", "Python Institute", brand("siPython")],
  ["CompTIA Security+", "CompTIA", brand("siComptia")],
  ["CompTIA Linux+", "CompTIA", brand("siLinux", "#1f2430")],
];

const uniq = (a) => [...new Set(a)];

/* ---------- page ---------- */
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Opeyemi David Ayeni — Senior Full-Stack Developer</title>
<style>
  @page { size: Letter; margin: 0.42in 0 0.42in; }
  @page :first { margin-top: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif; font-size: 8.9pt; line-height: 1.42; color: #1f2430; }
  a { color: inherit; text-decoration: none; }
  :root { --ink: #12142b; --accent: #5b4bdb; --accent2: #0e9fbf; --muted: #5d6478; --rule: #e3e5ef; --tint: #f5f4fe; }
  .ico { width: 10pt; height: 10pt; flex: none; }
  .logo { width: 9.5pt; height: 9.5pt; flex: none; }

  /* header band */
  header { position: relative; background: linear-gradient(120deg, #0d0f24 0%, #1b1850 55%, #0f3b56 100%); color: #fff; padding: 26pt 0.55in 18pt; overflow: hidden; }
  header::after { content: ""; position: absolute; right: -60pt; top: -80pt; width: 260pt; height: 260pt; border-radius: 50%;
    background: radial-gradient(circle, rgba(124,108,255,0.45), transparent 65%); }
  header::before { content: ""; position: absolute; inset: auto 0 0 0; height: 3pt; background: linear-gradient(90deg, #a78bfa, #4f8cff, #67e8f9); }
  .h-row { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: flex-end; gap: 20pt; }
  h1 { font-size: 27pt; font-weight: 300; letter-spacing: -0.02em; line-height: 1.02; }
  h1 b { font-weight: 700; }
  .title { margin-top: 5pt; font-size: 11pt; font-weight: 600; color: #b9c4ff; letter-spacing: 0.01em; }
  .tagline { margin-top: 2pt; font-size: 8.8pt; color: #c9cde6; }
  .badge { display: inline-flex; align-items: center; gap: 5pt; border: 1px solid rgba(255,255,255,0.25); border-radius: 99pt; padding: 3pt 9pt; font-size: 8pt; color: #e6f8ff; white-space: nowrap; }
  .badge i { width: 5.5pt; height: 5.5pt; border-radius: 50%; background: #4ade80; display: inline-block; }
  .contact { position: relative; z-index: 1; display: flex; flex-wrap: wrap; gap: 4pt 10pt; margin-top: 12pt; font-size: 8pt; color: #e8eaf8; }
  .contact a, .contact span { display: inline-flex; align-items: center; gap: 4.5pt; }
  .contact .ico { color: #8fe3f5; width: 9.5pt; height: 9.5pt; }

  /* layout */
  .page { display: grid; grid-template-columns: 1fr 2.28in; gap: 0 20pt; padding: 0 0.55in; }
  .wide { padding: 0 0.55in; }
  aside { padding-top: 2pt; }

  h2 { display: flex; align-items: center; gap: 6pt; font-size: 9pt; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink);
       margin: 14pt 0 6pt; break-after: avoid; }
  h2 .bubble { display: inline-flex; align-items: center; justify-content: center; width: 17pt; height: 17pt; border-radius: 5pt;
       background: linear-gradient(135deg, #6d5dfc, #22b8d8); color: #fff; }
  h2 .bubble .ico { width: 9.5pt; height: 9.5pt; }
  h2::after { content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, var(--rule), transparent); }

  .summary { color: #2c3244; }
  .summary b { color: var(--ink); }

  /* experience timeline */
  .timeline { position: relative; padding-left: 13pt; }
  .timeline::before { content: ""; position: absolute; left: 3pt; top: 4pt; bottom: 4pt; width: 1.2pt; background: linear-gradient(180deg, #a78bfa, #67e8f9 70%, var(--rule)); }
  .role { position: relative; margin-bottom: 8pt; }
  .role::before { content: ""; position: absolute; left: -13.4pt; top: 3.5pt; width: 6.5pt; height: 6.5pt; border-radius: 50%; background: #fff; border: 1.6pt solid var(--accent); }
  .role.past::before { border-color: #9aa3c0; }
  .role.keep { break-inside: avoid; }
  .role-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; }
  .role-head h3 { font-size: 10.4pt; font-weight: 700; color: var(--ink); }
  .date { font-size: 8pt; font-weight: 600; color: var(--accent); background: var(--tint); border-radius: 99pt; padding: 1pt 7pt; white-space: nowrap; }
  .org { font-size: 8.7pt; color: var(--muted); margin: 1pt 0 3pt; }
  .org b { color: #39405a; font-weight: 600; }
  ul.bul { list-style: none; }
  ul.bul li { position: relative; padding-left: 10pt; margin-bottom: 2.4pt; }
  ul.bul li::before { content: ""; position: absolute; left: 0; top: 5pt; width: 4pt; height: 4pt; border-radius: 1pt; transform: rotate(45deg); background: linear-gradient(135deg, #6d5dfc, #22b8d8); }
  ul.bul li b { color: var(--ink); }

  /* sidebar */
  .card { background: var(--tint); border: 1px solid #e9e7fb; border-radius: 8pt; padding: 9pt 10pt; }
  .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 8pt 6pt; }
  .stat b { display: block; font-size: 15pt; font-weight: 300; line-height: 1.05; color: var(--accent); letter-spacing: -0.02em; }
  .stat span { font-size: 7.6pt; color: var(--muted); line-height: 1.25; display: block; margin-top: 1pt; }
  .sk { margin-bottom: 7pt; break-inside: avoid; }
  .sk h4 { font-size: 7.6pt; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-bottom: 3.5pt; }
  .chips { display: flex; flex-wrap: wrap; gap: 3pt; }
  .chip { display: inline-flex; align-items: center; gap: 3.5pt; border: 1px solid var(--rule); background: #fff; border-radius: 99pt; padding: 1.6pt 6pt 1.6pt 4pt; font-size: 7.8pt; color: #2c3244; white-space: nowrap; }
  .chip .logo { width: 8.5pt; height: 8.5pt; }
  .cert { display: flex; gap: 6pt; align-items: flex-start; margin-bottom: 5pt; break-inside: avoid; }
  .cert .lg { flex: none; width: 17pt; height: 17pt; border-radius: 5pt; border: 1px solid var(--rule); background: #fff; display: flex; align-items: center; justify-content: center; }
  .cert .lg .logo { width: 11pt; height: 11pt; }
  .cert b { display: block; font-size: 8.2pt; font-weight: 600; color: var(--ink); line-height: 1.25; }
  .cert span { font-size: 7.6pt; color: var(--muted); }
  .edu b { color: var(--ink); }
  .edu span { color: var(--muted); font-size: 8.3pt; }

  /* projects */
  .projects { display: grid; grid-template-columns: 1fr 1fr; gap: 9pt 12pt; }
  .project { break-inside: avoid; border: 1px solid var(--rule); border-radius: 9pt; padding: 9pt 11pt 8pt; position: relative; overflow: hidden; }
  .project::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 2.5pt; background: linear-gradient(180deg, #a78bfa, #22b8d8); }
  .project .meta { font-size: 7.4pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent2); }
  .project h3 { font-size: 10.6pt; font-weight: 700; color: var(--ink); margin-top: 1.5pt; }
  .project p { margin-top: 3pt; color: #2c3244; font-size: 8.5pt; }
  .project .foot { display: flex; justify-content: space-between; align-items: center; gap: 8pt; margin-top: 6pt; padding-top: 5pt; border-top: 1px dashed var(--rule); }
  .project .stack { display: flex; gap: 4pt; }
  .project .link { display: inline-flex; align-items: center; gap: 3.5pt; font-size: 8pt; font-weight: 600; color: var(--accent); }
  .project .link .ico { width: 8.5pt; height: 8.5pt; }

  .principles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8pt; }
  .pr { background: var(--tint); border-radius: 8pt; padding: 8pt 9pt; break-inside: avoid; }
  .pr b { display: flex; align-items: center; gap: 4pt; font-size: 8.6pt; color: var(--ink); }
  .pr b .ico { color: var(--accent); width: 9pt; height: 9pt; }
  .pr span { display: block; margin-top: 2pt; font-size: 7.9pt; color: var(--muted); line-height: 1.35; }
  .page-break { break-before: page; }
  .footer-note { margin-top: 12pt; text-align: center; font-size: 7.6pt; color: #9aa0b5; letter-spacing: 0.04em; }
</style>
</head>
<body>

<header>
  <div class="h-row">
    <div>
      <h1>Opeyemi David <b>Ayeni</b></h1>
      <div class="title">Senior Full-Stack Developer</div>
      <div class="tagline">React · Next.js · TypeScript · Node.js · Laravel · PostgreSQL</div>
    </div>
    <span class="badge"><i></i> Open to remote roles &amp; projects</span>
  </div>
  <div class="contact">
    <span>${I.pin} Frisco, TX</span>
    <a href="tel:+14435545273">${I.phone} (443) 554-5273</a>
    <a href="mailto:opyemiayeni0615@gmail.com">${I.mail} opyemiayeni0615@gmail.com</a>
    <a href="https://github.com/CloudOps101">${gh} github.com/CloudOps101</a>
    <a href="https://www.linkedin.com/in/opeyemi-ayeni-11b390234/">${li} in/opeyemi-ayeni-11b390234</a>
  </div>
</header>

<div class="page">
  <main>
    <h2><span class="bubble">${I.user}</span>Profile</h2>
    <p class="summary">Senior full-stack developer with <b>8+ years</b> designing, building and shipping web applications, SaaS platforms, e-commerce stores and mobile apps from first wireframe to production. I build typed, maintainable front ends in <b>React, Next.js and TypeScript</b> on reliable back ends in <b>Node.js, Laravel and PostgreSQL</b>, and own delivery end to end: data modelling, APIs, authentication, deployment and support. A strong cloud and DevOps foundation means what I ship is fast, secure and ready to scale.</p>

    <h2><span class="bubble">${I.brief}</span>Experience</h2>
    <div class="timeline">
      <div class="role">
        <div class="role-head"><h3>Senior Full-Stack Developer</h3><span class="date">2018 – Present</span></div>
        <div class="org"><b>Independent Consultant</b> · Remote · Clients in the US, Canada and Europe</div>
        <ul class="bul">
          <li>Deliver end-to-end products for startups, education, healthcare, lifestyle and retail brands: discovery, UI/UX in Figma, front end, APIs, databases, deployment and long-term support.</li>
          <li>Built <b>Limen Learning</b>, an adaptive science SaaS in Next.js, TypeScript, Supabase and PostgreSQL with student, teacher and admin experiences, role-based permissions, a diagnostic engine, mastery tracking, class analytics and a content CMS, with sub-two-second page loads; the client approved the MVP and extended the engagement.</li>
          <li>Rebuilt a B2B services website from Squarespace into a custom nine-page <b>Next.js</b> app with an AI chat assistant, a spam-protected intake form, structured data and Open Graph SEO.</li>
          <li>Launched <b>Shopify</b> stores for premium apparel and lifestyle brands, writing embroidery add-on, pre-order, colour and sizing features in Liquid and JavaScript (Cart AJAX API) with no paid apps, in three languages.</li>
          <li>Shipped a cross-platform mobile app (iOS, Android, web) with one-tap recipe import, meal planning, grocery lists and real-time cloud sync.</li>
          <li>Hold a <b>5.0 / 5</b> client rating with on-time, on-budget delivery and repeat-hire clients, backed by daily written progress updates.</li>
        </ul>
      </div>
      <div class="role keep past">
        <div class="role-head"><h3>DevOps Engineer</h3><span class="date">Apr 2021 – 2026</span></div>
        <div class="org"><b>Select Data</b> · Maryland, USA</div>
        <ul class="bul">
          <li>Led CI/CD with Jenkins, GitLab and Ansible and introduced GitOps with ArgoCD and Helm, cutting deployment time by <b>40%</b>.</li>
          <li>Ran production Kubernetes on EKS, AKS and GKE with autoscaling, image scanning and Grafana/Prometheus monitoring.</li>
        </ul>
      </div>
      <div class="role keep past">
        <div class="role-head"><h3>Earlier roles</h3><span class="date">2016 – 2021</span></div>
        <ul class="bul">
          <li><b>DevOps Engineer</b>, Window Nation, Maryland (2019–2021): Ansible provisioning and blue-green releases with automated rollbacks on AWS EKS.</li>
          <li><b>Linux Administrator / Systems Engineer</b>, iSeries Integrated Solutions, Lagos (2016–2019): Docker and Jenkins pipelines, monitoring, Apache, Tomcat and Jira.</li>
        </ul>
      </div>
    </div>
  </main>

  <aside>
    <h2><span class="bubble">${I.spark}</span>Impact</h2>
    <div class="card stats">
      <div class="stat"><b>8+</b><span>years full-stack development</span></div>
      <div class="stat"><b>5.0</b><span>client rating, repeat hires</span></div>
      <div class="stat"><b>100%</b><span>on-time delivery</span></div>
      <div class="stat"><b>7</b><span>professional certifications</span></div>
    </div>

    <h2><span class="bubble">${I.code}</span>Skills</h2>
    ${skills.map(([g, items]) => `<div class="sk"><h4>${g}</h4><div class="chips">${items.map(chip).join("")}</div></div>`).join("\n    ")}

  </aside>
</div>

<div class="wide page-break">
  <h2 style="margin-top:0"><span class="bubble">${I.layers}</span>Selected Projects <span style="font-weight:500;letter-spacing:0.02em;text-transform:none;color:var(--muted);font-size:8pt">· live links</span></h2>
  <div class="projects">
    ${projects
      .map(
        (p) => `<div class="project">
      <div class="meta">${p.meta}</div>
      <h3>${p.name}</h3>
      <p>${p.body}</p>
      <div class="foot">
        <span class="stack">${uniq(p.stack).map((s) => brand(s, s === "siApple" || s === "siNextdotjs" || s === "siVercel" ? "#1f2430" : undefined)).join("")}</span>
        <a class="link" href="${p.url}">${p.label} ${I.ext}</a>
      </div>
    </div>`,
      )
      .join("\n    ")}
  </div>

  <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:0 22pt">
    <div>
      <h2><span class="bubble">${I.award}</span>Certifications</h2>
      ${certs.map(([n, o, logo]) => `<div class="cert"><span class="lg">${logo}</span><div><b>${n}</b><span>${o}</span></div></div>`).join("\n      ")}
    </div>
    <div>
      <h2><span class="bubble">${I.cap}</span>Education</h2>
      <p class="edu"><b>B.Sc., Computer Science</b><br><span>Ambrose Alli University, Nigeria</span></p>
      <h2><span class="bubble">${I.check}</span>How I Work</h2>
      <div class="principles" style="grid-template-columns:1fr 1fr">
        <div class="pr"><b>${I.mail} Clear updates</b><span>Daily written progress, no guesswork.</span></div>
        <div class="pr"><b>${I.layers} Staging first</b><span>Every change previewed before release.</span></div>
        <div class="pr"><b>${I.code} Clean code</b><span>Typed, tested and documented handover.</span></div>
        <div class="pr"><b>${I.check} On schedule</b><span>On time, on budget, with long-term support.</span></div>
      </div>
    </div>
  </div>
  <p class="footer-note">References and full case studies available on request</p>
</div>

</body>
</html>
`;

writeFileSync(join(here, "resume.html"), html);
console.log("resume.html written");
