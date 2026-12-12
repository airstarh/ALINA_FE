// @ts-nocheck
import pluginVue from "eslint-plugin-vue";
import stylistic from "@stylistic/eslint-plugin";

const alignStatementsPlugin = {
  rules: {
    "align-assignments-and-imports": {
      meta: { fixable: "whitespace" },

      create(context)
{
        const sourceCode = context.sourceCode ?? context.getSourceCode();

        function alignGroup(nodes, getTargetToken)
{
          if (nodes.length < 2) return;
          const items = nodes
            .map((node) =>
{
              const token = getTargetToken(node);

              if (!token) return null;
              const prev = sourceCode.getTokenBefore(token);
              return { token, prev, minEnd: prev.loc.end.column + 1 };
            })
            .filter(Boolean);

          if (items.length < 2) return;
          const targetCol = Math.max(...items.map((i) => i.minEnd));

          for (const { token, prev } of items)
{
            const currentSpaces = token.loc.start.column - prev.loc.end.column;
            const neededSpaces  = targetCol - prev.loc.end.column;

            if (currentSpaces !== neededSpaces)
{
              context.report({
                node:    token,
                message: "Align operator/keyword",
                fix(fixer)
{
                  return fixer.replaceTextRange(
                    [prev.range[1], token.range[0]],
                    " ".repeat(neededSpaces),
                  );
                },
              });
            }
          }
        }

        function insertBlankLineBeforeNode(node, message)
{
          const leadingComments = sourceCode.getCommentsBefore(node);
          const targetNode      = leadingComments.length > 0 ? leadingComments[0] : node;
          const prevToken       = sourceCode.getTokenBefore(targetNode, { includeComments: true });

          if (!prevToken) return;

          // Only insert if there is currently 0 empty lines between prevToken and targetNode
          if (targetNode.loc.start.line - prevToken.loc.end.line === 1)
{
            context.report({
              node,
              message,
              fix(fixer)
{
                return fixer.insertTextAfter(prevToken, "\n");
              },
            });
          }
        }

        function processBody(body)
{
          let group    = [];
          let lastLine = -2;

          const flush = () =>
{
            alignGroup(group, (node) =>
{
              if (node.type === "ImportDeclaration")
{
                return sourceCode.getTokens(node).find((t) => t.value === "from");
              }

              if (node.type === "VariableDeclaration" && node.declarations.length === 1)
{
                return sourceCode.getTokenBefore(node.declarations[0].init, (t) => t.value === "=");
              }

              if (node.type === "ExpressionStatement" && node.expression.type === "AssignmentExpression")
{
                return sourceCode.getTokenBefore(node.expression.right, (t) => t.value === "=");
              }

              return null;
            });
            group = [];
          };

          for (let i = 0; i < body.length; i++)
{
            const stmt = body[i];

            // 1. Blank line BEFORE `if` (unless it is the 1st statement after `{`)
            if (i > 0 && stmt.type === "IfStatement")
{
              insertBlankLineBeforeNode(stmt, "Add blank line before if");
            }

            // 2. Blank line AFTER `}` block statements (unless followed by `}` or `if` handled above)
            if (i < body.length - 1 && sourceCode.getLastToken(stmt)?.value === "}")
{
              const nextStmt = body[i + 1];

              if (nextStmt.type !== "IfStatement")
{
                insertBlankLineBeforeNode(nextStmt, "Add blank line after }");
              }
            }

            const isAlignable =
              stmt.type === "ImportDeclaration" ||
              (stmt.type === "VariableDeclaration" && stmt.declarations[0]?.init) ||
              (stmt.type === "ExpressionStatement" && stmt.expression.type === "AssignmentExpression");

            if (isAlignable && stmt.loc.start.line === lastLine + 1)
{
              group.push(stmt);
            }
 else
{
              flush();

              if (isAlignable) group.push(stmt);
            }

            lastLine = stmt.loc.end.line;
          }

          flush();
        }

        return {
          Program(node) { processBody(node.body); },

          BlockStatement(node) { processBody(node.body); },

          ObjectExpression(node)
{
            // Blank line after `},` methods/objects inside an object (when not last before `}`)
            const props = node.properties;
            for (let i = 0; i < props.length - 1; i++)
{
              const prop = props[i];

              if (sourceCode.getLastToken(prop)?.value === "}")
{
                insertBlankLineBeforeNode(props[i + 1], "Add blank line after }");
              }
            }
          },

          "Program:exit"(node)
{
            // Collapse 2+ empty lines down to max 1 empty line safely using line ranges
            const lines     = sourceCode.lines;
            let emptyRun    = 0;
            let runStartIdx = -1;

            for (let i = 0; i < lines.length; i++)
{
              if (lines[i].trim() === "")
{
                if (emptyRun === 0)
{
                  runStartIdx = sourceCode.getIndexFromLoc({ line: i + 1, column: 0 });
                }

                emptyRun++;
              }
 else
{
                if (emptyRun > 1)
{
                  const runEndIdx = sourceCode.getIndexFromLoc({ line: i + 1, column: 0 });
                  context.report({
                    node,
                    loc: { line: i + 1, column: 0 },

                    message: "Maximum 1 empty line allowed",
                    fix(fixer)
{
                      return fixer.replaceTextRange([runStartIdx, runEndIdx], "\n");
                    },
                  });
                }

                emptyRun = 0;
              }
            }
          },
        };
      },
    },
  },
};

export default [
  ...pluginVue.configs["flat/recommended"],
  {
    files:           ["**/*.{js,mjs,cjs,vue}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType:  "module",
    },

    plugins: {
      "@stylistic":   stylistic,
      "custom-align": alignStatementsPlugin,
    },

    rules: {
      "camelcase":                      "off",
      "vue/prop-name-casing":           "off",
      "vue/attribute-hyphenation":      "off",
      "vue/custom-event-name-casing":   "off",
      "vue/require-prop-types":         "off",
      "vue/require-default-prop":       "off",
      "vue/multi-word-component-names": "off",

      // Indentation (2 spaces)
      "@stylistic/indent": "off",
      "vue/script-indent": ["error", 2, { baseIndent: 0, switchCase: 1 }],
      "vue/html-indent":   ["error", 2],

      // Allman brace style: `{` on a new line for functions, methods, `if`, etc.
      "@stylistic/brace-style": ["error", "allman", { allowSingleLine: true }],

      // Each HTML attribute on a new line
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
          multiline:  "below",
        },
      ],

      // Align object key-values in columns
      "@stylistic/key-spacing": [
        "error",
        {
          align: "value",
        },
      ],

      // Preserve alignment spaces
      "@stylistic/no-multi-spaces": [
        "error",
        {
          exceptions: {
            VariableDeclarator:   true,
            AssignmentExpression: true,
            ImportDeclaration:    true,
            Property:             true,
          },
        },
      ],

      "custom-align/align-assignments-and-imports": "error",
    },
  },
];
