import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { deployContextFromEnv } from "./src/lib/backend/deploy-context";

export default defineConfig({
  plugins: [sveltekit()],
  // "production" (main), "deploy-preview" (other branches) on Cloudflare Workers Builds; "dev" locally.
  define: { __DEPLOY_CONTEXT__: JSON.stringify(deployContextFromEnv(process.env)) },
  server: { fs: { allow: ["../.."] } },
});
