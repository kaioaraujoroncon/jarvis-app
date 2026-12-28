# Campus 3D do Jarvis

Endereço: https://kaioaraujoroncon.github.io/jarvis-app/campus/

- `index.html` + `app.js` (gerado) + `logo.png` são o que vai ao ar.
- `src.js` é o código-fonte. Para gerar o `app.js` de novo:
  `npm i three@0.170.0 @supabase/supabase-js@2.45.4 esbuild@0.24.0 && npx esbuild src.js --bundle --minify --format=iife --target=es2019,safari14 --outfile=app.js`
- Sem login (ou sem acesso ao banco) abre em modo demonstração.
- Com login (código por e-mail) lê escritórios, bots, tarefas e XP do Supabase e usa as funções
  `campus_confirmar_item` e `campus_criar_agente`.
- O service worker do app principal ignora esta pasta de propósito.

## KRBC (mundo Pessoal) · `campus/krbc/`
Complexo inspirado no Tencent Helix, gerado em código (three.js), sem arquivo de modelo para baixar.
- `planta.js`: fonte única das posições (salas, quadra, lago, ruas), colisão, caminhos a pé e rótulos. Para mover um prédio, mude só aqui.
- `kit.js`: ferramentas de geometria (juntam tudo em poucas chamadas de desenho). `materiais.js`: vidro, pedra, grama, água e o céu refletido.
- `predio.js`: exterior. `salas.js`: interior das seis salas, montado só ao entrar.
- `escritorio.js`: escritório do Kaio. As telas do fundo mostram a agenda, as tarefas ou metas e o nível de verdade: vêm de `dados()` no `src.js`, que usa `resumo()` do `shared/meudia.js`, e se renovam a cada 20 s com a sala aberta.
- `marca.js`: a logo. Para trocar em todo o mundo 3D, mude só o arquivo e o fundo em `LOGO`.
- `boneco.js`: personagens com esqueleto (17 ossos). Vestem o boneco simples só enquanto a KRBC está aberta; na Prosperi volta o original.
- `tecido.js`: bandeiras com simulação de tecido. `clima.js`: chuva, piso molhado com reflexo, névoa volumétrica e os níveis de qualidade (o normal é sol; a chuva passa sozinha só de vez em quando) (2 computador, 1 celular, 0 modo leve; cai sozinho se passar de 36 ms por quadro).
- `mundo.js`: entrar e sair das salas, lugar de cada agente, tênis com o Federer, luz e câmera.
- Botão principal de cada sala: `window.KRBC_ABRIR.<sala> = () => ...` (`kaio`, `jarvis`, `metas`, `relogios`, `estoque`, `garagem`). Sem registro, o botão não aparece.
- Metas nas colunas da sala: `window.dispatchEvent(new CustomEvent('krbc:metas',{detail:[{nome,progresso,prazo}]}))`, com `progresso` de 0 a 1.
