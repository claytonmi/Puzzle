// Pré-processamento opcional no Node. O jogo usa somente o arquivo gerado.
// npm install meshoptimizer@0.23.0 three@0.180.0 jpeg-js@0.4.4
// node tools/ferrovia-assets.cjs steam.glb diesel.glb
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {MeshoptDecoder}=require('meshoptimizer');
const jpeg=require('jpeg-js');
const dir=path.resolve(path.dirname(require.resolve('three')),'../examples/jsm/libs/basis');

async function start(){
  // O pacote three é ESM, mas o transcodificador Basis distribuído nele é CommonJS.
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'basis-clube-'));
  const modulePath=path.join(temp,'basis.cjs');
  fs.copyFileSync(path.join(dir,'basis_transcoder.js'),modulePath);
  const basis=await require(modulePath)({wasmBinary:fs.readFileSync(path.join(dir,'basis_transcoder.wasm'))});
  fs.unlinkSync(modulePath);fs.rmdirSync(temp);
  basis.initializeBasis();
  await MeshoptDecoder.ready;
  for(const [i,engine] of ['vapor','diesel'].entries()){
    const file=fs.readFileSync(process.argv[i+2]),len=file.readUInt32LE(12);
    const j=JSON.parse(file.subarray(20,20+len)),bin=file.subarray(28+len);
    const streams=j.bufferViews.map(v=>{
      const e=v.extensions?.EXT_meshopt_compression;
      if(!e)return bin.subarray(v.byteOffset,v.byteOffset+v.byteLength);
      const dst=Buffer.alloc(e.count*e.byteStride);
      MeshoptDecoder.decodeGltfBuffer(dst,e.count,e.byteStride,bin.subarray(e.byteOffset,e.byteOffset+e.byteLength),e.mode,e.filter);
      return dst;
    });
    function tex(index){
      const k=new basis.KTX2File(streams[j.images[j.textures[index].extensions.KHR_texture_basisu.source].bufferView]);
      const width=k.getWidth(),height=k.getHeight(),data=Buffer.alloc(width*height*4);
      if(!k.startTranscoding()||!k.transcodeImage(data,0,0,0,13,0,-1,-1))throw Error('KTX2');
      k.close();k.delete();
      return 'data:image/jpeg;base64,'+jpeg.encode({data,width,height},index?78:92).data.toString('base64');
    }
    const groups=new Map(),verts=[],indices=[];
    const surfaces={body1:10,polished:11,brass:12,lampoff:13,lamp:13,copper:14,glass:15,fire:16,dial:17,red:18,mirror:19,chrome:11,screen:20};
    function stream(id){
      const a=j.accessors[id],v=j.bufferViews[a.bufferView],b=streams[a.bufferView].subarray(a.byteOffset||0);
      return {a,b,stride:v.byteStride||2};
    }
    function visit(id,origin=[0,0,0],group='body'){
      const node=j.nodes[id];
      if(node.rotation||node.matrix)throw Error('Transformação inesperada');
      const pos=origin.map((p,i)=>p+(node.translation?.[i]||0));
      if(/^(wheelset_\d|driver_\d|coupling_rod_[LR]|connecting_rod_[LR]|crosshead_[LR])$/.test(node.name))group=node.name;
      if(!groups.has(group))groups.set(group,{name:group,pivot:pos,indices:[]});
      if(node.mesh!=null)for(const primitive of j.meshes[node.mesh].primitives){
        const attr=primitive.attributes,pt=stream(attr.POSITION),norm=stream(attr.NORMAL);
        const uv=attr.TEXCOORD_0!=null?stream(attr.TEXCOORD_0):null;
        const surface=surfaces[j.materials[primitive.material].name.split('_').pop()];
        if(!surface||pt.a.componentType!==5122||norm.a.componentType!==5120)throw Error(node.name);
        const base=verts.length;
        for(let n=0;n<pt.a.count;n++){
          const v=Buffer.alloc(14);
          for(let k=0;k<3;k++){
            const x=pos[k]+pt.b.readInt16LE(n*pt.stride+k*2)/32767*node.scale[k];
            v.writeInt16LE(Math.round(x*2000),k*2);
            v[6+k]=norm.b[n*norm.stride+k];
          }
          v[9]=surface;
          if(uv)uv.b.copy(v,10,n*uv.stride,n*uv.stride+4);
          verts.push(v);
        }
        const dest=groups.get(group).indices;
        if(primitive.indices==null)for(let n=0;n<pt.a.count;n++)dest.push(base+n);
        else{
          const ids=stream(primitive.indices);
          if(ids.a.componentType!==5123)throw Error('Índices');
          for(let n=0;n<ids.a.count;n++)dest.push(base+ids.b.readUInt16LE(2*n));
        }
      }
      for(const child of node.children||[])visit(child,pos,group);
    }
    visit(j.scenes[0].nodes[0]);
    if(verts.length>65535)throw Error('Limite de vértices');
    const parts=[];
    for(const g of groups.values()){
      if(!g.indices.length)continue;
      parts.push([g.name,indices.length*2,g.indices.length,...g.pivot.map(p=>+p.toFixed(4))]);
      for(const k of g.indices)indices.push(k);
    }
    const data={parts,vertices:Buffer.concat(verts).toString('base64'),indices:Buffer.from(new Uint16Array(indices).buffer).toString('base64'),color:tex(0),metal:tex(2)};
    fs.writeFileSync(path.join(__dirname,'../assets/ferrovia/ferrovia-'+engine+'.js'),'// Tevy CC0 · ver docs/games/FERROVIA.md. Gerado por tools/ferrovia-assets.cjs\nwindow.serra_'+engine+'='+JSON.stringify(data)+';\n');
    console.log(engine,verts.length,indices.length/3,parts);
  }
}
start().catch(e=>{console.error(String(e).slice(0,260),e.stack.split('\n').slice(1,4));process.exitCode=1});
