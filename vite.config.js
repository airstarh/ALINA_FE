import {fileURLToPath, URL}    from "node:url";
import fs                      from "node:fs";
import path                    from "node:path";
import {defineConfig, loadEnv} from "vite";
import vue                     from "@vitejs/plugin-vue";

const projectDirectory = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({command, mode}) => 
{
  const env             = loadEnv(mode, process.cwd());
  const assetBase       = env.VITE_APP_PUBLIC_PATH || "/apps/vue/";
  const isDevServer     = command === "serve";
  const assetOrigin     = env.VITE_APP_ALINA_DEV_BACKEND_ORIGIN;
  const backendProxy    = assetOrigin && {
    target:       assetOrigin,
    changeOrigin: true,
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
    plugins:   [vue()],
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
