# KRBC · visão do complexo (mundo pessoal do Jarvis)

Atualizado em 08/12/2026. Esta é a referência única: qualquer mudança no KRBC parte daqui.

## Conceito
Uma ilha com um complexo completo: escritório gigante (torre), casa, garagem, lazer e jardins. Cada construção corresponde a uma função do app.

| Construção | Referência visual | Função no app |
|---|---|---|
| Torre KRBC (centro) | torre com plataforma lateral e emblema no alto | Escritório: cada andar é um setor e cada agente tem sua sala; tocar no andar abre a conversa com o agente |
| Heliponto (14º andar, em balanço) | plataforma lateral da torre | Entrada e transição entre os mundos Prosperi e KRBC |
| Casa (beira do penhasco, virada pro mar) | discos brancos em balanço, piscina | Andar pessoal: rotina, agenda pessoal, metas |
| Garagem (torre-vitrine com rampa em espiral) | garagem em espiral | Carros e projetos pessoais em andamento |
| Quadra de tênis (medidas oficiais) | — | Lazer |
| Anfiteatro | degraus em cores (laranja → azul) | Briefing do dia ("Organizar meu dia") |
| Jardins (supertrees, cúpulas, cascata) e lago | Gardens by the Bay, cúpula com cascata | Área de foco e descanso; bonecos fora de tarefa |
| Lote de expansão | — | Único lugar onde o Construir aceita novas alas no KRBC |

## Identidade
- Paleta: azul marinho #0a1f5c (cor favorita), laranja #ff7a1a, azul #4da3ff, preto #0b0f1e e muito verde (#2f9e44).
- Logo: "K" em lâmina dentro de um anel aberto laranja→azul sobre azul marinho (desenho próprio). Arquivos no repositório em `marca/`. SVG do símbolo abaixo.

## Onde está
- Modelo: `modelos/krbc_blender.py` (gera `krbc.glb` e `krbc_planta.json`); campus em `campus/` (v27).
- O campus lê a planta (áreas ocupadas, caminhos, lote, quadra) a partir dos números do `krbc_planta.json`.

## Próximos passos (em ordem)
1. Andares da torre com nome e função, e uma sala por agente (clicar abre a conversa).
2. Interior visitável: casa e torre por andar, bonecos sentados.
3. Acabamento com modelos prontos (carros, móveis, palmeiras) e, se conectar, o Blender MCP para ajustes ao vivo.
4. Ligar o campus aos dados reais (sair do "Modo demonstração").

## Símbolo KRBC (SVG)
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="anel" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#ff7a1a"/><stop offset=".55" stop-color="#ff9a3c"/><stop offset="1" stop-color="#4da3ff"/>
    </linearGradient>
    <linearGradient id="k" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dbe7ff"/>
    </linearGradient>
    <radialGradient id="fundo" cx=".45" cy=".4" r=".7">
      <stop offset="0" stop-color="#173a8a"/><stop offset="1" stop-color="#0a1f5c"/>
    </radialGradient>
  </defs>
  <circle cx="256" cy="256" r="232" fill="url(#fundo)"/>
  <!-- anel aberto (órbita) -->
  <path d="M 404 108 A 210 210 0 1 0 466 290" fill="none" stroke="url(#anel)" stroke-width="30" stroke-linecap="round"/>
  <!-- K: haste + braços em lâmina; o braço de cima atravessa o anel -->
  <path d="M150 118 H210 V394 H150 Z" fill="url(#k)"/>
  <path d="M210 262 L404 78 L452 78 L452 112 L262 292 Z" fill="url(#k)"/>
  <path d="M240 268 L286 232 L392 394 L322 394 Z" fill="url(#k)"/>
  <circle cx="452" cy="95" r="10" fill="#ff7a1a"/>
</svg>
```
