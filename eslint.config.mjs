// npm install -D eslint eslint-plugin-vue @stylistic/eslint-plugin

// @ts-nocheck
import pluginVue     from "eslint-plugin-vue";
import stylistic     from "@stylistic/eslint-plugin";
import unusedImports from "eslint-plugin-unused-imports";

// Promote ESLint's removal suggestion only for declarations safe to discard.
function canDiscard(node)
{
  if (!node) return true;

  switch (node.type)
  {
    case "Literal":
    case "FunctionExpression":
    case "ArrowFunctionExpression":
      return true;
    case "ArrayExpression":
      return node.elements.every(canDiscard);
    case "ObjectExpression":
      return node.properties.every(prop => prop.type === "Property" && !prop.computed && canDiscard(prop.value));
    case "CallExpression":
    {
      const {callee, arguments: args} = node;

      // A lazy Vite glob creates loaders without executing the modules.
      return callee.type === "MemberExpression" && !callee.computed &&
        callee.object.type === "MetaProperty" && callee.object.meta.name === "import" &&
        callee.property.name === "glob" && args.length === 1 && canDiscard(args[0]);
    }

    default:
      return false;
  }
}

const unusedVars        = unusedImports.rules["no-unused-vars"];
const unusedVarsWithFix = {
  ...unusedVars,
  create(context)
  {
    return unusedVars.create(Object.create(context, {
      report: {
        value(problem)
        {
          const id          = problem.node;
          const declaration = id?.parent;
          const suggestion  = problem.suggest?.find(item => item.messageId === "removeVar");

          if (suggestion && declaration?.type === "VariableDeclarator" && declaration.id === id &&
            ["Program", "BlockStatement", "SwitchCase"].includes(declaration.parent.parent.type) &&
            canDiscard(declaration.init))
          {
            const [variable] = context.sourceCode.getDeclaredVariables(declaration);

            if (variable?.defs.length === 1 && variable.references.every(ref => ref.init))
            {
              return context.report({...problem, fix: suggestion.fix});
            }
          }

          context.report(problem);
        },
      },
    }));
  },
};

