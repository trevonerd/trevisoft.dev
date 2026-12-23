import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { runnerImport } from "vite";
import { defineConfig } from "vitest/config";
import { projectDirectory, publishHomepage } from "./src/build/homepage.ts";
import { getThemeBootstrapScript } from "./src/lib/theme.ts";

export default defineConfig({
  build: { rolldownOptions: { input: ["index.html", "animations/index.html"] } },
  plugins: [
    react(),
    {
      name: "trevisoft-theme-bootstrap",
      transformIndexHtml: {
        order: "pre",
        handler: () => [
          {
            tag: "script",
            children: getThemeBootstrapScript(),
            injectTo: "head-prepend",
          },
        ],
      },
    },
    {
      name: "trevisoft-prerender",
      apply: "build",
      buildStart() {
        this.emitFile({ type: "asset", fileName: "llms.txt", source: projectDirectory() });
      },
      async transformIndexHtml(html, context) {
        if (context.path !== "/index.html") return html;
        const {
          module: { App },
        } = await runnerImport<typeof import("./src/App.tsx")>("/src/App.tsx", {
          configFile: false,
          plugins: [react()],
        });

        return publishHomepage(html, renderToString(createElement(App)));
      },
    },
  ],
  test: {
    environment: "jsdom",
    setupFiles: "./vitest.setup.ts",
    globals: true,
  },
});
