# Oficina Orbital

## A proposta

Um jogo de construção e teste de foguetes em 3D, sem personagens, para jogar no celular Android na horizontal ou no computador. O jogador escolhe a carga, arrasta as peças para a oficina, testa o veículo e usa o resultado para decidir o que mudar no projeto. A montagem e as consequências físicas das escolhas são o centro do jogo.

O objetivo inicial é fazer o próprio foguete sair da plataforma e entender por que ele sobe, perde velocidade ou cai. Depois, o jogador tenta manter uma órbita, pousar na Lua ou levar peças em voos sucessivos para montar uma estação. Cada tentativa pode usar um projeto novo ou uma modificação do anterior. A oficina tem peças livres e 20 metas cumulativas, sem exigir compras.

## Primeiro lançamento

1. Abra [o Clube Puzzle](../../index.html) e escolha **Oficina Orbital**.
2. Selecione **Teste livre**. Para começar do zero, toque em **Limpar**. Arraste uma sonda, um tanque Reserva e um motor Lume para o centro, nessa ordem de cima para baixo. Também é possível tocar em cada item para encaixá-lo.
3. Arraste o cenário de lado para inspecionar o foguete. Toque em uma peça para selecioná-la. Use **Remover** ou **Desfazer** para corrigir a montagem.
4. Confira a massa, o combustível e a relação empuxo/peso. Abaixo de 1, o veículo precisa perder massa ou ganhar empuxo para sair da plataforma.
5. Toque em **Testar** e depois **Lançar**. Experimente cortar a potência na subida, observar o apogeu e religar o motor antes de tocar o solo. Compare com um segundo lançamento usando outro tanque.
6. Acesse **Metas** para consultar os resultados e a melhor altitude. O projeto, o voo ativo, as entregas, o recorde e as metas ficam salvos neste dispositivo. Ao reabrir um voo em andamento, toque em **Retomar**.

## Como as peças mudam o teste

| Peça | Efeito no jogo |
| --- | --- |
| Sonda ou carga | Ocupa o topo. A massa muda com a carga escolhida. |
| Corpo | Seção estrutural que aumenta a altura e a massa a seco. |
| Reserva, tanque S e tanque G | Guardam combustível. É possível empilhar tanques no mesmo estágio. |
| Lume e Atlas | Têm massas, empuxos e consumos diferentes. Cada estágio termina com um motor. |
| Aletas | Encaixam em conjunto simétrico no tanque selecionado. Ajudam a apontar o veículo na direção do movimento dentro da atmosfera e acrescentam arrasto. |
| Propulsores laterais | Funcionam em pares com combustível próprio, consumido junto com o motor do estágio. |
| Separador | Entra depois do motor superior e antes do tanque inferior. O estágio inferior dispara primeiro. Ao separá-lo, a nave perde toda a massa desse estágio, inclusive o combustível que sobrou. |

Para remover aletas ou propulsores, selecione o tanque e toque novamente no mesmo conjunto. Os encaixes são centrais ou laterais simétricos. O limite de montagem é de 24 peças centrais.

## Teste com dois estágios

Monte nesta ordem, do nariz até a base.

1. **Sonda → Reserva → Motor Lume** formam o estágio superior, que continua a viagem.
2. Arraste o **Separador** sobre o motor. Ele se encaixa logo abaixo dele.
3. Adicione **Tanque G → Motor Atlas** para formar o estágio inferior. A opção **Completar estágio** preenche as peças que faltam e mantém as que você já escolheu. Use **Desfazer** para reverter.
4. Toque em **Testar** e **Lançar**. O motor de baixo entra em funcionamento primeiro. Depois que o foguete sai da base, toque em **Câmera traseira** ou pressione **C** no computador. O mesmo controle volta à câmera lateral. A vista escolhida é salva durante a tentativa.
5. No voo manual, espere o botão **Separar estágio vazio** e toque nele para soltar o conjunto de baixo. O motor superior assume a potência atual. Se você cortou a potência, religue o motor. É possível separar antes, com perda de combustível. Com a assistência ligada, a separação é automática.

## Missões

