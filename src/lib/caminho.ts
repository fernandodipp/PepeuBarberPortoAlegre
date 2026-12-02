// Monta caminhos internos respeitando a subpasta do site.
// No preview local a base é "/"; no GitHub Pages é "/PepeuBarberPortoAlegre" (variável BASE_PATH no build).
// Use sempre caminho("/arquivo") em vez de "/arquivo" para links e arquivos da pasta public/.
export const caminho = (p: string): string => import.meta.env.BASE_URL.replace(/\/$/, "") + p;
