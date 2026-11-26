import { defineConfig } from "vite";

/* The backend bundle: dist/server.js, the manifest's `server` entry. Nothing but node builtins is provided at runtime, so
   everything it imports (zod with the schemas) is bundled in. Runs after the UI build, which empties dist/. */
export default defineConfig({
    build: {
        ssr: "src/server/server.ts",
        outDir: "dist",
        emptyOutDir: false,
        target: "node22",
        rollupOptions: { output: { entryFileNames: "server.js" } },
    },
    ssr: { noExternal: true },
});
