// Cena do vale. Um lote fixo para o terreno e outro para a ponte e o veículo.
function createBridgeWorld(width,height,canvas=document.createElement('canvas')){
  canvas.width=width;canvas.height=height;
  const gl=canvas.getContext('webgl',{alpha:false,antialias:true});
  if(!gl)return null;
  const program=gl.createProgram();
  function shader(type,source){
    const s=gl.createShader(type);
    gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec3 pos,rgb,norm;
    attribute float kind;
    uniform vec4 view;
    uniform vec2 orbit;
    varying vec3 p,c,n;
    varying float material,fog;
    void main(){
      n=norm;p=pos;c=rgb;material=kind;
      vec3 q=pos-vec3(view.xy,0.);
      float x=q.x*cos(orbit.x)-q.z*sin(orbit.x);
      float z=q.x*sin(orbit.x)+q.z*cos(orbit.x);
      float y=q.y*cos(orbit.y)-z*sin(orbit.y);
      float d=view.z-q.y*sin(orbit.y)-z*cos(orbit.y);
      fog=smoothstep(3.,37.,d-view.z);
      gl_Position=vec4(x*view.w*.72,y*view.w+.061111*d,1.008*d-.6,d);
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    varying vec3 p,c,n;
    varying float material,fog;
    uniform float clock;
    uniform vec4 view;
    uniform vec2 orbit;
    uniform sampler2D ceuFoto;
    const vec3 sol=vec3(-.526,.804,.278);
    ${Efeitos3D.glsl}
    float hash(vec2 v){
      vec3 a=fract(v.xyx*vec3(.1031,.1030,.0973));
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 v){
      vec2 f=fract(v),i=floor(v); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                 mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec3 color=c;
      vec3 olho=vec3(view.xy,0.)+view.z*vec3(sin(orbit.x)*cos(orbit.y),sin(orbit.y),cos(orbit.x)*cos(orbit.y));
      vec3 ray=normalize(p-olho),N=normalize(n+vec3(0.,.00001,0.));
      if(dot(N,ray)>0.)N=-N;
      if(material>2.5&&material<3.5){
        // O plano do fundo cobre uma janela larga do panorama, a partir do horizonte.
        vec3 d=normalize(vec3(p.x*.030,.015+max(0.,p.y+2.)*.036,-1.));
        vec3 foto=texture2D(ceuFoto,fxUV(d)).rgb;
        color=sqrt(min(fxDomo(foto*foto,d,1.),vec3(1.)));
        color=mix(color,vec3(.76,.88,.96),.7*(1.-smoothstep(.0,.2,d.y)));
        gl_FragColor=vec4(color,1.);return;
      }else if(material>1.5&&material<2.5){
        vec2 uv=p.xz;
        float ripple=noise(uv*vec2(4.,23.)+clock*.8);
        float wave=noise(uv*vec2(1.6,5.)-clock*.45+ripple*.35);
        float shallow=noise(uv*.48);
        color=mix(vec3(.035,.39,.47),vec3(.27,.82,.76),shallow);
        color+=vec3(.32,.22,.17)*(wave-.38)+.13*(ripple-.5);
        color+=.72*smoothstep(.78,.98,ripple)*smoothstep(.4,.7,wave);
        color+=.17*(1.-smoothstep(.0,.045,abs(wave-.52)));
        color*=.69+.31*smoothstep(.36,.65,abs(p.z-.65));
        vec3 onda=fxBump(vec3(0.,1.,0.),fxFractal(vec3(uv.x*1.5,clock*.6,uv.y*4.)).yzw,.10);
        color=fxSoma(color*.92,.55*fxBrilho(onda,ray,.12,.03));
      }else if(material>3.5){
        // Madeira com veios ao longo da peça e aço escovado.
        bool aco=material>4.5;
        vec4 g=fxFractal(p*(aco?vec3(34.,34.,9.):vec3(9.,26.,20.)));
        vec3 B=fxBump(N,g.yzw,aco?.10:.30);
        color*=(aco?.9:.72)+(aco?.2:.56)*g.x+.85*(dot(B,sol)-dot(N,sol));
        color=fxSoma(color,(aco?.8:.3)*fxBrilho(B,ray,aco?.35:.7,aco?.16:.04));
      }else if(material>.5){
        vec2 uv=p.xy+vec2(.49,.67)*p.z;
        float grain=noise(uv*5.)*.29+noise(uv*24.)*.21+noise(uv*90.)*.18;
        // A cor já traz a luz da face. O bump acrescenta só a diferença de cada grão.
        vec4 g=fxFractal(p*3.1),fino=fxRuido(p*17.);
        vec3 B=fxBump(N,g.yzw+.45*fino.yzw,.44);
        color*=.52+grain+.26*g.x+.9*(dot(B,sol)-dot(N,sol));
        color*=.80+.24*fxDifusa(B);
      }else color=fxSoma(color,.75*fxBrilho(N,ray,.22,.05));
      gl_FragColor=vec4(mix(color,vec3(.76,.88,.96),fog*.94),1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
  const uniform=name=>gl.getUniformLocation(program,name);
  const view=uniform('view'),orbit=uniform('orbit'),clock=uniform('clock');
  const attrs=['pos','rgb','kind','norm'].map(n=>gl.getAttribLocation(program,n));
  Efeitos3D.ligar(gl,program,0,-.53,.28);
  const foto=gl.createTexture(),imagem=new Image();
  gl.uniform1i(uniform('ceuFoto'),1);
  function enviarFoto(...dados){
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,foto);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,...dados);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  }
  enviarFoto(1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([120,150,190,255]));
  imagem.onload=()=>{if(!gl.isContextLost()){enviarFoto(gl.RGBA,gl.UNSIGNED_BYTE,imagem);canvas.dispatchEvent(new Event('ceupronto'))}};
  imagem.src=rescueTextures.sky;
  const fixed=gl.createBuffer(),moving=gl.createBuffer();
  let data=[],material=0,level,staticSize=0;
  function tri(a,b,c,color){
    const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];
    const u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];
    const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
    const light=material===2||material===3?1:.66+.42*Math.abs((-.53*nx+.81*ny+.28*nz)/(Math.hypot(nx,ny,nz)||1));
    const r=(color>>16)*light/255,g=((color>>8)&255)*light/255,bv=(color&255)*light/255;
    const k=1/(Math.hypot(nx,ny,nz)||1);
    for(const p of [a,b,c])data.push(p[0],p[1],p[2],r,g,bv,material,nx*k,ny*k,nz*k);
  }
  function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
  // Extrusão de um perfil no eixo de profundidade.
  function prism(profile,z,depth,col){
    const front=profile.map(([x,y])=>[x,y,z+depth/2]);
    const back=profile.map(([x,y])=>[x,y,z-depth/2]);
    for(let i=0;i<front.length;i++){
      const j=(i+1)%front.length;
      quad(front[i],front[j],back[j],back[i],col);
      if(i>=2){
        tri(front[0],front[i-1],front[i],col);
        tri(back[0],back[i-1],back[i],col);
      }
    }
  }
  function beam(x,y,u,v,z,h,d,col){
    const f=h*.5/(Math.hypot(u-x,v-y)||1),a=(y-v)*f,b=(u-x)*f;
    prism([[x+a,y+b],[u+a,v+b],[u-a,v-b],[x-a,y-b]],z,d,col);
  }
  function box(x,y,z,w,h,d,col){beam(x-w/2,y,x+w/2,y,z,h,d,col)}
  function asphalt(x,y,u,v,stress=0){
    beam(x,y-.06,u,v-.06,0,.12,.88,stress>.86?0xee4230:stress>.65?0xffa220:0x555968);
    const count=Math.max(1,Math.round((u-x)*2));
    for(let i=0;i<count;i++){
      const at=t=>[x+(u-x)*t,y+(v-y)*t+.008];
      beam(...at((i+.15)/count),...at((i+.74)/count),0,.012,.035,0xffde85);
    }
    for(const z of [-.421,.421]){
      beam(x,y,u,v,z,.055,.05,0xd4c9a6);
      beam(x,y+.128,u,v+.128,z,.023,.024,0x64756d);
      for(let i=0;i<count;i++)box(x+(u-x)*i/count,y+(v-y)*i/count+.061,z,.025,.15,.026,0x354451);
    }
  }
  function terrain(l){
    let seed=155+l.index*982;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    const n=l.n;
    if(l.roof.length){
      material=1;
      // Parede ao fundo e abóbada sobre a pista, com ancoragens duplas.
      box(n/2,2,-6,40,16,1,0x314056);
      box(n/2,3.4,0,n+15,2.54,12,0x635876);
      for(let x=-4;x<n+5;x+=.8){
        rock(x,-3,-3.9,1+rand(),3+rand()*3,false);
        const y=1.2+rand()*.95;
        prism([[x,2.5],[x+.76,2.5],[x+.29,y]],-2,.9,0x717589);
        box(x,y,-1.52,.05,.1,.06,0x6de3ff);
      }
      material=0;
      for(const x of l.roof){
        box(x,2.08,0,.35,.17,1.16,0xeaa42a);
        for(const z of [-.47,.47])box(x,2,z,.18,.3,.15,0xffcd55);
      }
    }
    material=3;
    quad([-55,-10,-48],[55,-10,-48],[55,47,-48],[-55,47,-48],0);
    material=2;
    quad([-48,-2.22,9],[48,-2.22,9],[48,-2.22,-47],[-48,-2.22,-47],0);
    material=1;
    function rock(x,y,z,r,h,green){
      const ring=(height,radius,offset)=>Array.from({length:9},(_,i)=>{
        const angle=i*Math.PI*2/9+offset,k=radius*(.82+rand()*.35);
        return [x+Math.cos(angle)*k,y+height+rand()*.22*r,z+Math.sin(angle)*k];
      });
      const low=ring(0,r,0),mid=ring(h*.61,r*.86,.19),high=ring(h,r*.64,.13);
      for(let i=0;i<9;i++){
        const j=(i+1)%9;
        quad(low[i],low[j],mid[j],mid[i],0xb9ad91);
        quad(mid[i],mid[j],high[j],high[i],i%3?0xc6b897:0xa8977c);
        tri(high[i],high[j],[x,y+h+.19*r,z],green?0x92ae48:0xe5d6b5);
      }
    }
    function tree(x,y,z,h){
      box(x,y+h*.23,z,.065,h*.48,.065,0x65442b);
      for(let k=0;k<3;k++)for(let i=0;i<7;i++){
        const base=a=>[x+h*(.29-.05*k)*Math.cos(a),y+h*(.19+.2*k),z+h*(.3-.05*k)*Math.sin(a)];
        tri(base(i*.898),base((i+1)*.898),[x,y+h*(.76+.2*k),z],[0x296241,0x478347,0x79a445][k]);
      }
    }
    for(const sign of [-1,1]){
      const shore=sign<0?0:n,top=sign<0?0:-l.exit;
      for(let i=0;i<13;i++){
        const z=-3.6-i*2.4,r=1.8+rand()*1.2;
        const x=shore+sign*(1.8+rand()*2+i*.34);
        const h=3+top+rand()*2.4+i*.18;
        rock(x,-2.9,z,r,h,true);
        for(let j=0;j<3;j++)tree(x+(rand()-.5)*r,h-2.62,z+rand()-.5,.65+rand()*.95);
      }
      for(let i=0;i<10;i++){
        const x=shore+sign*(.8+rand()*3);
        rock(x,-2.8,.7+rand()*3,.42+rand()*.66,.7+rand()*.67,false);
      }
      rock(shore+sign*3.7,-2.95,0,2.75,2.6+top,true);
      rock(shore+sign*1.65,-2.8,-1.8,1.27,2.9+top,true);
      material=0;
      const edge=shore+sign*5;
      asphalt(Math.min(shore,edge),top,Math.max(shore,edge),top);
      material=1;
      const x=shore+sign*.24;
      box(x,top/2-1.29,0,.48,top+2.32,1.05,0xd2c4a8);
      box(x,top-.22,0,.6,.18,1.16,0xa89e89);
      box(x,-2.13,0,.7,.29,1.32,0xb4b3a2);
      box(shore+sign*1.7,top-.24,0,3,.24,1,0xcebc9a);
      prism([[shore,top-.3],[shore+sign*1.16,top-.3],[shore+sign*.6,top-.64],[shore,top-1.36]],0,.99,0xb7ad93);
    }
    for(let i=0;i<9;i++)rock(n/2+(rand()-.5)*21,-3.2,-16-rand()*12,1+rand()*2,1.2+rand()*3,true);
    for(const x of l.bases)box(x,-2.16,0,.53,.32,1.2,0xe4d5b2);
    if(l.pier){
      box(l.pier,-1.21,0,.32,2.26,.84,0xb2a898);
      box(l.pier,-.2,0,.54,.2,1.04,0xe9d4b4);
      box(l.pier,-2.13,0,.6,.32,1.18,0xd6c29f);
    }
    material=0;
    box(n+.39,.52-l.exit,-.42,.04,1.13,.04,0xeae3d3);
    for(let i=0;i<5;i++)for(let j=0;j<4;j++)
      box(n+.44+i*.095,.99-l.exit-j*.095,-.42,.096,.096,.02,(i+j)%2?0x131927:0xffffff);
  }
  function vehicle(l,s){
    const angle=-s.angle,cs=Math.cos(angle),sn=Math.sin(angle);
    const pt=(x,y)=>[s.x+x*cs-y*sn,-s.y+x*sn+y*cs+.014];
    const part=(x,y,w,h,d,c,z=0)=>beam(...pt(x-w/2,y),...pt(x+w/2,y),z,h,d,c);
    const truck=l.kind==='truck',tractor=l.kind==='tractor',pickup=l.kind==='pickup';
    const paint=tractor?0x79b827:truck?0xf25623:pickup?0x00ada5:l.kind==='rally'?0xf12628:0xffb21b;
    const w=truck?1.31:1;
    part(0,.16,w,.13,.43,0x242830);
    part(0,.245,w,.19,.46,paint);
    if(truck){
      part(-.253,.5,.8,.57,.53,0xe8e5d7);
      part(-.253,.43,.8,.21,.54,0xb93420);
      for(let i=0;i<9;i++)part(-.62+i*.09,.51,.012,.51,.546,0xcebaa7);
    }
    const cx=truck ? .395:tractor?-.21:pickup ? .08:-.045;
    const roof=tractor ? .85:truck ? .66:.54;
    const size=tractor||truck||pickup ? .38:.52;
    prism([pt(cx-size*.55,.337),pt(cx-size*.44,roof),pt(cx+size*.36,roof),pt(cx+size*.65,.337)],0,.42,0x284866);
    part(cx,roof,size,.05,.47,paint);
    part(cx-.04,(roof+.33)/2,.033,roof-.33,.44,paint);
    part(cx-.02,roof-.053,size*.78,.036,.432,0x81cada);
    if(tractor){
      part(.19,.399,.55,.15,.41,0x8cc733);
      part(.23,.58,.04,.31,.045,0x282a30);
      part(-.22,.9,.09,.08,.1,0xff9211);
    }
    if(l.kind==='rally'){part(-.45,.39,.045,.16,.05,0x292935);part(-.45,.46,.14,.045,.53,0x222533)}
    for(const z of [-.19,.19]){
      part(w/2,.266,.04,.069,.08,0xfff9bf,z);
      part(-w/2,.253,.03,.063,.09,0xff2830,z);
    }
    const axle=l.spec.axle;
    for(const x of truck?[-axle,-axle+.236,axle]:[-axle,axle]){
      const r=tractor?(x<0 ? .217:.157):.12;
      for(const z of [-.226,.226]){
        function disk(radius,depth,col){
          const pts=[];
          for(let i=0;i<14;i++){
            const a=i*Math.PI/7-s.rotation;
            pts.push(pt(x+radius*Math.cos(a),r+radius*Math.sin(a)));
          }
          prism(pts,z,depth,col);
        }
        disk(r,.118,0x171a21);disk(r*.57,.124,tractor?0xffbd22:0xd5d9dc);
        disk(r*.29,.129,0x434656);
      }
    }
  }
  function drawBuffer(buffer,count){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    attrs.forEach((id,i)=>{
      gl.enableVertexAttribArray(id);
      gl.vertexAttribPointer(id,i===2?1:3,gl.FLOAT,false,40,[0,12,24,28][i]);
    });
    gl.drawArrays(gl.TRIANGLES,0,count);
  }
  function upload(buffer,usage){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),usage);
    const count=data.length/10;data.length=0;return count;
  }
  function render(l,s,unit){
    if(gl.isContextLost())return null;
    if(level!==l){
      terrain(l);staticSize=upload(fixed,gl.STATIC_DRAW);level=l;
    }
    gl.clearColor(.62,.81,.95,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const scale=s?Math.min(l.roof.length?114:144,width/(l.n+3.25)):unit;
    const progress=s?Math.max(0,Math.min(1,s.x/l.n)):0;
    const lift=s?(l.roof.length ? .27:Math.max(-.3,-s.y-1.35,-l.exit*.34)):0;
    const focus=s?Math.max(l.n/2+(progress-.5)*.78,s.x-width/scale*.33):l.n/2;
    gl.uniform4f(view,focus,lift,1040/scale,2080/height);
    const tilt=s?(l.roof.length ? .11:.228):0;
    gl.uniform2f(orbit,s ? .18-progress*.32:0,tilt);
    gl.uniform1f(clock,s?performance.now()*.001:0);
    drawBuffer(fixed,staticSize);
    if(s){
      for(const {a,b,type,stress,broken} of s.bars){
        const color=broken||stress>.85?0xf33a22:stress>.65?0xffa81b:type==='wood'?0xc07738:0x559641;
        material=type==='road'?0:type==='wood'?4:5;
        if(type==='road')asphalt(a.x,-a.y,b.x,-b.y,stress);
        else for(const z of [-.416,.416]){
          beam(a.x,-a.y,b.x,-b.y,z,.093,.082,color);
          beam(a.x,-a.y+.034,b.x,-b.y+.034,z,.021,.102,color);
        }
      }
      material=0;
      for(const p of s.nodes.values()){
        box(p.x,-p.y-.064,0,.09,.103,.94,0x41474a);
        box(p.x,-p.y,.469,.123,.123,.048,p.loose?0xf72e28:0x85897a);
      }
      for(const [a,b,top,bottom] of l.zones){
        const h=bottom-top;
        for(const x of [a,b])box(x,-top-h/2,-.54,.045,h,.045,0xff292c);
        for(const y of [top,bottom])box((a+b)/2,-y,-.54,b-a,.05,.05,0xff292c);
        for(let y=top+.21;y<bottom;y+=.32)
          beam(a,-y,b,-y+.19,-.54,.067,.045,0xf4393e);
        box((a+b)/2,-top-h/2,.55,.5,.46,.04,0xff1d29);
        box((a+b)/2,-top-h/2,.58,.36,.087,.025,0xffffff);
      }
      for(const car of s.cars)vehicle(l,car);
      drawBuffer(moving,upload(moving,gl.DYNAMIC_DRAW));
    }
    return canvas;
  }
  canvas.addEventListener('webglcontextlost',e=>e.preventDefault());
  canvas.addEventListener('webglcontextrestored',()=>{renderer.render=createBridgeWorld(width,height,canvas).render});
  const renderer={render,canvas};
  return renderer;
}
