module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 12,
    sourceType: "module",
    project: ["./tsconfig.app.json"],
  },
  plugins: ["@typescript-eslint"],
  rules: {
    "no-unused-vars": "warn",
    "no-console": ["error", { allow: ["error"] }],
    "no-empty": "error",
  },
  ignorePatterns: ["dist/", "node_modules/", ".eslintrc.cjs"],
  overrides: [
    {
      files: ["*.ts"],
      rules: {
        "@typescript-eslint/no-explicit-any": "off",
      },
    },
    {
      files: ["package-lock.json"],
      rules: {
        "no-restricted-syntax": [
          "error",
          {
            selector: "Program",
            message: "package-lock.json should not be included in the project.",
          },
        ],
      },
    },
  ],
};
