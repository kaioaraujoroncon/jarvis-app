# Modelos 3D (Blender)

- `krbc.blend` · prédio KRBC (cone duplo estilo BMW Welt + disco e rampa estilo Niemeyer). Abra no Blender para editar.
- `krbc.glb` · exportação usada pelo campus (cópia em `campus/krbc.glb`).
- `krbc_blender.py` · script que gera o modelo. Rodar: `python3 krbc_blender.py` (precisa do pacote `bpy`).

Para trocar o modelo: exporte do Blender em File > Export > glTF 2.0 (.glb), nome `krbc.glb`, e substitua em `campus/`.

## KRBC v2 (torre redonda)
- `krbc_blender.py` gera a torre: 12 andares com funções, garagem com rampa em espiral, carros, heliponto e domo.
- Saídas: `krbc.blend`, `krbc.glb`, `krbc_andares.json`. A v1 ficou em `krbc_v1.*`.
- O `krbc.glb` é copiado para `campus/krbc.glb`.

## KRBC v3 (projeto novo, substitui a torre redonda)
- Torre elíptica navy com emblema K, plataforma em balanço com heliponto, base de discos com telhado verde, supertrees, cúpulas de vidro com cascata, anfiteatro laranja→azul, lago e muitas árvores.
- Paleta: laranja/azul/preto da nebulosa + azul marinho + verde. A v2 (redonda) ficou em `krbc_blender_v2.py` e `krbc_v2.glb`.

## KRBC v4 · planta do complexo (atual)
Gerada por `krbc_blender.py` → `krbc.glb` + `krbc_planta.json` (posições, áreas ocupadas, caminhos e lote). O campus lê esses números em `campus/src.js` (KRBC_FOOT, KRBC_VIAS, KRBC_LOTE, KRBC_QUADRA): se mudar a planta, atualize-os juntos.
Áreas: Torre KRBC (escritório, 18 andares, emblema), Heliponto (plataforma no 14º andar), Casa (discos em balanço sobre o penhasco, piscina), Garagem (torre-vitrine com rampa em espiral), Quadra de tênis (medidas oficiais), Anfiteatro (briefing do dia), Lago com ponte, Jardins (6 supertrees, 2 cúpulas, uma com cascata), Lote de expansão (único lugar onde o Construir aceita novas alas no KRBC).
Versão anterior: `krbc_blender_v3.py` / `krbc_v3.glb`.

## KRBC v5 · estilo Tencent Helix (atual)
- Gerado por `krbc_helix.py` (sem Blender: trimesh + numpy). Saídas: `krbc_helix.glb` (copiado para `modelos/krbc.glb` e `campus/krbc.glb`) e `krbc_helix_preview.png`. Rodar: `python3 krbc_helix.py`.
- Referência: Tencent Helix, Büro Ole Scheeren, Shenzhen (https://www.buro-os.com/projects/tencent-helix): quatro torres entrelaçadas em volta de um núcleo em espiral, cinco asas baixas em vela, paisagem verde em terraços.
- Torre: quatro torres prata/vidro navy giradas (até 72 m) com faixas brancas de andar e coroa branca; hélice laranja (Vortex) no centro; cinco asas teal com teto branco; podium verde. Heliponto em balanço em y≈44.2 (x≈12.5, z≈-8.5 na planta).
- Pegada mantida (raio ≈17 m) para o campus continuar encaixando; a planta (`krbc_planta.json`) não mudou.
- A versão anterior foi salva em `krbc_v4.glb`. O `krbc.blend` da v4 continua no repo, mas esta versão não tem um `.blend` correspondente.
- Rodada 2 (bpy): o gerador agora usa as coordenadas do campus (x, z); no Blender cada ponto vira (x, -z). Quadra de tênis em (37.6, -13.7), garagem em (8.3, 39.1), heliponto em (18, -12.6), como na planta.

## KRBC v6 (atual)
O campus não usa mais `krbc.glb`: o complexo é gerado em código em `campus/krbc/`. Os arquivos daqui ficam como histórico.
