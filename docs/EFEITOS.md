# Efeitos gráficos

Três técnicas são compartilhadas pelos jogos em 3D. O código comum fica em [efeitos.js](../src/core/efeitos.js).

| Técnica | Como funciona | Onde aparece |
| --- | --- | --- |
| Ruído procedural | Ruído de valor 3D com três oitavas, calculado no shader | Grama, rocha, concreto, madeira, metal, ondas, nuvens, continentes e crateras |
| Bump mapping | A normal é inclinada pelo gradiente exato do ruído, sem aumentar a malha | As mesmas superfícies |
| Céu HDRI | Mapa com 14 pontos de exposição para reflexos e luz ambiente. A foto em JPEG dá o detalhe do céu visível | Céu, água, vidro, pintura e metal |

- **WebGL próprio** (Brigada, Ferrovia e Pontes): inclua `${Efeitos3D.glsl}` no fragment shader e chame `Efeitos3D.ligar(gl, programa, unidade, x, z)`.
- **Three.js** (Impulso, Estilingue e Oficina): crie `Efeitos3D.tres(T, x, z)` e passe cada material Phong ou Lambert por `material(mat, opções)`.
- `x` e `z` são a direção da luz direta da cena. O panorama gira para o sol coincidir com ela.
- O grão some quando fica menor que alguns pixels. No Impulso, ele também sai no **Modo leve**. No Impulso e no Estilingue, sai quando a escala automática chega ao mínimo.
- **Céu de Fogo** usa canvas 2D. O céu, as nuvens e o relevo do modo avião são gerados uma vez e guardados em imagens.

Peças móveis da Brigada e veículos das Pontes recebem reflexos, mas não grão: os vértices estão em coordenadas do mundo e o ruído escorregaria sobre eles.

## Refazer o mapa HDRI

`node tools/ceu-hdri.cjs` lê o [HDR original](../art/brigada/fontes.md) e grava `assets/shared/ceu-hdri.js`. Não usa pacotes externos. A imagem tem quatro faixas: nítida, polida, fosca e luz difusa. `node tests/efeitos.cjs` confere o resultado.