- **Teste livre** permite pilotar desde a base. Controle a potência na esquerda e arraste o manche da direita para inclinar o veículo. No computador, A e D inclinam no plano de referência, W e S mudam a direção fora dele. Espaço lança e depois corta ou religa o motor. P pausa e M abre o mapa.
- **Entrar em órbita** pede altitude próxima de 35 km e velocidade tangencial compatível com a órbita de referência. Subir na vertical não basta. Confira a altitude mínima prevista no perigeu e a máxima no apogeu.
- **Pousar na Lua** usa um modelo de dois estágios. É preciso alcançar a lua em movimento e frear para tocar a superfície a menos de 6 m/s em relação ao solo lunar. O jogo distingue pouso e impacto.
- **Montar estação** exige quatro voos. Envie primeiro o núcleo e depois laboratório, painéis e doca. O encontro exige distância inferior a 22 m e velocidade relativa inferior a 3 m/s. A fixação é automática. Toque em **Estação** para girar e inspecionar o conjunto entregue.

Em cada missão, **Usar modelo** carrega um exemplo editável. Na estação, ele seleciona o próximo módulo pendente. As missões orbitais e lunares começam com assistência. Ela comanda a orientação, potência e separação quando o estágio esvazia. O mesmo cálculo físico é usado em voo manual e assistido. Um projeto inadequado pode ficar sem combustível ou não decolar. **Assumir controle** libera o comando manual.

O botão de tempo alterna entre 1×, 4×, 8× e 32×. Volte a 1× para manobras manuais. O mapa projeta o movimento no plano orbital. A linha pontilhada estima o percurso sob gravidade sem considerar motor ou arrasto. Ela pode diferir da rota efetivamente seguida.

## Física e limites da primeira versão

As unidades de simulação são metro, segundo, quilograma e newton. A posição, a velocidade e a direção do veículo são vetores tridimensionais. A cada passo de 1/30 de segundo o jogo calcula gravidade dos dois astros, consumo e perda de massa, empuxo na direção atual e arrasto contrário ao movimento. O combustível consumido depende do impulso específico do motor. A densidade do ar decai exponencialmente. A inclinação em relação à velocidade aumenta o arrasto. O tempo acelerado executa mais passos do mesmo tamanho.

Para caber em partidas curtas, o planeta tem raio de 120 km, a lua tem raio de 24 km e a distância entre centros é 800 km. São valores fictícios. A trajetória da lua e a órbita de referência da estação são circulares predefinidas. Cada lançamento começa numa janela favorável. Os globos no cenário usam escala visual reduzida. A distância física usada para o contato é calculada separadamente.

A nave é tratada como uma massa concentrada com direção controlada. A orientação e a estabilização são aproximações. A versão atual não calcula torques individuais nas juntas, deformação, aquecimento, ruptura estrutural, rotação do planeta, colisão de cada peça ou acoplamento manual. A missão lunar usa uma aproximação direta assistida. O pouso encerra o teste. A estação é montada em posições fixas ao completar os encontros. Esses são os principais pontos para uma segunda etapa de simulação.

## Referências consultadas

- A [transcrição e o resumo de montagem e lançamento de quill18](https://glasp.co/youtube/tt9m02FO6jQ) destacam ordem de estágios, simetria e encaixe. Na oficina isso se traduz em conjuntos laterais e validação antes de testar.
- Os capítulos da [missão lunar de Matt Lowne](https://www.youtube.com/watch?v=XIIZc5uYv04) separam construção, preparação de voo, órbita, transferência e pouso. A sequência serviu para dividir os objetivos em testes independentes.
- Os capítulos do [vídeo de montagem de estação de Matt Lowne](https://www.youtube.com/watch?v=lg3iOKAOJ-A) separam construção, lançamentos e encontro orbital. Aqui, cada voo instala uma carga diferente. A consulta aos vídeos foi textual, sem reprodução integral.
- Para a física, foram consultadas as explicações da NASA sobre [forças no foguete](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-rocket-forces/), [impulso específico](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/specific-impulse/) e [órbitas](https://science.nasa.gov/learn/basics-of-space-flight/chapter5-1/).

## Verificação

Execute `node tests/oficina.cjs` para simular montagem, separação, voo sem motor, mudança de direção, pouso lunar e entrega dos quatro módulos. A suíte também verifica a retomada dos dados serializados e a conclusão das 20 metas.
