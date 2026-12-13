# RALLY ISLAND — V2
Rali arcade em HTML5 Canvas (JavaScript puro, sem dependências nem build). Só funciona na horizontal.

## Jogar
Abra `index.html` (funciona em `file://`) ou rode `python3 -m http.server 8000` e acesse http://localhost:8000
Publicar: envie a pasta ao GitHub e use *Settings → Pages → GitHub Actions* (workflow em `.github/workflows/deploy.yml`).

## Controles
W/↑ acelera · S/↓ freia e dá ré · A D/←→ direção · Espaço freio de mão · R volta à pista · Esc pausa · Enter oficina/posto.
No celular: botões na tela (multitoque) e botão de pausa (II).

## Novidades da V2
- 6 eventos de ~2,5 a 4 min em circuitos regionais (3 a 4 voltas): floresta, rural, litoral, deserto, montanhas, industrial.
- Rivais controlados pelo computador (4 pilotos, carros e estilos diferentes, sem rubber-banding), posição ao vivo, pontos de campeonato, pódio.
- 5 veículos com peso, torque, resistência e capacidade fora de estrada; tela de comparação na garagem; ajuste de pneus por terreno.
- Combustível, postos (⛽), reparos individuais e completos, "voltar à pista" (+10 s em prova).
- Copiloto com avisos visuais e por voz (síntese do navegador) e música sintetizada.
- Rio com pontes, cercas, guard-rails, decoração e sprites com variação; novos locais, radares ⚡ e tela da Ilha com progresso.
- História curta com retratos e diálogos.
- Salvamento V1 migrado automaticamente (dinheiro, carros, melhorias, locais e desbloqueios preservados; tempos da V1 são zerados porque as provas mudaram).

## Estrutura
`index.html`, `css/style.css`, `js/game.js` (base da V1) e `js/v2.js` (camada V2), `ASSET_CREDITS.md`. Salvamento: LocalStorage `rallyIsland.v1`.
