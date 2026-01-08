import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.node } },
  {
    "rules":{
      semi: "error",
      eqeqeq: ["error", "always"],
      "no-var": "error",
      "@stylistic/quotes": [ "error", "double" ],
      "@stylistic/array-bracket-spacing": [ "error", "always" ],
      "eslint @stylistic/operator-linebreak": ["error", "before"]

    }
  }
]);
