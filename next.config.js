/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  env: {
    // endereço do Controle de Entregas (botão no topo). Pode trocar pela variável URL_CONTROLE na Netlify.
    NEXT_PUBLIC_URL_CONTROLE: (process.env.NEXT_PUBLIC_URL_CONTROLE || process.env.URL_CONTROLE || "https://controle-entregas-dellys.netlify.app").trim(),
    NEXT_PUBLIC_URL_DEVOLUCOES: (process.env.NEXT_PUBLIC_URL_DEVOLUCOES || process.env.URL_DEVOLUCOES || "https://devolucoes-dellys.netlify.app").trim(),
  },
};
