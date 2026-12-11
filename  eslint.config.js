import pluginVue from "eslint-plugin-vue";
import stylistic from "@stylistic/eslint-plugin";

export default [
  ...pluginVue.configs["flat/recommended"],
  {
    plugins: {
      "@stylistic": stylistic,
    },
    rules: {
      // 1. Place each HTML attribute on a new line
      "vue/max-attributes-per-line": [
        "error",
        {
          singleline: { max: 1 },
          multiline: { max: 1 },
        },
      ],
      "vue/first-attribute-linebreak": [
        "error",
        {
          singleline: "beside",
          multiline: "below",
        },
      ],

      // 2. Align object key-values in columns
      "@stylistic/key-spacing": [
        "error",
        {
          align: "value", // Change to 'colon' if you want the colons aligned instead
        },
      ],

      // 3. Align variable assignments and consecutive lines
      "@stylistic/no-multi-spaces": [
        "error",
        {
          exceptions: {
            VariableDeclarator: true,
            AssignmentExpression: true,
            ImportDeclaration: true,
            Property: true,
          },
        },
      ],
    },
  },
];
