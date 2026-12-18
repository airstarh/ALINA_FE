import {fileURLToPath, URL}    from "node:url";
import fs                      from "node:fs";
import path                    from "node:path";
import {defineConfig, loadEnv} from "vite";
import vue                     from "@vitejs/plugin-vue";

const projectDirectory = fileURLToPath(new URL(".", import.meta.url));

/**
 * @param {boolean} isCustomMode
 * @param {string} mode
 * @param {string} outputDirectory
 */
const normalizeHtmlOutputName = (isCustomMode, mode, outputDirectory) => ({
  name: "normalize-html-output-name",
  configureServer(server)
  {
    if (!isCustomMode) return;
    const base = server.config.base;
    server.middlewares.use((req, res, next) =>
    {
      const [pathname] = req.url.split("?");

      if (pathname === base || pathname === base + "index.html")
      {
        req.url = base + `index.${mode}.html` + req.url.slice(pathname.length);
      }

      next();
    });
  },

  closeBundle() 
  {
    if (!isCustomMode) return;
    const modeHtml  = path.resolve(outputDirectory, `index.${mode}.html`);
    const indexHtml = path.resolve(outputDirectory, "index.html");

    if (fs.existsSync(modeHtml)) fs.renameSync(modeHtml, indexHtml);
  },
});

export default defineConfig(({command, mode}) => 
{
  const env             = loadEnv(mode, process.cwd());
  const assetBase       = env.VITE_APP_PUBLIC_PATH || "/apps/vue/";
  const isDevServer     = command === "serve";
  const assetOrigin     = env.VITE_APP_ALINA_DEV_BACKEND_ORIGIN || env.VITE_APP_ALINA_DOMAIN;
  const backendProxy    = assetOrigin && {
    target:       assetOrigin,
    changeOrigin: true,
    secure:       new URL(assetOrigin).hostname !== "zero.home",
  };
  const outputDirectory = env.VITE_APP_ALINA_DIST
    ? path.resolve(env.VITE_APP_ALINA_DIST)
    : path.resolve(projectDirectory, "dist");
  const isCustomMode    = !["development", "production"].includes(mode);
  const htmlInput       = isCustomMode ? `index.${mode}.html` : "index.html";

  // Only these settings may reach the browser. DIST stays in Node.
  const browserKeys = [
    "VITE_APP_ALINA_FOLDER",
    "VITE_APP_ALINA_DOMAIN",
    "VITE_APP_ALINA_DOMAIN_CDN",
    "VITE_APP_ALINA_TITLE",
    "VITE_APP_ALINA_NAME",
    "VITE_APP_ALINA_NAME_SHORT",
    "VITE_APP_ALINA_NAME_DESCRIPTION",
    "VITE_APP_ALINA_API_KEY_YANDEX",
    "VITE_APP_ALINA_MENU_TOOL",
    "VITE_APP_ALINA_MENU_REGISTRATION",
  ];

  if (isDevServer) browserKeys.push("VITE_APP_ALINA_DEV_BACKEND_ORIGIN");

  return {
    envPrefix:    [],
    define:       Object.fromEntries(browserKeys.map(key => [`import.meta.env.${key}`, JSON.stringify(env[key] ?? "")])),
    base:         isDevServer ? assetBase : "/",
    experimental: isDevServer ? undefined : {
      renderBuiltUrl(filename) 
      {
        return `${assetBase}${filename}`;
      },
    },

    publicDir: false,
    plugins:   [vue(), normalizeHtmlOutputName(isCustomMode, mode, outputDirectory)],
    build:     {
      outDir:          outputDirectory,
      emptyOutDir:     true,
      sourcemap:       mode === "development",
      rolldownOptions: {
        input:  path.resolve(projectDirectory, htmlInput),
        output: {
          // Nginx protects path prefixes such as /run; dependency-derived
          // names like runtime-core.* therefore cannot safely become URLs.
          chunkFileNames: "[hash].js",
          entryFileNames: "[name].[hash].js",
          assetFileNames: "[name].[hash].[ext]",
        },
      },
    },

    server: {
      host:  "0.0.0.0",
      port:  8082,
      https: {
        key:  fs.readFileSync(path.resolve(projectDirectory, "cert/030.byrobot.privkey.pem")),
        cert: fs.readFileSync(path.resolve(projectDirectory, "cert/040.byrobot.fullchain.pem")),
      },

      // Site resources live at the consumer root, outside the SPA base.
      proxy: backendProxy ? {
        "^/(?:AlinaConfigurator/index$|uploads/|kiss/|(?:favicon[.](?:ico|svg)|manifest[.]json|noimage[.]png|robots[.]txt)(?:[?]|$))": backendProxy,

        // AjaxAlina calls consumer controllers directly, without an /api prefix.
        "^/[^?]*[?](?:[^&]*&)*isAjax=1(?:&|$)": backendProxy,
      } : undefined,
      headers: {
        "Access-Control-Allow-Origin":  "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
        "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization",
      },
    },

    resolve: {
      // Preserve the existing extensionless Vue SFC imports used throughout the app.
      extensions: [".mjs", ".js", ".mts", ".ts", ".jsx", ".tsx", ".json", ".vue"],
      alias:      {
        "@":           fileURLToPath(new URL("./src", import.meta.url)),
        "@components": fileURLToPath(new URL("./src/components", import.meta.url)),
      },
    },
  };
});