const alignStatementsPlugin = {
  rules: {
    "align-assignments-and-imports": {
      meta: {
        type:    "layout",
        fixable: "whitespace",
        schema:  [],
      },

      create(context)
      {
        const sourceCode = context.sourceCode ?? context.getSourceCode();
        const eol        = sourceCode.text.includes("\r\n") ? "\r\n" : "\n";

        function alignGroup(nodes, getTargetToken)
        {
          if (nodes.length < 2) return;

          const items = nodes
            .map((node) =>
            {
              const token = getTargetToken(node);

              if (!token) return null;
              const prev = sourceCode.getTokenBefore(token);

              if (!prev) return null;

              return {
                token,
                prev,
                indent:     node.loc.start.column,
                prevEndCol: prev.loc.end.column,
                minEnd:     prev.loc.end.column + 1,
              };
            })
            .filter(Boolean);

          if (items.length < 2) return;

          // Group by indentation so different blocks don't pull each other to a single column.
          const byIndent = new Map();

          for (const item of items)
          {
            if (!byIndent.has(item.indent)) byIndent.set(item.indent, []);
            byIndent.get(item.indent).push(item);
          }

          for (const group of byIndent.values())
          {
            if (group.length < 2) continue;
            const targetCol = Math.max(...group.map((i) => i.minEnd));

            for (const { token, prev, prevEndCol } of group)
            {
              const currentSpaces = token.loc.start.column - prevEndCol;
              const neededSpaces  = targetCol - prevEndCol;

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
        }

        function insertBlankLineBeforeNode(node, message)
        {
          const leadingComments = sourceCode.getCommentsBefore(node);
          const targetNode      = leadingComments.length > 0 ? leadingComments[0] : node;
          const prevToken       = sourceCode.getTokenBefore(targetNode, { includeComments: true });

          if (!prevToken) return;

          if (targetNode.loc.start.line - prevToken.loc.end.line === 1)
          {
            context.report({
              node,
              message,
              fix(fixer)
              {
                return fixer.insertTextAfter(prevToken, eol);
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

              if (node.type === "VariableDeclaration" && node.declarations.length === 1 && node.declarations[0].init)
              {
                return sourceCode.getTokenBefore(
                  node.declarations[0].init,
                  { filter: (t) => t.value === "=" },
                );
              }

              if (node.type === "ExpressionStatement" && node.expression.type === "AssignmentExpression")
              {
                return sourceCode.getTokenBefore(
                  node.expression.right,
                  { filter: (t) => t.value === "=" },
                );
              }

              return null;
            });
            group = [];
          };

          for (let i = 0; i < body.length; i++)
          {
            const stmt = body[i];

            if (i > 0 && stmt.type === "IfStatement")
            {
              insertBlankLineBeforeNode(stmt, "Add blank line before if");
            }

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

        const scriptVisitor = {
          Program(node) { processBody(node.body); },

          BlockStatement(node) { processBody(node.body); },

          ObjectExpression(node)
          {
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
            const lines     = sourceCode.lines;
            let emptyRun    = 0;
            let runStartIdx = -1;

            const collapseRun = (runEndIdx) =>
            {
              if (emptyRun <= 1) return;

              const start         = runStartIdx;
              const end           = runEndIdx;
              const atEof         = end >= sourceCode.text.length;
              const reportLocLine = atEof
                ? lines.length
                : sourceCode.getLocFromIndex(end).line;

              context.report({
                node,
                loc: { line: reportLocLine, column: 0 },

                message: "Maximum 1 empty line allowed",
                fix(fixer)
                {
                  // Keep one EOL: collapse the run down to a single newline.
                  return fixer.replaceTextRange([start, end], eol);
                },
              });
            };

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
                  collapseRun(runEndIdx);
                }

                emptyRun = 0;
              }
            }

            // Trailing blank lines at EOF.
            if (emptyRun > 1)
            {
              collapseRun(sourceCode.text.length);
            }
          },
        };

        // Safe HTML attribute line-breaker: preserves attribute strings/quotes 100% untouched
        const templateVisitor = {
          VStartTag(node)
          {
            const attrs = node.attributes;

            if (!attrs || attrs.length === 0) return;

            // Keep compact opening tags on one line.
            const startTagText = sourceCode.text.slice(node.range[0], node.range[1]);

            if (startTagText.length < 50) return;

            const tagIndent  = " ".repeat(node.loc.start.column);
            const attrIndent = tagIndent + "  ";

            // In vue-eslint-parser, getFirstToken(VStartTag) is the "<" token.
            // The tag name lives on the parent VElement as `rawName` and exactly matches
            // the source text (handles b-button, router-link, svg:circle, etc.).
            const ltToken   = sourceCode.getFirstToken(node);
            const rawName   = node.parent?.rawName;
            const nameStart = ltToken ? ltToken.range[1] : node.range[0] + 1;

            // End of the tag-name token (where the first attribute may begin).
            const nameEnd = rawName
              ? nameStart + rawName.length
              : (sourceCode.getTokenAfter(ltToken, (t) => t.type === "Punctuator" && t.value === ">")?.range[0] ?? nameStart);

            // Line where the tag name ends — first attribute on the same line triggers a break.
            const nameEndLine = rawName
              ? node.loc.start.line + (rawName.split("\n").length - 1)
              : (ltToken ? ltToken.loc.end.line : node.loc.start.line);

            for (let i = 0; i < attrs.length; i++)
            {
              const attr     = attrs[i];
              const prevEnd  = i === 0 ? nameEnd : attrs[i - 1].range[1];
              const prevLine = i === 0 ? nameEndLine : attrs[i - 1].loc.end.line;

              if (attr.loc.start.line === prevLine)
              {
                context.report({
                  node:    attr,
                  message: "Place HTML attribute on a new line",
                  fix(fixer)
                  {
                    return fixer.replaceTextRange(
                      [prevEnd, attr.range[0]],
                      `${eol}${attrIndent}`,
                    );
                  },
                });
              }
            }
          },
        };

        if (sourceCode.parserServices?.defineTemplateBodyVisitor)
        {
          return sourceCode.parserServices.defineTemplateBodyVisitor(templateVisitor, scriptVisitor);
        }

        return scriptVisitor;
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
      "@stylistic":     stylistic,
      "custom-align":   alignStatementsPlugin,
      "unused-imports": unusedImports,
      "alina":          {rules: {"no-unused-vars": unusedVarsWithFix}},
    },

    rules: {
      "camelcase":                        "off",
      "vue/prop-name-casing":             "off",
      "vue/attribute-hyphenation":        "off",
      "vue/custom-event-name-casing":     "off",
      "vue/require-prop-types":           "off",
      "vue/require-default-prop":         "off",
      "vue/multi-word-component-names":   "off",
      "vue/no-mutating-props":            ["error", { shallowOnly: true }],
      "vue/no-v-html":                    "off",
      "unused-imports/no-unused-imports": "error",
      "alina/no-unused-vars":             ["error", {args: "none", caughtErrors: "none"}],

      "@stylistic/indent": ["error", 2, { SwitchCase: 1 }],
      "vue/script-indent": "off",

      // Indents HTML tags, closing tags, closing `>` brackets, and `{{ }}` content cleanly
      "vue/html-indent": [
        "error",
        2,
        {
          attribute:                 1,
          baseIndent:                1,
          closeBracket:              0,
          alignAttributesVertically: false,
        },
      ],
      "vue/html-closing-bracket-newline": [
        "error",
        {
          singleline: "never",
          multiline:  "always",
        },
      ],

      "vue/html-self-closing": [
        "error",
        {
          html: {
            void:      "always",
            normal:    "never",
            component: "always",
          },

          svg:  "always",
          math: "always",
        },
      ],

      // Preserve template strings and quotes untouched; custom-align wraps attributes safely
      "vue/html-quotes":               "off",
      "vue/max-attributes-per-line":   "off",
      "vue/first-attribute-linebreak": "off",

      "@stylistic/brace-style": ["error", "allman", { allowSingleLine: true }],

      "@stylistic/key-spacing": [
        "error",
        {
          align: "value",
        },
      ],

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
  {
    files: ["**/*.vue"],
    rules: {
      "@stylistic/indent": "off",
      "vue/script-indent": ["error", 2, { baseIndent: 0, switchCase: 1 }],
    },
  },
];
