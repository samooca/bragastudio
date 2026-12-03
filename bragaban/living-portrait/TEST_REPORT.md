# Relatório de testes
Chromium headless (SwiftShader, WebGL por software) via Playwright, build de produção em `vite preview`.
- Viewports 360×800, 390×844, 430×932, 768×1024, 1024×768, 1440×900, 1920×1080: **0 px de overflow horizontal, 0 erros de console, 0 requisições quebradas** (exceto Google Fonts, bloqueado no ambiente; cai para sans-serif).
- Verificado visualmente (1440): hero, hover do nariz → vesga, arrasto → deformação, retorno ao neutro após soltar, serviços, projetos empilhados, marquee.
- Bug encontrado e corrigido: hover do nariz disparava durante o arrasto e prendia a expressão.
- **Não testado:** landscape mobile, toque real, dispositivos reais, FPS, Lighthouse (nenhuma meta de desempenho foi medida), Kanit carregando (fonte externa bloqueada aqui).
Screenshots em `docs/screenshots/`.
