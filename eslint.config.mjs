import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const TEXT = ":matches(Literal[value=/[A-Za-z]/], TemplateLiteral)";
const CATALOGUE = "Put the text in src/messages/<locale>/ and use useTranslations() (docs/rules/0001_engineering_rules.md, section 9).";

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // Message vault enforcement: no hard-coded UI text
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/messages/**", "src/mocks/**"],
    rules: {
      "react/jsx-no-literals": ["error", { noStrings: true, ignoreProps: true, allowedStrings: [" ", "·", "—", "–", "|"] }],
      "no-restricted-syntax": [
        "error",
        { selector: `JSXAttribute[name.name=/^(placeholder|title|alt|aria-label|label)$/] > ${TEXT}`, message: `UI text is hard-coded. ${CATALOGUE}` },
        { selector: `NewExpression[callee.name=/Error$/] > Literal[value=/\\s/].arguments`, message: `Error text is hard-coded; throw a code instead (new AppError('CODE')). ${CATALOGUE}` },
        { selector: `CallExpression[callee.name=/^set\\w*Error$/] > ${TEXT}.arguments`, message: `Error text is hard-coded. ${CATALOGUE}` },
        { selector: `CallExpression[callee.object.name="console"]`, message: "No console output in app code." },
      ],
    },
  },
];

export default eslintConfig;
