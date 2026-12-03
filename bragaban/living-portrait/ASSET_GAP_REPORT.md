# Relatório de lacunas de assets do retrato

Assets recebidos (2): `base/neutral.webp` (1254×1254, RGBA) e `expressions/cross-eyed.webp` (1254×1254, RGBA, mesma câmera/escala).
A pasta local `C:\IA-LAB\projects\BragaStudio\soon` **não é acessível** a partir da sessão em nuvem; nada dela foi usado.

| Estado | Status |
|---|---|
| Neutro | ✅ disponível |
| Vesga / confuso (cross-eyed) | ✅ disponível (hover no nariz, clique no nariz/bochechas, puxão forte) |
| Olho semicerrado, fechado, blink | ❌ ausente → sem "acordar", sem piscar |
| Olhar em 16 direções | ❌ ausente → sem seguir o cursor com os olhos (só inclinação da cabeça) |
| Sorriso, risada, surpresa, raiva, suspeita, tristeza, nojo, medo, dor | ❌ ausente |
| Sorriso sarcástico, piscadinha E/D, língua, bocejo, tonto, sonolento | ❌ ausente |
| Sequências idle | ❌ ausente → idle não implementado |

Para cada estado novo: gerar PNG/WebP RGBA 1254×1254 pixel-alinhado ao neutro, salvar na subpasta indicada em `public/assets/portrait/`, registrar em `src/portrait/manifest.ts` e mapear em `stateMachine.ts`.
