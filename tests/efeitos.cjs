const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const ceu=Function(read('assets/shared/ceu-hdri.js')+';return ceuHDRI')();
const png=Buffer.from(ceu.mapa.split(',')[1],'base64');
// Quatro faixas de 256×128. O GLSL depende dessas medidas e de dimensões em potência de dois.
const w=png.readUInt32BE(16),h=png.readUInt32BE(20);
assert.deepEqual([w,h],[256,512]);
const size=png.readUInt32BE(33);
assert.equal(png.toString('latin1',37,41),'IDAT');
const raw=zlib.inflateSync(png.subarray(41,41+size)),row=w*3+1,pixels=[];
for(let y=0;y<h;y++){
  assert.equal(raw[y*row],1);
  const line=raw.subarray(y*row+1,(y+1)*row);
  for(let x=3;x<line.length;x++)line[x]+=line[x-3];
  pixels.push(line);
}
const light=v=>2**(v/255*14-6);
// O sol passa muito do branco comum e está na direção usada para alinhar as cenas.
const u=Math.floor(ceu.sol.u*w),v=Math.floor(ceu.sol.v*128);
assert.ok(light(pixels[v][u*3+1])>200);
// A luz difusa vinda de cima vale 1 e supera a que vem de baixo.
assert.ok(Math.abs(light(pixels[384][1])-1)<.05);
assert.ok(light(pixels[511][1])<.6);

// O giro leva o sol do panorama para o azimute da luz de cada jogo.
const source=read('src/core/efeitos.js');
const giro=Function('ceuHDRI','return '+source.match(/const giro=(.+);/)[1])(ceu);
for(const [x,z] of [[-.556,-.232],[-.57,.37],[-.53,.28],[8,6],[45,-25],[80,46]]){
  const at=Math.atan2(x,z)/(2*Math.PI)+.5+giro(x,z);
  assert.ok(Math.abs(at-ceu.sol.u)<1e-9);
}
// Os geradores de grão precisam de chaves equilibradas para entrar em qualquer shader.
const glsl=source.match(/const glsl=`([^`]+)`/)[1];
assert.equal(glsl.split('{').length,glsl.split('}').length);
console.log('Faixa dinâmica, orientação e alinhamento do céu HDRI OK');
