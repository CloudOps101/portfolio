import {
  siAndroid,
  siApple,
  siClaude,
  siCloudflare,
  siDocker,
  siElementor,
  siExpress,
  siFigma,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siGooglecloud,
  siGraphql,
  siHubspot,
  siHuggingface,
  siJavascript,
  siJira,
  siJsonwebtokens,
  siKubernetes,
  siLangchain,
  siLaravel,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siRedux,
  siShopify,
  siSquarespace,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTensorflow,
  siTerraform,
  siTypescript,
  siVercel,
  siVite,
  siVuedotjs,
  siWebflow,
  siWoocommerce,
  siWordpress,
} from "simple-icons";

type SimpleIcon = { title: string; path: string; hex: string };
type Tech = { name: string; color: string; icon?: SimpleIcon; text?: string };

/** Dark brand colours would vanish on the space background, so lift them to ink. */
function displayColor(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.28 ? "#e8eaf4" : `#${hex}`;
}

const fromIcon = (icon: SimpleIcon, name = icon.title): Tech => ({ name, icon, color: displayColor(icon.hex) });

export const tech = {
  react: fromIcon(siReact),
  next: fromIcon(siNextdotjs, "Next.js"),
  typescript: fromIcon(siTypescript),
  javascript: fromIcon(siJavascript),
  node: fromIcon(siNodedotjs, "Node.js"),
  express: fromIcon(siExpress),
  laravel: fromIcon(siLaravel),
  php: fromIcon(siPhp),
  python: fromIcon(siPython),
  graphql: fromIcon(siGraphql),
  tailwind: fromIcon(siTailwindcss, "Tailwind CSS"),
  vue: fromIcon(siVuedotjs, "Vue.js"),
  redux: fromIcon(siRedux),
  vite: fromIcon(siVite),
  flutter: fromIcon(siFlutter),
  postgres: fromIcon(siPostgresql, "PostgreSQL"),
  mongodb: fromIcon(siMongodb, "MongoDB"),
  mysql: fromIcon(siMysql, "MySQL"),
  redis: fromIcon(siRedis),
  supabase: fromIcon(siSupabase),
  firebase: fromIcon(siFirebase),
  prisma: fromIcon(siPrisma),
  docker: fromIcon(siDocker),
  kubernetes: fromIcon(siKubernetes),
  terraform: fromIcon(siTerraform),
  nginx: fromIcon(siNginx),
  linux: fromIcon(siLinux),
  gcp: fromIcon(siGooglecloud, "Google Cloud"),
  vercel: fromIcon(siVercel),
  cloudflare: fromIcon(siCloudflare),
  aws: { name: "AWS", color: "#FF9900", text: "aws" } as Tech,
  azure: { name: "Azure", color: "#3b9cf0", text: "Az" } as Tech,
  claude: fromIcon(siClaude, "Claude AI"),
  langchain: fromIcon(siLangchain, "LangChain"),
  huggingface: fromIcon(siHuggingface, "Hugging Face"),
  tensorflow: fromIcon(siTensorflow, "TensorFlow"),
  pytorch: fromIcon(siPytorch, "PyTorch"),
  shopify: fromIcon(siShopify),
  wordpress: fromIcon(siWordpress, "WordPress"),
  woocommerce: fromIcon(siWoocommerce, "WooCommerce"),
  webflow: fromIcon(siWebflow),
  squarespace: fromIcon(siSquarespace),
  elementor: fromIcon(siElementor),
  hubspot: fromIcon(siHubspot, "HubSpot"),
  stripe: fromIcon(siStripe),
  figma: fromIcon(siFigma),
  git: fromIcon(siGit),
  github: fromIcon(siGithub, "GitHub"),
  postman: fromIcon(siPostman),
  jira: fromIcon(siJira),
  jwt: fromIcon(siJsonwebtokens, "JWT / OAuth"),
  android: fromIcon(siAndroid),
  ios: { ...fromIcon(siApple, "iOS") },
} satisfies Record<string, Tech>;

export type TechKey = keyof typeof tech;

export function TechIcon({ id, className = "h-6 w-6", mono = false }: { id: TechKey; className?: string; mono?: boolean }) {
  const t: Tech = tech[id];
  const color = mono ? "currentColor" : t.color;
  if (t.icon) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill={color} role="img" aria-label={t.name}>
        <path d={t.icon.path} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label={t.name}>
      <text
        x="12"
        y="16.8"
        textAnchor="middle"
        fontSize={t.text && t.text.length > 2 ? 13 : 14}
        fontWeight={700}
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fill={color}
        letterSpacing="-0.4"
      >
        {t.text}
      </text>
    </svg>
  );
}
