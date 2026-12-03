# BragaBan — Living Portrait (protótipo)
React + TypeScript + Vite + Tailwind + Framer Motion + WebGL nativo (Three.js não foi necessário nesta fase).

```
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ (estático, base './')
```
**Deploy (cPanel/FTP):** envie o conteúdo de `dist/` (ou `bragaban-living-portrait.zip`) para `public_html`, incluindo o `.htaccess` (mostrar arquivos ocultos).

## Pendências (nada fingido)
- Assets de portfólio reais (marquee e projetos mostram placeholders identificados).
- Contatos verificados: preencher `src/config.ts` (e-mail, WhatsApp, Instagram). Enquanto vazio, o CTA aponta para `#contato`.
- Logo BB oficial (purple→cyan): não recebida; a nav/rodapé usam um "BB" tipográfico provisório.
- Expressões faltantes: ver `ASSET_GAP_REPORT.md`. Motor: `PORTRAIT_ENGINE.md`. Testes: `TEST_REPORT.md`.
