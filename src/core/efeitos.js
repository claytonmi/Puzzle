// Efeitos comuns às cenas 3D: ruído procedural, bump mapping e céu HDRI.
// O mesmo GLSL serve aos jogos em WebGL direto e aos que usam Three.js.
const Efeitos3D=(()=>{
  const glsl=`
    uniform sampler2D fxCeu;
    uniform float fxGiro;
    // Ruído de valor em três dimensões. x é a altura (0 a 1) e yzw o gradiente exato.
    float fxHash(vec3 v){
      v=fract(v*.1031);v+=dot(v,v.zyx+31.32);
      return fract((v.x+v.y)*v.z);
    }
    vec4 fxRuido(vec3 v){
      vec3 i=floor(v),f=v-i;
      vec3 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
      float a=fxHash(i),b=fxHash(i+vec3(1,0,0)),c=fxHash(i+vec3(0,1,0)),d=fxHash(i+vec3(1,1,0));
      float e=fxHash(i+vec3(0,0,1)),g=fxHash(i+vec3(1,0,1)),h=fxHash(i+vec3(0,1,1)),j=fxHash(i+1.);
      float k1=b-a,k2=c-a,k3=e-a,k4=a-b-c+d,k5=a-c-e+h,k6=a-b-e+g,k7=b+c+e-a-d-g-h+j;
      return vec4(a+k1*u.x+k2*u.y+k3*u.z+k4*u.x*u.y+k5*u.y*u.z+k6*u.z*u.x+k7*u.x*u.y*u.z,
        du*vec3(k1+k4*u.y+k6*u.z+k7*u.y*u.z,k2+k5*u.z+k4*u.x+k7*u.z*u.x,k3+k6*u.x+k5*u.y+k7*u.x*u.y));
    }
    // Três oitavas. Cada uma dobra a frequência e reduz a amplitude pela metade.
    vec4 fxFractal(vec3 v){
      vec4 a=fxRuido(v),b=fxRuido(v*2.03+17.1),c=fxRuido(v*4.11+41.7);
      return vec4(a.x*.57+b.x*.28+c.x*.15,a.yzw*.57+b.yzw*.57+c.yzw*.6);
    }
    // Apaga o relevo quando os grãos ficam menores que alguns pixels.
    float fxFoco(float distancia,float frequencia){
      return 1.-smoothstep(90.,340.,distancia*frequencia);
    }
    // Bump mapping: inclina a normal contra o gradiente da altura, sem mudar a malha.
    vec3 fxBump(vec3 N,vec3 gradiente,float forca){
      return normalize(N-forca*(gradiente-N*dot(gradiente,N)));
    }
    vec2 fxUV(vec3 d){
      return vec2(atan(d.x+.00001,d.z)*.15915494+.5+fxGiro,acos(clamp(d.y,-1.,1.))*.31830989);
    }
    // Faixas do mapa: 0 nítida, 1 polida, 2 fosca e 3 luz difusa. Saída em luz linear.
    vec3 fxHDR(vec3 d,float faixa){
      vec2 uv=fxUV(d);
      uv.y=(clamp(uv.y*128.,.5,127.5)+128.*faixa)/512.;
      return exp2(texture2D(fxCeu,uv).rgb*14.-6.);
    }
    vec3 fxDifusa(vec3 N){return fxHDR(N,3.);}
    vec3 fxReflexo(vec3 d,float rugosidade){
      float r=clamp(rugosidade,0.,1.)*2.,a=min(1.,floor(r));
      vec3 cor=mix(fxHDR(d,a),fxHDR(d,a+1.),r-a);
      // O panorama só tem céu. Abaixo do horizonte entra a luz rebatida pelo solo.
      return min(cor,vec3(24.))*mix(vec3(.30,.27,.23),vec3(1.),smoothstep(-.22,.08,d.y));
    }
    vec3 fxBrilho(vec3 N,vec3 raio,float rugosidade,float f0){
      float f=f0+(1.-f0)*(1.-rugosidade)*pow(1.-clamp(dot(N,-raio),0.,1.),5.);
      return fxReflexo(reflect(raio,N),rugosidade)*f;
    }
    // A foto dá o detalhe das nuvens. O HDR devolve a intensidade do sol e das bordas.
    vec3 fxDomo(vec3 foto,vec3 d,float dia){
      vec3 forte=max(fxHDR(d,0.)-2.4,0.)*.22+max(fxHDR(d,1.)-1.2,0.)*.05;
      return foto*mix(1.,1.45,dia)+min(forte,vec3(3.))*dia;
    }
    // Soma luz linear a uma cor que já está pronta para a tela.
    vec3 fxSoma(vec3 cor,vec3 luz){return sqrt(min(max(cor,0.)*max(cor,0.)+luz,vec3(1.)));}
  `;
  const imagem=new Image();
  const pronto=new Promise(ok=>{imagem.onload=()=>ok(true);imagem.onerror=()=>ok(false)});
  imagem.src=ceuHDRI.mapa;
  // Gira o panorama para o sol coincidir com a luz direta de cada cena.
  const giro=(x,z)=>ceuHDRI.sol.u-Math.atan2(x,z)/(2*Math.PI)-.5;

  // Para programas WebGL próprios. Chame com o programa em uso.
  function ligar(gl,program,unidade,x,z){
    const tex=gl.createTexture();
    gl.uniform1i(gl.getUniformLocation(program,'fxCeu'),unidade);
    gl.uniform1f(gl.getUniformLocation(program,'fxGiro'),giro(x,z));
    function enviar(...dados){
      gl.activeTexture(gl.TEXTURE0+unidade);gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,...dados);
      for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    }
    if(imagem.complete&&imagem.naturalWidth){enviar(gl.RGBA,gl.UNSIGNED_BYTE,imagem);return}
    // Luz neutra até a imagem abrir.
    enviar(1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([105,107,112,255]));
    pronto.then(ok=>{if(ok&&!gl.isContextLost())enviar(gl.RGBA,gl.UNSIGNED_BYTE,imagem)});
  }

  // Para as cenas em Three.js. fxForca regula o HDRI e fxDetalhe liga o grão. Os uniforms são compartilhados por todos os materiais.
  function tres(T,x,z){
    const mapa=new T.TextureLoader().load(ceuHDRI.mapa);
    mapa.flipY=false;mapa.generateMipmaps=false;mapa.minFilter=T.LinearFilter;mapa.wrapS=T.RepeatWrapping;
    const uniforms={fxCeu:{value:mapa},fxGiro:{value:giro(x,z)},fxForca:{value:1},fxDetalhe:{value:1},fxTempo:{value:0}};
    // freq: grãos por unidade em cada eixo; bump: inclinação; f0 e rugosidade: reflexo;
    // cor: variação do tom; mundo: ruído preso ao cenário; onda: relevo animado.
    function material(mat,{freq=6,bump=.1,f0=.04,rugosidade=.5,cor=.08,mundo=false,onda=false}={}){
      const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey()+'-fx'+Number(mundo)+Number(onda);
      const escala=new T.Vector3(...(Array.isArray(freq)?freq:[freq,freq,freq]));
      const nivel={x:bump,y:f0,z:rugosidade,w:cor};
      mat.customProgramCacheKey=()=>key;
      mat.onBeforeCompile=(shader,engine)=>{
        compile.call(mat,shader,engine);
        Object.assign(shader.uniforms,uniforms,{fxFreq:{value:escala},
          fxNivel:{value:new Float32Array([nivel.x,nivel.y,nivel.z,nivel.w])}});
        shader.vertexShader='varying vec3 fxP;\n'+shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\nfxP='+(mundo?'(modelMatrix*vec4(position,1.)).xyz':'position')+';');
        shader.fragmentShader=`varying vec3 fxP;uniform vec3 fxFreq;uniform float fxNivel[4];
          uniform float fxForca,fxTempo,fxDetalhe;${mundo?'':'uniform mat3 normalMatrix;'}\n`+
          shader.fragmentShader.replace('#include <common>','#include <common>\n'+glsl)
          .replace('#include <color_fragment>',`#include <color_fragment>
            float fxMaior=max(fxFreq.x,max(fxFreq.y,fxFreq.z));
            float fxPerto=fxDetalhe*fxFoco(length(vViewPosition),fxMaior);
            vec4 fxAltura=vec4(.5,0.,0.,0.);
            if(fxPerto>0.)fxAltura=fxFractal(fxP*fxFreq${onda?'+vec3(0.,fxTempo,0.)':''});
            diffuseColor.rgb*=1.+fxNivel[3]*2.*fxPerto*(fxAltura.x-.5);`)
          .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
            normal=fxBump(normal,${mundo?'mat3(viewMatrix)':'normalMatrix'}*(fxAltura.yzw*fxFreq/fxMaior),fxNivel[0]*fxPerto);`)
          .replace('#include <lights_fragment_begin>',`#include <lights_fragment_begin>
            vec3 fxLuz=fxDifusa(inverseTransformDirection(normal,viewMatrix));
            irradiance*=mix(vec3(1.),.66+.6*mix(vec3(dot(fxLuz,vec3(.21,.72,.07))),fxLuz,.45),fxForca);`)
          .replace('#include <opaque_fragment>',`
            outgoingLight+=fxForca*fxBrilho(inverseTransformDirection(normal,viewMatrix),
              inverseTransformDirection(-normalize(vViewPosition),viewMatrix),fxNivel[2],fxNivel[1]);
            #include <opaque_fragment>`);
      };
      return mat;
    }
    return {uniforms,material,dispose(){mapa.dispose()}};
  }
  return {glsl,pronto,ligar,tres};
})();
// O Céu de Fogo roda em um iframe e lê o panorama pela janela principal.
window.panoramaCeu=rescueTextures.sky;
