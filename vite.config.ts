import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { paths } from "./src/router/paths";

function staticRoutePages(): Plugin {
  return {
    name: "static-route-pages",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const index = bundle["index.html"];
        if (index?.type !== "asset") this.error("The static route pages need the built index.html.");

        for (const path of Object.values(paths)) {
          if (path === paths.home) continue;
          this.emitFile({ type: "asset", fileName: `${path.slice(1)}/index.html`, source: index.source });
        }
        this.emitFile({ type: "asset", fileName: "404.html", source: index.source });
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), staticRoutePages()],
});
