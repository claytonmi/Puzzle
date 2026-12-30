# Clube Puzzle

Dez jogos em um só lugar, para jogar no navegador ou no Android, sem internet e sem instalar dependências. Tem voo, trem, foguete, construção de pontes e quebra-cabeças, tudo em HTML, CSS e JavaScript.

## Conheça alguns jogos

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/apresentacao/brigada-aerea.jpg" alt="Avião amarelo e vermelho na pista, entre dois hangares e diante de montanhas nevadas">
      <h3>Brigada Aérea</h3>
      <p>Decole de avião ou helicóptero, colete água no lago e apague os incêndios na floresta. Há também missões de resgate de trilheiros.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/apresentacao/impulso-3d.jpg" alt="Foguete subindo por um vale verde em direção a um anel turquesa">
      <h3>Impulso 3D</h3>
      <p>Lance o foguete, atravesse os anéis e acerte o alvo no fim do vale. Com os prêmios, melhore cinco tipos de peça em 20 fases, algumas com visão noturna.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/apresentacao/controle-ferroviario.jpg" alt="Locomotiva a vapor verde parada ao lado de uma plataforma na serra">
      <h3>Controle Ferroviário</h3>
      <p>Conduza trens de carga e de passageiros pela serra. Controle a tração e o freio, atenda as plataformas e respeite os limites de velocidade.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/apresentacao/voo-de-estilingue.jpg" alt="Avião de papel preso a um estilingue em um píer, com ilhas e anéis à frente">
      <h3>Voo de Estilingue</h3>
      <p>Comece com um avião de papel, estique o elástico e voe cada vez mais longe. Compre asas, motores e novos aviões ao longo de 20 metas.</p>
    </td>
  </tr>
</table>

A coletânea também tem Puzzle Jam Buss, Sudoku de Gatos, Céu de Fogo, Quebra-cabeça, Pontes do Vale e Oficina Orbital. Veja a [lista completa](#jogos).

## Jogar

Abra o [index.html](index.html) da raiz no navegador. Para os jogos 3D, habilite a aceleração gráfica e use um navegador com WebGL 2. No celular, gire a tela quando o jogo pedir. Os recursos necessários já acompanham o projeto.

O progresso fica no armazenamento local de cada navegador ou instalação Android. Mantenha o caminho do `index.html`, a origem da WebView e as chaves de salvamento existentes ao fazer alterações. As partidas do navegador e do aplicativo são independentes.

## Onde trabalhar

| Pasta | Conteúdo |
| --- | --- |
| [src/core](src/core/) | Menu, navegação, estilos comuns, salvamento, medidor de FPS e efeitos gráficos |
| [src/games](src/games/) | Lógica, controles, modelos e estilos de cada jogo |
| [assets](assets/) | Recursos usados durante a execução, incluindo fotos, sons, modelos e biblioteca 3D |
| [art](art/) | Texturas e imagens originais para processamento |
| [android](android/) | WebView, manifesto, ícone e script de compilação |
| [docs/games](docs/games/) | Manuais e referências de desenvolvimento |
| [docs/images](docs/images/) | Capturas e imagens de revisão |
| [tests](tests/) | Testes dos modelos e da estrutura da coletânea |
| [tools](tools/) | Conversores opcionais de modelos e texturas |
| [releases/android](releases/android/) | Histórico local dos APKs de teste preservados |

## Jogos

| Jogo | Código | Manual |
| --- | --- | --- |
| Puzzle Jam Buss | [puzzle-jam-buss](src/games/puzzle-jam-buss/) | |
| Sudoku de Gatos | [sudoku-gatos](src/games/sudoku-gatos/) | |
| Céu de Fogo | [ceu-de-fogo](src/games/ceu-de-fogo/) | |
| Quebra-cabeça | [quebra-cabeca](src/games/quebra-cabeca/) | [Fotos](assets/paisagens/fontes.md) |
| Pontes do Vale | [pontes](src/games/pontes/) | |
| Brigada Aérea | [brigada](src/games/brigada/) | [Texturas](art/brigada/fontes.md) |
| Controle Ferroviário | [ferrovia](src/games/ferrovia/) | [Manual](docs/games/FERROVIA.md) |
| Impulso 3D | [impulso](src/games/impulso/) | [Manual](docs/games/IMPULSO.md) |
| Voo de Estilingue | [estilingue](src/games/estilingue/) | [Manual](docs/games/ESTILINGUE.md) |
| Oficina Orbital | [oficina-orbital](src/games/oficina-orbital/) | [Manual](docs/games/OFICINA-ORBITAL.md) |

Os recursos gráficos compartilhados estão descritos em [Efeitos gráficos](docs/EFEITOS.md).

## Desenvolvimento

Execute os comandos na raiz do projeto com Node.js 22 ou superior. Não há dependências para instalar para jogar ou testar. Os conversores opcionais usam pacotes específicos listados nos manuais dos jogos.

| Comando | Resultado |
| --- | --- |
| `npm test` | Executa todos os arquivos `tests/*.cjs` |
| `npm run test:structure` | Confere sintaxe, caminhos de arquivos, recursos dinâmicos e cadastro no menu |
| `npm run android:verify` | Compila, assina e verifica o pacote no diretório intermediário |
| `npm run android:build` | Gera o APK de teste em `android/build/outputs/` |

No Windows, se o PowerShell bloquear o comando `npm`, use `npm.cmd`. Também é possível executar `./android/build.ps1` diretamente no PowerShell.

### Android

A compilação usa JDK 17, Android SDK Platform 36, Build Tools 36.0.0 e a chave local de depuração em `%USERPROFILE%\.android\debug.keystore`. O script procura o SDK em `ANDROID_HOME` ou em `%LOCALAPPDATA%\Android\Sdk`. É possível indicar outra pasta com `-Sdk`.

Antes de distribuir uma nova versão de teste, atualize `versionCode` e `versionName` no [manifesto](android/AndroidManifest.xml). Para atualizar instalações anteriores, preserve o identificador do pacote e a chave de assinatura. Depois de testar, copie o APK escolhido para `releases/android/`. Os APKs e as chaves ficam fora do controle de versão. A assinatura de depuração serve para testes locais.

### Adicionar um jogo

1. Crie uma pasta em `src/games/` com nome em minúsculas e hífens. Separe regras, renderização e controles quando o tamanho do jogo justificar.
2. Adicione o cartão, a seção, os estilos e os scripts em [index.html](index.html). Carregue as dependências antes dos consumidores. Mantenha a chamada de inicialização da coletânea por último.
3. Registre a entrada, a saída, o resumo e o medidor de FPS em [suite.js](src/core/suite.js). Use uma chave própria em `StorageBox`. Pause as animações e o áudio ao sair.
4. Coloque os arquivos necessários para jogar em `assets/`. URLs criadas por JavaScript partem do `index.html`. Referências dentro de CSS partem do próprio arquivo CSS.
5. O Android inclui `index.html` e os arquivos JS, CSS, JPG e WAV de `src/` e `assets/`. Para outros formatos, atualize o script de compilação, o tipo MIME da WebView e o teste de estrutura.
6. Inclua os novos testes em `tests/` e registre recursos carregados dinamicamente em [structure.cjs](tests/structure.cjs). Confira abertura, retorno ao menu e retomada da partida antes de gerar o pacote.
