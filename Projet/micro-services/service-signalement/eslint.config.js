import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      globals: {
        ...globals.node
      }
    },
    rules: {
      // Qualité du code
      "no-unused-vars": "warn",
      "no-console": "off",        // on laisse, utile pour une API
      "eqeqeq": "error",
      "no-var": "error",
      "prefer-const": "warn",

      // Async/await (important pour Express + Mongo)
      "no-async-promise-executor": "error",
      "no-await-in-loop": "warn",
      "require-await": "warn",

      // Erreurs classiques
      "no-undef": "error",
      "no-duplicate-imports": "error",
    }
  }
];
