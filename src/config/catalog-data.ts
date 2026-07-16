import type { Category, Review, Script } from "@/types";

/**
 * Placeholder seed content so the UI has real shapes to render against
 * from day one. Replace with your actual catalog — the shape (see
 * src/types/index.ts) is the contract the rest of the app relies on.
 */

export const categories: Category[] = [
  {
    id: "cat-automation",
    slug: "automation-cli",
    name: "Automation / CLI Tools",
    description: "Git hooks, file renamers, bulk repo generators.",
    icon: "Terminal",
  },
  {
    id: "cat-frontend",
    slug: "frontend-frameworks",
    name: "Frontend Frameworks",
    description: "Next.js, React, Vue and Svelte starter setups.",
    icon: "LayoutTemplate",
  },
  {
    id: "cat-backend",
    slug: "backend-api",
    name: "Backend / API",
    description: "Express boilerplates, FastAPI starters, auth systems.",
    icon: "Server",
  },
  {
    id: "cat-devops",
    slug: "devops-cicd",
    name: "DevOps / CI-CD",
    description: "Docker configs, GitHub Actions workflows, deploy scripts.",
    icon: "GitBranch",
  },
];

export const scripts: Script[] = [
  {
    id: "scr-multi-repo",
    slug: "multi-repo-nextjs-generator",
    categoryId: "cat-automation",
    name: "Multi-Repo Next.js Generator",
    tagline: "Spin up client/admin/user/developer portals in one command.",
    description:
      "Generates multiple Next.js repos from a shared boilerplate, wires up auth and middleware, and auto-initializes git — the exact multi-day agency setup collapsed into one script.",
    timeSavedLabel: "Saves ~2 days of setup",
    complexity: "pro",
    pricingModel: "one-time",
    priceUsd: 79,
    compatibility: ["Next.js 15", "Node 20+", "TypeScript"],
    cliCommand: "npx devshortcuts add multi-repo-generator",
    isFeatured: true,
    previewCode: `#!/usr/bin/env node
import { generateRepo } from "./lib/generate-repo";
import { portals } from "./config/portals";

for (const portal of portals) {
  await generateRepo({
    name: portal.name,
    template: "nextjs-15-app-router",
    withAuth: portal.sharedAuth,
  });
}

console.log(\`Generated \${portals.length} repos in ./output\`);`,
  },
  {
    id: "scr-env-generator",
    slug: "env-file-generator",
    categoryId: "cat-automation",
    name: ".env Generator",
    tagline: "Interactive .env scaffolding from a schema file.",
    description:
      "Reads a simple schema and generates a validated .env plus a typed config loader, so you stop hand-writing environment files per project.",
    timeSavedLabel: "Saves ~20 minutes per project",
    complexity: "beginner",
    pricingModel: "free",
    priceUsd: null,
    compatibility: ["Node 18+"],
    cliCommand: "npx devshortcuts add env-generator",
    previewCode: `import { readSchema } from "./lib/read-schema";
import { writeEnvFile } from "./lib/write-env-file";

const schema = await readSchema("./env.schema.json");
const values = await promptForValues(schema);

await writeEnvFile(".env", values);
console.log("Wrote .env with", Object.keys(values).length, "keys");`,
  },
  {
    id: "scr-git-hook-bundler",
    slug: "git-hook-bundler",
    categoryId: "cat-automation",
    name: "Git Hook Bundler",
    tagline: "Pre-commit, pre-push, and commit-msg hooks in one install.",
    description:
      "Bundles lint-staged, Prettier, and conventional-commit validation into a single Husky config — drop it into any repo and stop hand-wiring the same three hooks every time.",
    timeSavedLabel: "Saves ~30 minutes per repo",
    complexity: "beginner",
    pricingModel: "free",
    priceUsd: null,
    compatibility: ["Node 18+", "Git 2.9+"],
    cliCommand: "npx devshortcuts add git-hook-bundler",
    previewCode: `import { installHooks } from "./lib/install-hooks";

await installHooks({
  "pre-commit": ["lint-staged"],
  "commit-msg": ["commitlint --edit $1"],
  "pre-push": ["npm test -- --run"],
});

console.log("Hooks installed via Husky");`,
  },
];

export const reviews: Review[] = [
  {
    id: "rev-multi-repo-1",
    scriptId: "scr-multi-repo",
    authorName: "Priya N.",
    rating: 5,
    comment:
      "Cut our agency's client-onboarding setup from a full day to about twenty minutes. Auth wiring alone was worth the price.",
    createdAt: "2026-05-12",
  },
  {
    id: "rev-multi-repo-2",
    scriptId: "scr-multi-repo",
    authorName: "Marcus T.",
    rating: 4,
    comment:
      "Does exactly what it says. Had to tweak the shared middleware slightly for our monorepo, but that's a five-minute fix.",
    createdAt: "2026-06-03",
  },
  {
    id: "rev-env-generator-1",
    scriptId: "scr-env-generator",
    authorName: "Sam O.",
    rating: 5,
    comment: "Small script, saves the exact annoying task every new project needs. Use it constantly.",
    createdAt: "2026-04-20",
  },
];
