import {text}                  from "node:stream/consumers";
import https                   from "node:https";
import http                    from "node:http";
import {fileURLToPath, URL}    from "node:url";
import fs                      from "node:fs";
import path                    from "node:path";
import {defineConfig, loadEnv} from "vite";
import vue                     from "@vitejs/plugin-vue";

const projectDirectory = fileURLToPath(new URL(".", import.meta.url));

function alinaCss(origin)
{
  return {
    name:  "alina-css",
    apply: "serve",
    async transformIndexHtml(html)
    {
      const marker = "<!--PHP_REPLACE_CSS-->";

      if (!html.includes(marker)) return html;

      if (!origin) throw new Error("Set VITE_APP_ALINA_DEV_BACKEND_ORIGIN to load ALINA stylesheets.");

      const url      = new URL("/AlinaConfigurator/css", origin);
      const client   = url.protocol === "https:" ? https : http;
      const response = await new Promise((resolve, reject) =>
      {
        client.get(url, {
          rejectUnauthorized: url.hostname !== "zero.home",
          signal:             AbortSignal.timeout(10000),
        }, resolve).on("error", reject);
      });
      const links    = await text(response);

      if (response.statusCode !== 200 || !links.trim().startsWith('<link rel="stylesheet"'))
      {
        throw new Error(`Invalid CSS response from ${url} (HTTP ${response.statusCode})`);
      }

      return html.replace(marker, () => links);
    },
  };
}

export default defineConfig(({command, mode}) => 
{
  const env             = loadEnv(mode, process.cwd());
  const assetBase       = env.VITE_APP_PUBLIC_PATH || "/apps/vue/";
  const isDevServer     = command === "serve";
  const assetOrigin     = env.VITE_APP_ALINA_DEV_BACKEND_ORIGIN;
  const spaPath         = assetBase.replace(/\/$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const backendProxy    = assetOrigin && {
    target:       assetOrigin,
    changeOrigin: true,
    ws:           true,
    secure:       new URL(assetOrigin).hostname !== "zero.home",
  };
  const outputDirectory = env.VITE_APP_ALINA_DIST
    ? path.resolve(env.VITE_APP_ALINA_DIST)
    : path.resolve(projectDirectory, "dist");

  return {
    envPrefix:    isDevServer ? ["VITE_APP_ALINA_DEV_BACKEND_ORIGIN"] : [],
    base:         isDevServer ? assetBase : "/",
    experimental: isDevServer ? undefined : {
      renderBuiltUrl(filename) 
      {
        return `${assetBase}${filename}`;
      },
    },

    publicDir: false,
    plugins:   [vue(), alinaCss(assetOrigin)],
    build:     {
      outDir:          outputDirectory,
      emptyOutDir:     true,
      sourcemap:       mode === "development",
      rolldownOptions: {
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

      // Keep the SPA and Vite's root redirects local. ALINA handles other HTTP and WebSocket paths.
      proxy: backendProxy ? {
        [`^(?!${spaPath}(?:/|[?]|$)|/(?:index[.]html)?(?:[?]|$))/`]: backendProxy,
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
