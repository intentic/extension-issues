import { defineConfig } from "vite";

/* As in vite.config.ts: only the contract modules the code imports are kept. */
const SIDE_EFFECT_FREE = /[\\/]node_modules[\\/]@intentic[\\/](?:sandbox-contract|base|constants)[\\/]/;

/* The backend bundle: dist/server.js, the manifest's `server` entry. Nothing but node builtins is provided at runtime, so
   everything it imports (zod with the schemas) is bundled in. Runs after the UI build, which empties dist/. */
export default defineConfig({
    build: {
        ssr: "src/server/server.ts",
        outDir: "dist",
        emptyOutDir: false,
        target: "node22",
        rollupOptions: {
            treeshake: { moduleSideEffects: (id: string) => (SIDE_EFFECT_FREE.test(id) ? false : undefined) },
            output: { entryFileNames: "server.js" },
        },
    },
    ssr: { noExternal: true },
    // One zod: @intentic/sandbox-contract pins its own, and where that is not this lockfile's the bundle would carry both.
    resolve: { dedupe: ["zod"] },
});
