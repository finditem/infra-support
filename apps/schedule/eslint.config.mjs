import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import perfectionist from "eslint-plugin-perfectionist";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  { ignores: [".next/**"] },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.es2021,
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    extends: [tseslint.configs.recommended],
    plugins: { perfectionist },
    rules: {
      "perfectionist/sort-jsx-props": [
        "warn",
        {
          type: "alphabetical",
          groups: ["reserved", "id", "accessibility", "styling", "unknown", "callback"],
          customGroups: [
            {
              groupName: "reserved",
              elementNamePattern: "^(key|ref)$",
            },
            {
              groupName: "id",
              elementNamePattern: "^id$",
            },
            {
              groupName: "styling",
              elementNamePattern: "^(className|style)$",
            },
            {
              groupName: "accessibility",
              elementNamePattern: "^(aria-.*|role|tabIndex|alt)$",
            },
            {
              groupName: "callback",
              elementNamePattern: "^on[A-Z].*",
            },
          ],
        },
      ],
    },
  }
);
