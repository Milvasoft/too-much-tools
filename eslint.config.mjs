import next from "eslint-config-next";

/**
 * Flat ESLint config. eslint-config-next (v16+) exports a flat config array.
 *
 * Two of Next 16's newer React-Compiler-oriented rules are relaxed because they
 * conflict with patterns this app relies on intentionally:
 *  - set-state-in-effect: we seed a tool's editor state from an incoming
 *    "Send To" payload and set async Web Worker results — both require
 *    setState inside an effect.
 *  - static-components: `next/dynamic(...)` is memoized to lazily load each
 *    tool's component (code splitting), which the rule flags.
 */
const eslintConfig = [
  ...next,
  {
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/static-components": "off",
    },
  },
  {
    ignores: [".next/**", "node_modules/**", "scripts/**"],
  },
];

export default eslintConfig;
