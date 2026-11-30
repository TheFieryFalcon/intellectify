/**
 * The build's deploy context (read in vite.config.ts): "production", "deploy-preview", or "dev" locally.
 * Cloudflare Workers Builds sets WORKERS_CI and the branch; any branch but main is a preview.
 */
export function deployContextFromEnv(env: Record<string, string | undefined>): string {
  if (env.WORKERS_CI === "1") return env.WORKERS_CI_BRANCH === "main" ? "production" : "deploy-preview";
  return "dev";
}
