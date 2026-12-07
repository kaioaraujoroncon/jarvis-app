# Modelos 3D (Blender)

- `krbc.blend` · prédio KRBC (cone duplo estilo BMW Welt + disco e rampa estilo Niemeyer). Abra no Blender para editar.
- `krbc.glb` · exportação usada pelo campus (cópia em `campus/krbc.glb`).
- `krbc_blender.py` · script que gera o modelo. Rodar: `python3 krbc_blender.py` (precisa do pacote `bpy`).

Para trocar o modelo: exporte do Blender em File > Export > glTF 2.0 (.glb), nome `krbc.glb`, e substitua em `campus/`.
