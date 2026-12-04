import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,

  {
    rules: {
      "prefer-const": "warn",
      "no-const-assign": "error",
      "no-dupe-keys": "error",
      "no-console": "error",
      "no-empty": "error",
      "camelcase": "warn",
      "no-unused-wars": "error",
      "no-duplicate-imports": "error",
      "no-func-assign": "error",
      "no-use-before-define": "warn",
    },
  },

  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
