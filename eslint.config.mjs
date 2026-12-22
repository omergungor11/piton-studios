import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "Portgolio/**",
    // Doküman, sosyal kit taslakları ve vendored kütüphaneler: sitenin kodu değil.
    "piton-docs/**",
  ]),
  // .cjs zaten CommonJS — require() orada dogru kullanim, TS kurali gecerli degil.
  {
    files: ["**/*.cjs"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  // "_" onekli ad bilerek kullanilmayan anlamina gelir (imza uyumu, rest ile alan ayiklama).
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
        },
      ],
    },
  },
  // /v2 prototipi: piton-v2/solv taslaginin dekompile edilmis runtime'i (~16K satir, tekil sistemler). Tipli yeniden yazim kapsam disi;
  // bu klasorde dosya basi `@ts-nocheck` ve eski stil kaliplari kabul edilir. Yeni kod (home-v2/*.ts(x)) kurallara tabidir.
  {
    files: ["src/components/home-v2/runtime/**/*.ts"],
    rules: {
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/no-this-alias": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
]);

export default eslintConfig;
