// @ts-check
import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/", ".astro/", "node_modules/", "public/", "Claude outputs/"]),

  js.configs.recommended,
  tseslint.configs.recommended,
  // After typescript-eslint so astro-eslint-parser wins for .astro files.
  astro.configs["flat/recommended"],

  {
    // Node-side code: config files, scripts, Astro frontmatter.
    files: ["**/*.{js,mjs,cjs,ts}", "**/*.astro"],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
  {
    // Client <script> blocks inside .astro files (including `is:inline define:vars`)
    // run in the browser.
    files: ["**/*.astro", "**/*.astro/*.js", "**/*.astro/*.ts"],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
  {
    rules: {
      // `try { localStorage... } catch {}` is used on purpose where storage may be blocked.
      "no-empty": ["error", { allowEmptyCatch: true }],
      // Allow `cond ? a() : b()` / `cond && a()` as statements.
      "@typescript-eslint/no-unused-expressions": [
        "error",
        { allowShortCircuit: true, allowTernary: true },
      ],
    },
  },
);
