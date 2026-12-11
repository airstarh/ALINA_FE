// @ts-nocheck
import pluginVue from "eslint-plugin-vue";
import stylistic from "@stylistic/eslint-plugin";


import pluginVue from "eslint-plugin-vue";
import stylistic from "@stylistic/eslint-plugin";

// Custom auto-fix rule to align consecutive `=` assignments and `import ... from`
const alignStatementsPlugin = {
  rules: {
    "align-assignments-and-imports": {
      meta: { fixable: "whitespace" },
      create(context) {
        const sourceCode = context.sourceCode ?? context.getSourceCode();

        function alignGroup(nodes, getTargetToken) {
          if (nodes.length < 2) return;
          const items = nodes
            .map((node) => {
              const token = getTargetToken(node);
              if (!token) return null;
              const prev = sourceCode.getTokenBefore(token);
              return { token, prev, minEnd: prev.loc.end.column + 1 };
            })
            .filter(Boolean);

          if (items.length < 2) return;
          const targetCol = Math.max(...items.map((i) => i.minEnd));

          for (const { token, prev } of items) {
            const currentSpaces = token.loc.start.column - prev.loc.end.column;
            const neededSpaces = targetCol - prev.loc.end.column;
            if (currentSpaces !== neededSpaces) {
              context.report({
                node: token,
                message: "Align operator/keyword",
                fix(fixer) {
                  return fixer.replaceTextRange(
                    [prev.range[1], token.range[0]],
                    " ".repeat(neededSpaces),
                  );
                },
              });
            }
          }
        }

        function processBody(body) {
          let group = [];
          let lastLine = -2;

          const flush = () => {
            alignGroup(group, (node) => {
              if (node.type === "ImportDeclaration") {
                return sourceCode
                  .getTokens(node)
                  .find((t) => t.value === "from");
              }
              if (
                node.type === "VariableDeclaration" &&
                node.declarations.length === 1
              ) {
                return sourceCode.getTokenBefore(
                  node.declarations[0].init,
                  (t) => t.value === "=",
                );
              }
              if (
                node.type === "ExpressionStatement" &&
                node.expression.type === "AssignmentExpression"
              ) {
                return sourceCode.getTokenBefore(
                  node.expression.right,
                  (t) => t.value === "=",
                );
              }
              return null;
            });
            group = [];
          };

          for (const stmt of body) {
            const isAlignable =
              stmt.type === "ImportDeclaration" ||
              (stmt.type === "VariableDeclaration" &&
                stmt.declarations[0]?.init) ||
              (stmt.type === "ExpressionStatement" &&
                stmt.expression.type === "AssignmentExpression");

            if (isAlignable && stmt.loc.start.line === lastLine + 1) {
              group.push(stmt);
            } else {
              flush();
              if (isAlignable) group.push(stmt);
            }
            lastLine = stmt.loc.end.line;
          }
          flush();
        }

        return {
          Program(node) {
            processBody(node.body);
          },
          BlockStatement(node) {
            processBody(node.body);
          },
        };
      },
    },
  },
};

export default [
  ...pluginVue.configs["flat/recommended"],
  {
    plugins: {
      "@stylistic": stylistic,
      "custom-align": alignStatementsPlugin,
    },
    rules: {
      // Disable camelCase & prop/attribute naming warnings
      camelcase: "off",
      "vue/prop-name-casing": "off",
      "vue/attribute-hyphenation": "off",
      "vue/custom-event-name-casing": "off",
      "vue/multi-word-component-names": "off",

      // Disable prop type / any type warnings
      "vue/require-prop-types": "off",
      "vue/require-default-prop": "off",

      // 1. Each HTML attribute on a new line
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
          singleline: "below",
          multiline: "below",
        },
      ],

      // 2. Align object key-values in columns
      "@stylistic/key-spacing": [
        "error",
        {
          align: "value",
        },
      ],

      // 3. Preserve spaces added by alignment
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

      // 4. Align consecutive `=` assignments and `import ... from`
      "custom-align/align-assignments-and-imports": "error",
    },
  },
];
