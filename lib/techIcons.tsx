import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiNestjs,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiDocker,
  SiGithub,
  SiAnthropic,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import {
  Database,
  Network,
  Blocks,
  ShieldCheck,
  KeyRound,
  Workflow,
  TestTube2,
} from "lucide-react";

// Maps the exact label strings used in lib/i18n/{en,es}.ts -> an icon
// component. Tech names are identical in both locales, so one map covers
// both languages.
// Where a technology has no official brand mark (design principles,
// generic concepts, or a brand that isn't in the icon set), a fitting
// generic icon stands in instead.
export const techIcons: Record<string, IconType> = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Python: SiPython,
  SQL: Database,

  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,

  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  Microservices: Network,
  SOLID: Blocks,

  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Prisma: SiPrisma,

  "AWS S3": FaAws,
  "AWS Lambda": FaAws,
  DynamoDB: FaAws,
  CloudWatch: FaAws,
  IAM: ShieldCheck,
  "Secrets Manager": KeyRound,
  Docker: SiDocker,
  "CI/CD": Workflow,
  "Git / GitHub": SiGithub,

  Playwright: TestTube2,
  "AI-Assisted Development (Claude Code)": SiAnthropic,
};
