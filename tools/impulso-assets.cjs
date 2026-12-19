// Execute na raiz do Clube Puzzle. Veja as versões em docs/games/IMPULSO.md.
const fs=require("fs"),path=require('path'),dir=path.resolve('node_modules');
const build=require("esbuild");
const items="WebGLRenderer,Scene,FogExp2,Color,Vector3,Vector2,Matrix4,Quaternion,Group,PerspectiveCamera,Mesh,HemisphereLight,DirectionalLight,PointLight,BufferGeometry,Float32BufferAttribute,PlaneGeometry,BoxGeometry,SphereGeometry,ConeGeometry,TorusGeometry,CylinderGeometry,LatheGeometry,MeshStandardMaterial,MeshBasicMaterial,MeshLambertMaterial,ShaderMaterial,TextureLoader,CanvasTexture,DataTexture,RepeatWrapping,LinearFilter,SRGBColorSpace,DoubleSide,BackSide,AdditiveBlending,InstancedMesh,Object3D,Sprite,SpriteMaterial,Points,PointsMaterial,Clock,MathUtils,LineSegments,LineBasicMaterial,GridHelper,MeshPhongMaterial,NormalBlending,EdgesGeometry,BufferAttribute,CircleGeometry,OctahedronGeometry";
const lib=build.buildSync({stdin:{contents:"export {"+items+"} from 'three';export {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';",resolveDir:process.cwd()},bundle:true,format:"iife",globalName:"ImpulsoTHREE",write:false,minify:true,legalComments:"none"});
const lic=fs.readFileSync(path.join(dir,'three/LICENSE'),'utf8');
const metal=fs.readFileSync('art/impulso/impulso-metal.jpg');
if(metal[0]!==255||metal[1]!==216)throw Error('textura');
const jpeg=require('jpeg-js'),img=jpeg.decode(metal),data=jpeg.encode(img,78).data;
fs.writeFileSync('assets/vendor/impulso-lib.js','/* Three.js 0.180.0\n'+lic+'*/\n'+lib.outputFiles[0].text+'\n// Poly Haven, Metal Plate 02 (CC0)\nvar impulsoMetal="data:image/jpeg;base64,'+data.toString('base64')+'";\n');
console.log(lib.outputFiles[0].text.length,data.length);
