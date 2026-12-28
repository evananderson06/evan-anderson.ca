import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import gallery from "./gallery-plugin.ts";
import substack from "./substack-plugin.ts";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] }),
        tailwindcss(),
        gallery(),
        substack(),
    ],
    resolve: {
        alias: {
            "@components": fileURLToPath(
                new URL("./components", import.meta.url)
            ),
            "@utils": fileURLToPath(new URL("./utils", import.meta.url)),
        },
    },
});
