# Motor do retrato

- `PortraitEngine.ts`: WebGL cru. Malha 14×14 deformável, textura pré-multiplicada, crossfade ≤70 ms entre imagens alinhadas, física de mola com passo fixo 1/240 s, limite de amplitude (0,16), restrição de espaçamento mínimo entre vizinhos (anti-dobra), DPR ≤ 2, loop só roda quando há movimento, pausa fora da tela (IntersectionObserver), `dispose()` libera texturas, buffers, programa e contexto.
- `stateMachine.ts`: prioridade drag > click > CTA > hover > idle > neutro. Só mapeia estados com asset real.
- `zones.ts`: 9 zonas normalizadas + hit test por alpha (máscara 256×256).
- `LivingPortrait.tsx`: Pointer Events, `touch-action: pan-y` (rolagem vertical preservada), tratamento de `pointercancel`/`lostpointercapture`, inclinação da cabeça por transform (≤5°), fallback para `<img>` sem WebGL ou com `prefers-reduced-motion`.

## Implementado
Neutro↔vesga, hover do nariz (80 ms), clique no nariz/bochechas, arrasto com deformação elástica, inclinação para o cursor, alpha hit test, fallback.
## NÃO implementado (sem assets)
Acordar, piscar, olhar por 16 direções, olhar para baixo ao rolar, sorriso no CTA, irritação progressiva, idle, reações de testa/olhos/queixo/cabelo (cabelo/testa/olhos/queixo só recebem um impulso físico na malha), orientação do dispositivo.
## Fase B (GLB com morph targets)
Não iniciada. A arquitetura mantém o motor isolado em `src/portrait/` para troca futura.
