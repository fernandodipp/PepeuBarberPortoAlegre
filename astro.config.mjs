// @ts-check
// O endereço do site fica em src/conteudo/site.ts (prestador.urlSite), não aqui:
// assim trocar de cliente mexe num arquivo só.
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Subpasta do GitHub Pages (fernandodipp.github.io/PepeuBarberPortoAlegre). Vem da ação de publicação;
  // no preview local fica "/". Com domínio próprio, basta não definir BASE_PATH.
  base: process.env.BASE_PATH || "/",
  trailingSlash: "ignore",
  vite: {
    plugins: [tailwindcss()],
    // O Three.js + SVGLoader (cena-3d, logo 3D) tem ~610 kB sem compressão (~154 kB gzip), mas só é
    // baixado por import() quando a hero centralizada tem marca.logo.tresD e há WebGL.
    // Por isso o limite do aviso sobe para 650 kB.
    build: { chunkSizeWarningLimit: 650 },
  },
});
