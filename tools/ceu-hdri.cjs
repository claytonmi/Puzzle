// Converte o panorama HDR original no mapa de reflexos dos jogos.
// Execute na raiz do Clube Puzzle: node tools/ceu-hdri.cjs. Não usa pacotes externos.
const fs=require('node:fs'),zlib=require('node:zlib');
const file=fs.readFileSync('art/brigada/kloofendal_48d_partly_cloudy_puresky_2k.hdr');
let at=0;
function line(){const end=file.indexOf(10,at),s=file.toString('latin1',at,end);at=end+1;return s}
while(line()!=='');
const size=/^-Y (\d+) \+X (\d+)$/.exec(line());
if(!size)throw Error('Orientação do HDR não reconhecida');
const H=+size[1],W=+size[2],row=new Uint8Array(W*4);
const w=256,h=128,step=W/w,base=new Float64Array(w*h*3);
if(!Number.isInteger(step)||H/h!==step)throw Error('Use um panorama 2:1 com largura múltipla de 256');
for(let y=0;y<H;y++){
  if(file[at]!==2||file[at+1]!==2)throw Error('O HDR precisa usar RLE por canal');
  at+=4;
  for(let c=0;c<4;c++)for(let x=0;x<W;){
    let n=file[at++];
    if(n>128){n-=128;const v=file[at++];while(n--)row[4*x+++c]=v}
    else while(n--)row[4*x+++c]=file[at++];
  }
  for(let x=0;x<W;x++){
    const k=2**(row[4*x+3]-136)/step**2,o=((y/step|0)*w+(x/step|0))*3;
    for(let c=0;c<3;c++)base[o+c]+=row[4*x+c]*k;
  }
}
const lum=(a,i)=>a[i]*.2126+a[i+1]*.7152+a[i+2]*.0722;
let peak=0;
for(let i=3;i<base.length;i+=3)if(lum(base,i)>lum(base,peak))peak=i;
const sun={u:(peak/3%w+.5)/w,v:(Math.floor(peak/3/w)+.5)/h};
// Fonte reduzida para as convoluções: direção, ângulo sólido e cor.
const sw=128,sh=64,source=[];
for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){
  const a=(y+.5)/sh*Math.PI,b=(x+.5)/sw*2*Math.PI,rgb=[0,0,0];
  for(let j=0;j<4;j++)for(let c=0;c<3;c++)rgb[c]+=base[((y*2+(j>>1))*w+x*2+j%2)*3+c]/4;
  source.push([Math.sin(a)*Math.sin(b),Math.cos(a),Math.sin(a)*Math.cos(b),Math.sin(a),...rgb]);
}
// O lobo define a rugosidade. Na luz difusa, o disco solar é limitado porque
// cada jogo já tem uma luz direta apontada para o sol.
function blur(power,limit){
  const out=new Float64Array(sw*sh*3);
  source.forEach((d,i)=>{
    let r=0,g=0,b=0,total=0;
    for(const s of source){
      const dot=d[0]*s[0]+d[1]*s[1]+d[2]*s[2];
      if(dot<=0)continue;
      const k=dot**power*s[3];if(k<1e-7)continue;
      total+=k;r+=k*Math.min(limit,s[4]);g+=k*Math.min(limit,s[5]);b+=k*Math.min(limit,s[6]);
    }
    out.set([r/total,g/total,b/total],i*3);
  });
  // Ampliação bilinear para a mesma largura da faixa nítida.
  const wide=new Float64Array(w*h*3);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=(x+.5)/2-.5,v=Math.max(0,Math.min(sh-1,(y+.5)/2-.5)),i=Math.floor(u),j=Math.floor(v),f=u-i,q=v-j;
    const get=(a,b,c)=>out[(Math.min(sh-1,b)*sw+(a+sw)%sw)*3+c];
    for(let c=0;c<3;c++)wide[(y*w+x)*3+c]=(get(i,j,c)*(1-f)+get(i+1,j,c)*f)*(1-q)+(get(i,j+1,c)*(1-f)+get(i+1,j+1,c)*f)*q;
  }
  return wide;
}
const diffuse=blur(1,4),bands=[base,blur(160,1e9),blur(18,1e9),diffuse];
// A luz difusa que chega de cima vale 1. As outras faixas usam a mesma exposição.
const exposure=1/lum(diffuse,0);
// Codificação logarítmica de 14 pontos de exposição (2^-6 a 2^8) em 8 bits.
const raw=Buffer.alloc((w*3+1)*h*4);
bands.forEach((band,n)=>{
  for(let y=0;y<h;y++)for(let x=0;x<w*3;x++){
    const v=(Math.log2(Math.max(1e-9,band[y*w*3+x]*exposure))+6)/14;
    raw[(n*h+y)*(w*3+1)+1+x]=Math.round(255*Math.max(0,Math.min(1,v)));
  }
});
// Filtro Sub em cada linha do PNG, para reduzir o tamanho.
for(let y=0;y<h*4;y++){
  const o=y*(w*3+1);raw[o]=1;
  for(let x=w*3;x>3;x--)raw[o+x]-=raw[o+x-3];
}
function chunk(type,data){
  const b=Buffer.alloc(data.length+12);
  b.writeUInt32BE(data.length);b.write(type,4,'latin1');data.copy(b,8);
  b.writeUInt32BE(zlib.crc32(b.subarray(4,-4)),b.length-4);return b;
}
const head=Buffer.alloc(13);head.writeUInt32BE(w);head.writeUInt32BE(h*4,4);head[8]=8;head[9]=2;
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',head),
  chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);
fs.writeFileSync('assets/shared/ceu-hdri.js','// Kloofendal 48d Partly Cloudy Pure Sky, Poly Haven (CC0). Gerado por tools/ceu-hdri.cjs\n'+
  'const ceuHDRI={sol:'+JSON.stringify(sun)+',mapa:"data:image/png;base64,'+png.toString('base64')+'"};\n');
console.log('PNG',png.length,'sol',sun,'elevação',90-180*sun.v,'pico',(lum(base,peak)*exposure).toFixed(1),
  'difusa',[0,32,64,96,127].map(y=>[...diffuse.slice(y*w*3,y*w*3+3)].map(v=>+(v*exposure).toFixed(2)).join('/')).join(' '));
