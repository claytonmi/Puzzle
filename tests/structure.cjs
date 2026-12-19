const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {Script} = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');

// O Android diferencia maiúsculas de minúsculas mesmo quando o Windows não diferencia.
const files = new Set();
function collect(folder) {
  for (const item of fs.readdirSync(path.join(root, folder), {withFileTypes: true})) {
    const file = folder + '/' + item.name;
    if (item.isDirectory()) collect(file);
    else if (item.isFile() && !file.endsWith('.md')) {
      assert.match(file, /^[a-zA-Z0-9_/-]+\.(js|css|jpg|wav)$/, 'Caminho incompatível com a WebView: ' + file);
      files.add(file);
      if (file.endsWith('.js')) new Script(read(file), {filename: file});
    }
  }
}
collect('src');
collect('assets');

const used = new Set();
function asset(file) {
  assert.ok(files.has(file), 'Arquivo ausente ou capitalização incorreta: ' + file);
  used.add(file);
}
for (const [, file] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
  if (!file.startsWith('#') && !file.startsWith('https://')) asset(file);
}
const suite = read('src/core/suite.js');
for (const [, file] of suite.matchAll(/\bsrc=["']([^"']+\.js)["']/g)) asset(file);

const train = read('src/games/ferrovia/ferrovia-3d.js');
const modelPath = train.match(/script\.src='([^']+)'\+key\+'\.js'/);
assert.ok(modelPath, 'Confira o carregamento das locomotivas');
for (const engine of ['diesel', 'vapor']) asset(modelPath[1] + engine + '.js');
for (const [, file] of read('src/games/ferrovia/ferrovia.js').matchAll(/'([^']+\.wav)'/g)) asset(file);
const photos = read('src/games/quebra-cabeca/jigsaw.js').match(/src:'([^']+\/)'/);
assert.ok(photos, 'Confira o caminho da galeria');
for (let n = 1; n <= 10; n++) asset(photos[1] + String(n).padStart(2, '0') + '.jpg');
assert.deepEqual([...files].filter(file => !used.has(file)), [], 'Recursos sem referência. Confira também os carregamentos dinâmicos.');

const buttons = [...html.matchAll(/<button class="game [^"]+" id="(open\w+)"/g)];
for (const [, id] of buttons) {
  assert.ok(suite.includes("$('" + id + "').onclick"), 'Jogo sem navegação: ' + id);
}
assert.equal(buttons.length, fs.readdirSync(path.join(root, 'src/games'), {withFileTypes: true}).filter(x => x.isDirectory()).length);
console.log(buttons.length + ' jogos e ' + files.size + ' arquivos locais verificados.');
