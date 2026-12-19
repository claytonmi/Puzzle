# Voo de Estilingue

Abra o `index.html` do Clube Puzzle e selecione **Voo de Estilingue**. O jogo usa WebGL 2, em tela horizontal. A biblioteca 3D e o panorama do céu são os mesmos usados pelo [Impulso 3D](IMPULSO.md), já incluídos no projeto.

## Como lançar

- Arraste para baixo com o dedo ou o mouse. Para apontar à direita, puxe o elástico para a esquerda. Os pontos mostram a direção. Solte para lançar. Para cancelar, volte ao ponto inicial antes de soltar.
- No teclado, segure Espaço para esticar o elástico, ajuste a direção com A/D ou ←/→ e solte Espaço.
- Em voo, arraste o manche no canto inferior direito com um dedo ou com o mouse. Mova para os lados para virar. A partir da primeira asa, mova para cima para subir e para baixo para descer. Use as diagonais para virar e mudar de altura ao mesmo tempo. Quanto mais longe do centro, mais forte o comando. Solte para centralizar.
- No teclado, use A/D ou ←/→ para virar, W ou ↑ para subir e S ou ↓ para descer. P pausa e você pode retomar o voo ao voltar do clube.
- Para guinar sem inclinar as asas, use os pedais à esquerda ou as teclas Q e E. O valor em graus mostra o rumo em relação à pista. Ao soltar, o leme volta ao centro e o avião segue no novo rumo. Use o pedal oposto para realinhar. O desvio máximo é de cerca de 70° para cada lado.
- O manche também aciona parte do leme nas curvas. Você pode usar o manche e o pedal ao mesmo tempo, inclusive no planeio. Instalar o leme vertical aumenta a resposta da guinada.
- Para sair de um mergulho, ganhe velocidade com o nariz para baixo e mova o manche suavemente para cima enquanto ainda há altura. Ao aparecer a seta verde de subida, solte o manche e deixe o avião planar. A seta em m/s mostra a velocidade vertical e o valor em km/h mostra a velocidade total.
- Com duas asas e cauda, o avião pode levantar um pouco o nariz por conta própria após um mergulho rápido. A recuperação consome velocidade e o arrasto dissipa energia. Puxar cedo demais, manter o manche todo para cima ou deixar a recuperação para perto da água pode encurtar o voo.
- Nos aviões com motor e tanque instalados, a propulsão começa no lançamento. Para manter a subida, segure o manche para cima, W ou ↑. A assistência de subida usa o motor enquanto houver combustível. Um movimento parcial do manche permite subir mais devagar. A quantidade de motores, as asas e a cauda influenciam a velocidade da subida.
- Quando o painel mostra **0 s · Planeio**, o motor para. Se o avião estava subindo, ainda pode ganhar alguns metros pelo embalo. Solte o manche para planar. Você pode repetir mergulhos curtos e puxar suavemente para trocar velocidade por altura. O arrasto consome parte da energia em cada manobra, até o avião tocar a água.
- O resultado mostra quantos metros você avançou desde o fim do combustível. Eles já fazem parte da distância total. A dobradura e os aviões lançados sem propulsão dependem do embalo do lançamento desde o início.
- Em caso de estol, alivie a subida e abaixe o nariz para recuperar velocidade. Curvas fechadas aumentam o arrasto e reduzem a sustentação vertical. O contato da barriga, do nariz ou da ponta da asa com a água encerra o voo.

## Oficina e prêmios

Cada avião começa só com a fuselagem. As asas, o leme, as duas partes da cauda, os motores e o tanque são compras separadas para cada modelo. As peças dos modelos maiores custam mais. Na dobradura, dois lançamentos fortes em linha reta já permitem comprar a primeira asa. Uma asa só faz o avião inclinar para o lado oposto. Use o controle do lado da asa para compensar. A segunda asa aumenta a sustentação e as três peças de cauda reduzem a oscilação.

Use as setas embaixo do avião na oficina para trocar de modelo. Arraste sobre ele para girá-lo. A dobradura é um planador. O brinquedo amarelo aceita um motor, o esportivo aceita dois, o jato executivo aceita três e o jato de passageiros aceita quatro. Instale as asas correspondentes antes dos motores. Ao trocar de avião, a oficina guarda as peças no modelo em que foram compradas.

Em **Oficina → Autonomia**, escolha entre aumentar o tanque e melhorar a eficiência do motor. A oficina mostra o tempo de funcionamento antes e depois da compra.

- Os dez níveis de tanque oferecem 5, 9, 15, 23, 34, 45, 55, 65, 75 e 90 segundos de autonomia básica. O combustível aumenta o peso, então é preciso corrigir a altura durante o voo.
- Com pelo menos um motor instalado, cada nível de eficiência acrescenta 10% da autonomia básica sem aumentar o peso. Com o tanque de nível 10 e eficiência de nível 3, o motor pode funcionar por 117 segundos. O avião ainda pode cair antes de esgotar o tanque.

Cada metro inteiro de avanço rende US$ 1. Cada anel rende US$ 30. Com o motor ligado, ele dá um impulso. Em planeio, reduz o arrasto por dois segundos, sem repor combustível. Cada uma das 20 metas de distância paga US$ 20 uma única vez. O voo continua após ultrapassar uma meta e não há limite de distância depois da vigésima. Os prêmios são creditados ao pousar.

## Marcas na água

A linha coral mostra a distância do último voo e a dourada mostra o recorde entre todos os aviões. Cada bandeira indica o ponto de queda. Basta cruzar a linha em qualquer lugar para superar a marca. Quando o último voo também é o recorde, aparece só a marca dourada.

O salvamento local usa a chave `clube_estilingue_v1` e inclui o voo em andamento, compras, saldo, metas e as duas marcas. Os dados ficam no navegador ou aplicativo em uso. Se a partida só guardava a distância do recorde, a linha aparece sem bandeira até ser superada.

Ao abrir uma partida da versão com peças compartilhadas, o modelo em uso recebe o conjunto compatível. Motores excedentes e melhorias de tanque incompatíveis são reembolsados pelo valor original. Os outros aviões comprados continuam disponíveis, apenas com a fuselagem. O saldo e as marcas de distância continuam comuns a todos.

O comando `node tests/estilingue.cjs` verifica alcance, assimetria das asas, mergulho e recuperação sem motor, perda de energia no planeio, marcas de distância, compras, prêmios, troca de modelo, retomada e progressão pelas 20 metas.

A física simplificada usa como referência a [equação de sustentação da NASA](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/) e a [aerodinâmica de planadores descrita pela FAA](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/glider_handbook/gfh_chapter_3.pdf#page=5). Os coeficientes foram ajustados para o jogo.
