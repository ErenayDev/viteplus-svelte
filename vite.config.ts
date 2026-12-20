import { configDefaults, defineConfig } from "vite-plus";
import { sveltekit } from "@sveltejs/kit/vite";

// After you've configuraed your adapter correctly,
// please delete other adapter package from package.json
import adapter from "@sveltejs/adapter-static"; // @sveltejs/adapter-auto
import pkg from "./package.json" with { type: "json" };

const dev = process.env.NODE_ENV === "development";

export default defineConfig({
  plugins: [
    sveltekit({
      // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
      // See https://svelte.dev/docs/kit/adapters for more information about adapters.
      adapter: adapter({
        pages: "build",
        assets: "build",
        precompress: true,
        fallback: undefined,
        strict: false,
      }),
      // required for hosting on Github Pages. If this is not in your case, just delete below 3 lines.
      paths: {
        base: dev ? "" : `/${pkg.name}`,
      },
      dynamicCompileOptions: ({ filename }) =>
        filename.includes("node_modules") ? undefined : { runes: true },
    }),
  ],
  staged: {
    "*": "vp check --fix",
  },
  lint: {
    ignorePatterns: ["**/*.test.svelte.ts", "**/*.spec.svelte.ts"],
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false,
    include: ["src/**/*.test.svelte.ts"],
    reporters: ['html', ...configDefaults.reporters],
    benchmark: {
      enabled: true,
      include: ["src/benchs/**/*.test.ts"],
    },
  },
  fmt: {
    svelte: true,
  },
});
