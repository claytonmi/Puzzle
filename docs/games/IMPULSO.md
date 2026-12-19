# Impulso 3D

Abra o `index.html` da coletânea em um navegador com WebGL 2 e selecione **Impulso 3D**. O jogo roda na horizontal. O modo leve da oficina reduz a resolução, o alcance de desenho do terreno e os efeitos. A resolução também se ajusta durante o voo.

## Primeiro voo

1. Você começa com US$ 5.000 e duas posições de equipamento. É possível decolar sem gastar nada. Para ganhar autonomia e fazer curvas mais rápidas, experimente o tanque Estendido e as aletas Delta. Juntos custam US$ 4.900.
2. Toque em **Preparar voo**. Segure **Lançar** à esquerda para subir. Solte para desligar o motor e segure novamente para religar enquanto houver combustível.
3. Puxe o joystick direito para baixo logo após decolar. Aproxime o nariz de 0° para seguir em frente. Centralizar o joystick mantém a direção atual. O círculo branco indica para onde o foguete aponta. O losango laranja indica o destino.
4. O céu não tem limite de altitude. Você pode subir até esgotar o tanque e aproveitar o embalo. Mantenha-se dentro dos limites horizontais do mapa. A distância até o alvo inclui a diferença de altitude, enquanto a barra de progresso mede o avanço ao longo da rota.
5. Atravesse os anéis turquesa se quiser arriscar uma rota mais baixa. Evite as torres e as montanhas. Acerte o núcleo laranja no final do mapa para avançar.
6. No computador, segure o botão esquerdo do mouse sobre o cenário, a seta ↑ ou Espaço para lançar e acelerar. Solte para cortar o motor. W levanta o nariz e S abaixa. A vira para a esquerda e D para a direita. Depois de decolar, segure S até o nariz se aproximar de 0°. Use P para pausar e Esc para voltar ao clube.

## Voo sem motor

Ao soltar o acelerador ou esgotar o tanque, o foguete conserva o embalo e a gravidade curva a trajetória. Se estiver subindo, ele ainda ganha altura antes de começar a descer. Em uma subida perfeitamente vertical, ele volta pelo mesmo caminho. A resistência do ar reduz o avanço e as aletas permitem pequenas correções de direção.

Quando o tanque esvazia, a câmera se desloca gradualmente para o lado para mostrar a queda. O avanço continua valendo para a recompensa até o fim do voo. Se ainda houver combustível, você pode religar o motor durante o percurso.

## Missões noturnas

As fases 3, 6, 9, 12, 15, 18 e 20 têm uma lua na lista de mapas e ativam a câmera infravermelha automaticamente. Nas demais fases, toque em **Noite IR** no alto da oficina para jogar à noite. Toque novamente para voltar ao dia. O voo salvo mantém a visão escolhida ao ser retomado.

A visão noturna simula uma câmera térmica em tons de cinza. O jato do motor e os anéis se destacam em branco. Na chegada, mire no núcleo branco. A rota, os controles e os prêmios são os mesmos.

## Oficina

Escolha uma das cinco categorias. Deslize o carrossel, clique nas setas ou nos números vizinhos para comparar os dez modelos. No computador, as teclas ← e → também mudam a prévia quando a categoria ou o carrossel está em foco. O modelo central aparece no foguete. Arraste sobre o foguete para girá-lo. A marca ✓ indica a peça equipada.

O corpo fica mais comprido e pontiagudo. As aletas mudam de formato e ganham superfícies perto do bico a partir do terceiro nível. O motor fica mais largo e o tanque aumenta de diâmetro. A estrutura fica mais fina e comporta até 36 espaços no nível 10.

Você pode visualizar qualquer nível antes de comprar. As melhorias são compradas em sequência. **Comprar e equipar** confirma a escolha. Se preparar o voo com uma prévia aberta, o jogo permite voltar à oficina ou seguir com as peças já equipadas.

## Progresso

Cada 10% de avanço no mapa rende US$ 1.000, com arredondamento para dezenas de dólares. Voltar e percorrer o mesmo trecho não aumenta o prêmio. Cada anel diferente rende US$ 500 adicionais somente em um acerto. Abandonar pela pausa descarta a tentativa sem prêmio.

São 20 fases de 18,1 a 24,085 km, com quatro tipos de cenário e cinco alvos fictícios. As compras são permanentes. Reequipar uma peça já comprada é gratuito. Para abrir espaço, melhore a estrutura ou instale uma peça mais simples.

O progresso, as peças, os recordes e o voo em andamento ficam no armazenamento local em `clube_impulso_v1`. O navegador e o aplicativo Android usam armazenamentos separados. O jogo salva durante o voo, ao pausar e ao voltar ao menu. A perda dos dados locais do navegador ou aplicativo também apaga o progresso.

## Desenvolvimento

- `node tests/impulso.cjs` testa economia, controles, colisões, prêmios e duração das 20 rotas com entradas simuladas. O jogo não usa piloto automático.
- O jogo já inclui `assets/vendor/impulso-lib.js`, carregado ao abrir a oficina. Para reconstruí-lo, tenha three 0.180.0, esbuild 0.25.12 e jpeg-js 0.4.4 em node_modules na raiz e rode `node tools/impulso-assets.cjs`.
- [Three.js](https://github.com/mrdoob/three.js/tree/r180) sob licença MIT, incluída no arquivo gerado.
- [Metal Plate 02 da Poly Haven](https://polyhaven.com/a/metal_plate_02), CC0. O original é `art/impulso/impulso-metal.jpg`. A versão compactada está incorporada na biblioteca para uso offline.
- O solo, as pedras e o céu reutilizam [as texturas da Brigada Aérea](../../art/brigada/fontes.md). O foguete, os obstáculos, os alvos e os efeitos são gerados pelo jogo.
