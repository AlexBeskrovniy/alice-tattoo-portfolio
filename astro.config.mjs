// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    devToolbar: {
        enabled: false
    },
    fonts: [
        {
            name: "Cormorant",
            cssVariable: "--font-cormorant",
            provider: fontProviders.fontsource(),
            weights: [400, 600, 700],
            styles: ["normal", "italic"],
            subsets: ["latin", "cyrillic"],
            fallbacks: ["Georgia", "serif"]
        },
        {
            name: "Manrope",
            cssVariable: "--font-manrope",
            provider: fontProviders.fontsource(),
            weights: [300, 400, 500, 600, 700],
            styles: ["normal"],
            subsets: ["latin", "cyrillic"],
            fallbacks: ["-apple-system", "BlinkMacSystemFont", "sans-serif"]
        },
        {
            name: "JetBrains Mono",
            cssVariable: "--font-jetbrains",
            provider: fontProviders.fontsource(),
            weights: [400, 500],
            styles: ["normal"],
            subsets: ["latin", "cyrillic"],
            fallbacks: ["monospace"]
        }
    ]
});

