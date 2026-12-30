function createRescueScene(canvas){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:true});
  if(!gl)return ()=>{document.getElementById('rsHelp').textContent='Ative o WebGL para voar neste dispositivo.';document.getElementById('rsGo').hidden=true};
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
    uniform vec2 orbit,framing;
    varying vec3 p,c,normal;
    uniform float shadow;
    varying float material;
    void main(){
      p=pos;c=rgb;material=kind;normal=norm;
      if(kind==5.){
        // A copa se volta para a câmera sem revelar os planos cruzados de perto.
        float size=1.-smoothstep(270.,415.,length(view.xz-p.xz));
        p.y*=size;
        p.xz+=size*norm.x*vec2(cos(view.w),-sin(view.w));
        float tilt=min(.54,max(0.,view.y-p.y)/max(5.,length(view.xz-p.xz))*.42);
        p.xz+=size*tilt*norm.z*vec2(sin(view.w),cos(view.w));
      }
      if(shadow>0.){p.xz+=vec2(.69,.29)*(p.y-shadow);p.y=shadow;}
      vec3 q=p-view.xyz;
      float x=q.x*cos(view.w)-q.z*sin(view.w);
      float z=q.x*sin(view.w)+q.z*cos(view.w);
      float y=q.y*cos(orbit.y)+z*sin(orbit.y);
      float d=z*cos(orbit.y)-q.y*sin(orbit.y);
      gl_Position=vec4(x*1.65/max(.78,orbit.x),y*1.65*min(1.,orbit.x/.78),1.0002*d-.65,d);
      gl_Position.xy+=d*framing;
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    varying vec3 p,c,normal;
    uniform float shadow;
    varying float material;
    uniform float clock;
    uniform sampler2D sky,rock,grass,pine,turbulence,horizon,groundLight;
    uniform vec4 view;
    uniform vec3 lake;
    uniform float relevo;
    ${Efeitos3D.glsl}
    vec3 environment(vec3 ray){
      vec3 foto=texture2D(sky,fxUV(ray)).rgb;
      return sqrt(min(fxDomo(foto*foto,ray,1.),vec3(1.)));
    }
    float cloud(vec2 q){return texture2D(turbulence,q).r;}
    // Iluminação em espaço de mundo. A mesma direção define o brilho e as sombras.
    const vec3 lightDir=vec3(-.556,.798,-.232);
    vec3 finish(vec3 base,vec3 ray,vec3 norm,float gloss){
      vec3 N=normalize(norm);
      if(dot(N,ray)>0.)N=-N;
      float key=max(dot(N,lightDir),0.);
      vec3 ambient=mix(vec3(.35,.30,.24),vec3(.58,.67,.78),N.y*.5+.5);
      ambient*=.66+.36*fxDifusa(N);
      vec3 painted=base*(ambient+vec3(.72,.62,.46)*key);
      return fxSoma(painted,gloss*fxBrilho(N,ray,.62-.4*gloss,.055));
    }
    vec3 relief(vec3 q,vec3 normal){
      vec3 w=pow(abs(normal),vec3(4.));
      w/=max(.001,w.x+w.y+w.z);
      vec3 x=texture2D(rock,q.zy*.048).rgb;
      vec3 z=texture2D(rock,q.xy*.048).rgb;
      vec3 top=texture2D(rock,q.xz*.048).rgb;
      return x*w.x+z*w.z+top*w.y;
    }
    void main(){
      float fog=smoothstep(72.,1190.,1./gl_FragCoord.w);
      vec3 color=c;
      float alpha=1.;
      vec3 ray=normalize(p-view.xyz);
      vec3 N=normalize(normal+vec3(0.,.00001,0.));
      if(shadow>0.){
        gl_FragColor=vec4(.016,.034,.051,.44);
        return;
      }
      // Relevo procedural do cenário. As peças móveis ficam lisas para o grão não escorregar.
      float longe=1./gl_FragCoord.w;
      vec4 grao=vec4(.5,0.,0.,0.);
      if(relevo>0.&&(material<1.5||material>8.5&&material<9.5||material>13.5&&material<14.5)){
        bool solo=material>.5&&material<1.5;
        float freq=solo?.34:material>13.5?2.6:1.9,perto=fxFoco(longe,freq);
        if(perto>0.){
          grao=fxFractal(p*freq);
          float forca=solo?.16+.3*smoothstep(.12,.5,1.-abs(N.y)):material>13.5?.09:material>8.5?.24:.05;
          N=fxBump(N,grao.yzw,forca*perto);
          grao.x=mix(.5,grao.x,perto);
        }
        // Ondulações largas dão volume às encostas distantes.
        if(solo&&longe<900.)N=fxBump(N,fxRuido(p*.052).yzw,.34*smoothstep(2.,24.,p.y)*(1.-smoothstep(500.,900.,longe)));
      }
      if(material>14.5){
        float edge=length(c.xy-.5)+.44*(cloud(c.xy*.44+vec2(c.z,-clock*.12))-.5);
        alpha=(1.-smoothstep(.17,.5,edge))*(1.-smoothstep(.48,1.,c.z))*.83;
        color=mix(vec3(1.,.21,.015),vec3(1.,.72,.23),c.z);
      }else if(material>13.5){
        vec2 plane=vec2(p.x*.87+p.z*.5,p.y);
        float patina=texture2D(rock,plane*.13).r;
        color=finish(c*(.72+.14*grao.x+.35*patina+.067*cloud(plane*vec2(.18,.031))),ray,N,.11);
        color*=.69+.31*smoothstep(0.,1.7,p.y);
      }else if(material>12.5){
        float r=length(c.xy-.5)*2.;
        alpha=clamp(1.-r,0.,1.)*c.z;
        color=vec3(1.,.47,.09);
      }else if(material>10.5){
        // Desfoque angular da hélice. A ponta amarela acompanha o giro.
        float r=length(c.xy);
        float arc=cos(4.*atan(c.x,c.y+.000001)-c.z*4.-r*.35);
        color=mix(vec3(.055,.073,.083),vec3(1.,.71,.17),smoothstep(.91,.94,r));
        alpha=(.085+.19*pow(max(0.,arc),5.))*smoothstep(.1,.24,r)*(1.-smoothstep(.97,1.,r));
      }else if(material>9.5){
        float mist=cloud(c.xy*.52+clock*.14);
        alpha=(1.-smoothstep(.14,.52,length(c.xy-.5)))*c.z*mist;
        color=mix(vec3(.62,.84,.94),vec3(1.),mist);
      }else if(material>8.5){
        float grain=texture2D(rock,p.xz*.165).r;
        color=finish(c*(.44+.5*grain+.3*grao.x),ray,N,.04);
      }else if(material>7.5){
        vec3 reflected=reflect(ray,N);
        vec3 env=environment(reflected);
        env=mix(vec3(.08,.18,.21),env,smoothstep(-.22,.14,reflected.y));
        color=mix(c,env,.31+.52*pow(1.-abs(dot(ray,N)),3.));
      }else if(material>6.5){
        vec2 q=c.xy;
        float f=cloud(vec2(q.x*.36+c.z,q.y*.32-clock*.44));
        float a=cloud(vec2(q.x*.76,q.y*.6-clock*.36+c.z));
        float heat=1.-q.y-abs(q.x-.5+(.5-f)*.37)*1.65+(a-.5)*.86;
        alpha=smoothstep(-.16,.12,heat)*smoothstep(0.,.09,q.y)*(1.-smoothstep(.34,.5,abs(q.x-.5)))*(1.-smoothstep(.65,1.,q.y));
        color=mix(vec3(.88,.11,.018),vec3(1.,.59,.025),smoothstep(.04,.47,heat));
        color=mix(color,vec3(1.,.996,.76),smoothstep(.49,.88,heat));
      }else if(material>5.5){
        vec2 q=c.xy;
        float f=cloud(q*.32+vec2(c.z,-clock*.06));
        float edge=length(q-.5)+(.5-f)*.46;
        alpha=(1.-smoothstep(.2,.49,edge))*(1.-smoothstep(.55,1.,c.z))*.83;
        color=mix(vec3(.105,.085,.08),vec3(.71,.70,.66),clamp(q.y*.45+c.z*.5+f*.36-.22,0.,1.));
        color+=vec3(.48,.115,.01)*(1.-smoothstep(.0,.23,c.z));
      }else if(material>4.5){
        vec4 needle=texture2D(pine,vec2(c.x,1.-c.y));
        if(needle.a<.42)discard;
        float edge=fract(c.x*4.)-.5;
        float sun=(cos(view.w)*lightDir.x-sin(view.w)*lightDir.z)*edge;
        color=needle.rgb/max(.56,needle.a)*c.z*(.66+.54*c.y+sun*.65);
        color*=.84+.27*cloud(p.xz*.002+clock*.0004);
      }else if(material>3.5){
        gl_FragColor=vec4(c,1.);return;
      }else if(material>2.5){
        vec3 skyColor=environment(ray);
        gl_FragColor=vec4(mix(skyColor,vec3(.80,.87,.93),.62*(1.-smoothstep(.0,.30,ray.y))),1.);
        return;
      }else if(material>1.5){
        vec2 uv=p.xz;
        float a=cloud(uv*vec2(.021,.086)+clock*.038);
        float b=cloud(uv*vec2(.047,.18)-clock*.068);
        vec3 ripples=normalize(vec3((a-.5)*.22,1.,(b-.5)*.29));
        float calma=fxFoco(longe,.55);
        if(calma>0.)ripples=fxBump(ripples,fxFractal(vec3(uv.x*.34,clock*.55,uv.y*.55)).yzw,.085*calma);
        vec3 r=reflect(ray,ripples);
        float shore=smoothstep(lake.z-15.,lake.z+1.,length(p.xz-lake.xy)+a*2.);
        vec3 depth=mix(vec3(.019,.28,.34),vec3(.19,.66,.57),shore);
        vec3 env=environment(r);
        float refl=texture2D(horizon,vec2(.5+atan(r.x,r.z)*.159155,.5)).r;
        env=mix(vec3(.15,.25,.22),env,smoothstep(refl-.04,refl+.04,r.y));
        float chop=cloud(uv*vec2(.19,.43)+clock*.094);
        color=mix(depth,env,.23+.75*pow(1.-abs(ray.y),2.));
        color+=.25*(chop-.5)*vec3(.62,.87,1.);
        color+=vec3(.83,.96,1.)*smoothstep(.78,.93,chop)*shore*.55;
        color=fxSoma(color,.05*max(fxReflexo(r,.18)-1.5,0.));
        color+=(b-.5)*.10+shore*smoothstep(.71,.95,a)*.31;
      }else if(material>.5){
        float n=cloud(p.xz*.007);
        vec3 field=texture2D(grass,p.xz*.026).rgb;
        field*=vec3(.98,1.12,.78)*(.76+.46*n);
        vec3 stone=relief(p,N);
        float slope=1.-abs(N.y);
        color=mix(field,stone*.98,smoothstep(12.,50.,p.y+38.*slope+26.*(n-.5)));
        color=mix(color,vec3(.93,.95,.99),smoothstep(86.,113.,p.y+n*36.-slope*44.));
        color=finish(color*(.61+.3*grao.x+.56*texture2D(grass,p.xz*.1).g),ray,N,.03);
        color*=vec3(.96,1.,1.06)*(.80+.38*cloud(p.xz*.002+clock*.0004));
        color*=.83+.29*smoothstep(.1,.85,cloud(p.xz*.032));
      }else{
        color=finish(color,ray,N,.75);
      }
      if(material<1.5||material>4.5&&material<5.5||material>8.5&&material<9.5){
        vec4 stamp=texture2D(groundLight,p.xz/1536.+.5);
        color*=mix(1.,stamp.g,1.-smoothstep(.1,5.,p.y));
        color+=stamp.r*vec3(.64,.195,.032)*(.85+.15*sin(clock*21.+p.x));
      }
      vec3 haze=mix(vec3(.67,.78,.89),vec3(1.,.87,.68),pow(max(dot(ray,lightDir),0.),3.));
      gl_FragColor=vec4(mix(color,haze,fog*.78),alpha);
    }
`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
  const uniform=name=>gl.getUniformLocation(program,name);
  // Texturas locais, com mipmaps para reduzir a cintilação à distância.
  let seed=183;
  const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
  Efeitos3D.ligar(gl,program,7,-.556,-.232);
  const relevo=uniform('relevo');
  const textureUnits=[];
  function texture(name,unit,source,placeholder){
    const tex=textureUnits[unit]??(textureUnits[unit]=gl.createTexture());
    gl.uniform1i(uniform(name),unit);
    function bind(){
      gl.activeTexture(gl.TEXTURE0+unit);
      gl.bindTexture(gl.TEXTURE_2D,tex);
    }
    function upload(image){
      bind();
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    }
    if(typeof source!=='string'){upload(source);return}
    bind();
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([...placeholder,255]));
    const img=new Image();
    img.onload=()=>{if(!gl.isContextLost()){upload(img);if(lastScene)render(...lastScene)}};
    img.src=source;
  }
  let lastScene;
  texture('sky',0,rescueTextures.sky,[120,184,227]);
  texture('grass',1,rescueTextures.grass,[112,134,74]);
  texture('rock',2,rescueTextures.rock,[147,145,131]);
  function pineTexture(){
    // Quatro copas com galhos irregulares. Todas usam a mesma textura.
    const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
    const ctx=cv.getContext('2d');
    ctx.lineCap='round';
    function limb(x,y,u,v,w,col){
      ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();
    }
    for(let i=0;i<4;i++){
      const cx=i*256+128;
      const hues=[
        ['#152c22','#224333','#35583d','#608044','#88a44e'],
        ['#112922','#233d36','#335847','#456c4f','#73915f'],
        ['#1b3418','#2f501e','#446134','#658037','#9a9f4e'],
        ['#1c321e','#2c5127','#3e622f','#738943','#889e50']
      ][i];
      limb(cx,504,cx,99,11,'#503f2c');
      limb(cx-3,505,cx-3,96,3,'#8d7855');
      if(i<2){
        for(let j=0;j<117;j++){
          const y=(i?391:435)-j*(i?3.2:3.59),side=j%2?1:-1;
          const len=(.25+.73*random())*(y*(i?.26:.23)+10);
          const down=len*(.09+random()*.43);
          limb(cx,y,cx+len*side,y+down,2.5,'#263023');
          const tint=random()*.65+(side<0?.4:0);
          for(let k=0;k<55;k++){
            const t=random(),u=cx+t*len*side,v=y+down*t+random()*7;
            const size=(.4+.6*random())*(1.18-t*.6)*Math.min(1,y/72);
            const light=(t+tint+random()*.85)*1.72;
            limb(u,v,u+side*size*14,v+size*(random()*45-14),1.3+3.9*size,hues[Math.min(4,Math.floor(light))]);
          }
        }
      }else{
        for(let j=0;j<128;j++){
          const v=random()*2-1;
          const x=cx+(random()-.5)*185*Math.sqrt(1-v*v),y=211+v*164;
          limb(cx,427,x,y,4,'#453824');
        }
        for(let j=0;j<96;j++){
          const a=j%9/9*tau;
          const x=cx+sin(a)*64+(random()-.5)*51,y=215+cos(a)*125+(random()-.5)*99;
          for(let k=0;k<120;k++){
            const d=random()*34,t=random()*tau,dy=d*sin(t);
            const light=1.9+random()*1.7-dy/21-(y-130)/190-(x-cx)/130;
            ctx.fillStyle=hues[Math.max(0,Math.min(4,Math.floor(light)))];
            ctx.beginPath();ctx.arc(x+d*cos(t),y+dy,1.7+random()*4,0,tau);ctx.fill();
          }
        }
      }
    }
    return cv;
  }
  function noiseTexture(){
    const cv=document.createElement('canvas');cv.width=cv.height=256;
    const ctx=cv.getContext('2d'),image=ctx.createImageData(256,256);
    const field=new Float32Array(65536);
    for(let n=8;n<=256;n*=2){
      const values=Float32Array.from({length:n*n},()=>random()-.5);
      for(let j=0;j<65536;j++){
        const x=(j%256)*n/256,y=(j>>8)*n/256,u=x%1,v=y%1;
        const get=(a,b)=>values[((Math.floor(y)+b)%n)*n+(Math.floor(x)+a)%n];
        field[j]+=((get(0,0)*(1-u)+get(1,0)*u)*(1-v)+(get(0,1)*(1-u)+get(1,1)*u)*v)*Math.pow(8/n,.74);
      }
    }
    for(let j=0;j<65536;j++){image.data[j*4]=128+field[j]*232;image.data[j*4+3]=255}
    ctx.putImageData(image,0,0);return cv;
  }
  // Mapa de luz estático da floresta e da base. Só os focos mudam durante o voo.
  const shade=document.createElement('canvas');
  shade.width=shade.height=1024;
  const shadeCtx=shade.getContext('2d');
  const lightmap=gl.createTexture();
  gl.uniform1i(uniform('groundLight'),5);
  let lastMask=-1;
  function paintLighting(m,out){
    const ctx=shadeCtx;
    ctx.save();
    ctx.setTransform(2/3,0,0,2/3,512,512);
    if(lastMask===-1){
      ctx.fillStyle='#00ff00';
      ctx.fillRect(-768,-768,1536,1536);
      ctx.fillStyle='#00190088';
      for(const [x,z,h] of trees){
        ctx.beginPath();
        ctx.ellipse(x+h*.31,z+h*.13,h*.55,h*.19,.4,0,tau);
        ctx.fill();
      }
      ctx.save();
      ctx.translate(m.base.x,m.base.z);ctx.rotate(-m.runway);
      function shadow(x,z,w,d,h){
        const dx=h*(.69*cos(m.runway)-.29*sin(m.runway));
        const dz=h*(.69*sin(m.runway)+.29*cos(m.runway));
        ctx.beginPath();
        for(let i=0;i<=6;i++)ctx.rect(x-w/2+dx*i/6,z-d/2+dz*i/6,w,d);
        ctx.fill();
      }
      shadow(-17,12,14,18,6);shadow(17,12,14,18,6);shadow(15,28,7,7,14);
      ctx.restore();
      trees.length=0;
    }
    m.fires.forEach(({x,z},i)=>{
      if(lastMask!==-1&&!((out^lastMask)&(1<<i)))return;
      ctx.fillStyle='#00ff00';ctx.fillRect(x-21,z-21,42,42);
      const gradient=ctx.createRadialGradient(x,z,2,x,z,20);
      const burnt=out&(1<<i);
      gradient.addColorStop(0,burnt?'#002e00':'#ff4000');
      gradient.addColorStop(.44,burnt?'#004500':'#c09100');
      gradient.addColorStop(1,'#00ff0000');
      ctx.fillStyle=gradient;ctx.fillRect(x-21,z-21,42,42);
    });
    ctx.restore();
    gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,lightmap);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,shade);
    gl.generateMipmap(gl.TEXTURE_2D);lastMask=out;
  }
  const trees=[];
  function skyline(m){
    const cv=document.createElement('canvas');cv.width=512;cv.height=2;
    const ctx=cv.getContext('2d');
    for(let i=0;i<cv.width;i++){
      const a=tau*(i/cv.width-.5);
      let high=.038;
      for(const peak of m.mountains){
        const dx=peak.x-m.lake.x,dz=peak.z-m.lake.z;
        const lateral=dx*cos(a)-dz*sin(a),distance=dx*sin(a)+dz*cos(a);
        if(distance>0)high=Math.max(high,peak.h/distance*Math.max(0,1-(lateral/peak.r)**2)**2);
      }
      ctx.fillStyle='rgb('+Math.round(244*high)+',0,0)';ctx.fillRect(i,0,1,2);
    }
    return cv;
  }
  const framing=uniform('framing');
  const shadowHeight=uniform('shadow');
  const waterCenter=uniform('lake');
  const view=uniform('view'),orbit=uniform('orbit'),clock=uniform('clock');
  const attrs=['pos','rgb','kind','norm'].map(n=>gl.getAttribLocation(program,n));
  const fixed=gl.createBuffer(),moving=gl.createBuffer();
  let transform=null,data=[],material=0,level,staticSize=0;
  function tri(a,b,c,color,n1,n2,n3){
    if(transform){a=transform(...a);b=transform(...b);c=transform(...c)}
    const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];
    const u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];
    const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
    const len=(material===1&&ny<0?-1:1)/(Math.hypot(nx,ny,nz)||1);
    const face=[nx*len,ny*len,nz*len];
    const red=(color>>16)/255,green=((color>>8)&255)/255,blue=(color&255)/255;
    function vertex(p,n){
      data.push(p[0],p[1],p[2],red,green,blue,material,n[0],n[1],n[2]);
    }
    vertex(a,n1||face);vertex(b,n2||face);vertex(c,n3||face);
  }
  function quad(a,b,c,d,col,n1,n2,n3,n4){
    tri(a,b,c,col,n1,n2,n3);tri(a,c,d,col,n1,n3,n4);
  }
  function normalOf(x,y,z){
    const t=transform(0,0,0),q=transform(x,y,z),k=1/(Math.hypot(x,y,z)||1);
    return [(q[0]-t[0])*k,(q[1]-t[1])*k,(q[2]-t[2])*k];
  }
  const tau=Math.PI*2,sin=Math.sin,cos=Math.cos;
  function place(p,yaw=0,bank=0,pitch=0){
    const c=cos(yaw),s=sin(yaw),a=cos(bank),b=sin(bank);
    const cp=cos(pitch),sp=sin(pitch);
    transform=(x,y,z)=>{
      const h=y*a-x*b,forward=z*cp-h*sp;
      return [p.x+(x*a+y*b)*c+forward*s,(p.y||0)+h*cp+z*sp,p.z+forward*c-(x*a+y*b)*s];
    };
  }
  function box(x,y,z,w,h,d,col){
    const ring=k=>[[x-w/2,y+k,z-d/2],[x+w/2,y+k,z-d/2],[x+w/2,y+k,z+d/2],[x-w/2,y+k,z+d/2]];
    const a=ring(-h/2),b=ring(h/2);
    quad(...a,col);quad(...b,col);
    for(let i=0;i<4;i++){const j=(i+1)%4;quad(a[i],a[j],b[j],b[i],col)}
  }
  function cone(x,y,z,r,h,col,n=7){
    const at=i=>[x+r*sin(i*tau/n),y,z+r*cos(i*tau/n)];
    for(let i=0;i<n;i++)tri(at(i),at(i+1),[x,y+h,z],col);
  }
  function oval(x,y,z,w,h,d,col,n=8){
    const at=(i,j)=>[x+w*sin(i*tau/n)*cos(j*tau/8),y+h*sin(j*tau/8),z+d*cos(i*tau/n)*cos(j*tau/8)];
    const norm=(i,j)=>normalOf(sin(i*tau/n)*cos(j*tau/8)/w,sin(j*tau/8)/h,cos(i*tau/n)*cos(j*tau/8)/d);
    for(let j=-2;j<2;j++)for(let i=0;i<n;i++)quad(at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),col,
      norm(i,j),norm(i+1,j),norm(i+1,j+1),norm(i,j+1));
  }
  // As coordenadas UV e a intensidade usam o atributo de cor nestes materiais.
  function card(x,y,z,w,h,yaw,kind,intensity,tree=0){
    const a=cos(yaw)*w*.5,b=-sin(yaw)*w*.5;
    for(const id of [0,1,2,0,2,3]){
      const u=id===1||id===2?1:0,v=id>=2?1:0;
      if(kind===5)data.push(x,y+h*v,z,(tree+.01+.98*u)/4,v,intensity,kind,(u-.5)*w,1,h*v);
      else data.push(x+a*(u*2-1),y+h*v,z+b*(u*2-1),u,v,intensity,kind,0,1,0);
    }
  }
  // Malha contínua em anéis: a crista acompanha as montanhas de cada fase.
  function ridges(m,rand){
    const count=208;
    let last,lastNormals;
    for(let j=0;j<25;j++){
      const ring=[];
      for(let i=0;i<count;i++){
        const a=tau*(i+rand()*.5)/count;
        const radius=m.radius+3+j*27+rand()*15;
        const x=radius*sin(a),z=radius*cos(a);
        let h=0;
        for(const peak of m.mountains){
          const dx=x-peak.x,dz=z-peak.z;
          const k=Math.max(0,1-(dx*dx+dz*dz)/(peak.r*peak.r*1.8));
          h=Math.max(h,k*k*peak.h);
        }
        const detail=sin(16*a+radius*.035)*.08+sin(33*a+radius*.027)*.056+rand()*.11;
        ring.push([x,Math.max(0,(h*(.82+detail)+rand()*7)*Math.min(1,j/4,j===24?0:1)),z]);
      }
      if(last){
        const normals=ring.map(([x,y,z],i)=>{
          const prev=ring[(i+count-1)%count],next=ring[(i+1)%count];
          const slope=(y-last[i][1])/27,side=(next[1]-prev[1])/48,r=Math.hypot(x,z);
          return [-(x*slope+z*side)/r,1,(x*side-z*slope)/r];
        });
        for(let i=0;i<count;i++){
          const n=(i+1)%count;
          quad(last[i],last[n],ring[n],ring[i],0xffffff,
            lastNormals?.[i],lastNormals?.[n],normals[n],normals[i]);
        }
        lastNormals=normals;
      }
      last=ring;
    }
  }
  function forest(m){
    const {lake,lakeRadius}=m;
    let seed=m.level*7537;
    const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
    material=1;
    quad([-1530,0,-1530],[1530,0,-1530],[1530,0,1530],[-1530,0,1530],0xffffff);
    ridges(m,rand);
    const shore=(i,size)=>{const a=i*tau/96,r=size+sin(a*5)*2+cos(a*9)*1.3+sin(a*13)*.6;
      return [lake.x+sin(a)*r,.18,lake.z+cos(a)*r]};
    for(let i=0;i<96;i++){
      material=2;
      tri([lake.x,.18,lake.z],shore(i,lakeRadius),shore(i+1,lakeRadius),0);
      material=0;
      const rim=j=>{const p=shore(j,lakeRadius+2+sin(j*1.4)*1.4);p[1]=.015;return p};
      material=9;
      quad(shore(i,lakeRadius),shore(i+1,lakeRadius),rim(i+1),rim(i),0xa5986d);
      if(i%7<4){
        const [x,,z]=shore(i,lakeRadius+rand()*1.9);
        const r=.44+rand()*1.45;
        place({x,z},i);
        material=14;
        oval(0,.08,0,r,r*.49,r*.56,0x8c8573,6);
        oval(r*.9,.06,r*.3,r*.55,r*.29,r*.41,0x817b68,6);
        transform=null;
      }
    }
  }
  // Dividir o bosque em setores mantém a quantidade de árvores visíveis
  // próxima à do mapa menor, mesmo com nove vezes a área de voo.
  const grove=gl.createBuffer(),sectors=[];
  function buildTrees(m){
    const {lake,base,site}=m;
    let seed=m.level*7951;
    const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
    sectors.length=trees.length=0;
    gl.bindBuffer(gl.ARRAY_BUFFER,grove);
    const density=190,sectorCount=14;
    gl.bufferData(gl.ARRAY_BUFFER,sectorCount*sectorCount*density*6*40,gl.STATIC_DRAW);
    let first=0;
    for(let row=0;row<sectorCount;row++)for(let col=0;col<sectorCount;col++){
      const cx=col*100-650,cz=row*100-650;
      if(Math.hypot(cx,cz)>745)continue;
      for(let i=0;i<density;i++){
        const x=cx+rand()*100-50,z=cz+rand()*100-50;
        if(Math.hypot(x,z)>688||Math.hypot(x-lake.x,z-lake.z)<m.lakeRadius+5||
          Math.hypot(x-base.x,z-base.z)<49||site&&Math.hypot(x-site.x,z-site.z)<30)continue;
        const type=rand()<.24+.18*sin(x*.11+z*.047)?2+(rand()>.5?1:0):(rand()>.5?1:0);
        const h=3.2+rand()*(type<2?8:5.4);
        const w=h*(type<2?.56+rand()*.26:1.03+rand()*.27);
        trees.push([x,z,h]);
        card(x,0,z,w,h,0,5,.8+rand()*.49,type);
      }
      const count=data.length/10;
      if(!count)continue;
      gl.bufferSubData(gl.ARRAY_BUFFER,first*40,new Float32Array(data));data.length=0;
      sectors.push({cx,cz,first,count});first+=count;
    }
  }
  function drawTrees(x,z,yaw){
    const dx=sin(yaw),dz=cos(yaw);
    bindBuffer(grove);
    for(const b of sectors){
      const u=b.cx-x,v=b.cz-z;
      if(u*u+v*v>490*490||u*dx+v*dz< -80)continue;
      gl.drawArrays(gl.TRIANGLES,b.first,b.count);
    }
  }
  function terrain(m){
    const {base}=m;
    material=3;
    for(let i=0;i<16;i++){
      const at=(j,h)=>[sin(j*tau/16)*1930,h,cos(j*tau/16)*1930];
      quad(at(i,-180),at(i+1,-180),at(i+1,1900),at(i,1900),0);
    }
    forest(m);
    if(m.site){
      place(m.site);
      // Clareira marcada para o resgate, com sinalizador e barraca na borda.
      material=9;
      const ring=(i,r,h)=>[r*sin(i*tau/64),h,r*cos(i*tau/64)];
      for(let i=0;i<64;i++){
        const rim=j=>ring(j,13+sin(j*.8)*1.2,.024);
        tri([0,.024,0],rim(i),rim(i+1),0x988563);
      }
      material=4;
      for(let i=0;i<64;i++)if(i%4!==0){
        quad(ring(i,9.48,.08),ring(i,10,.08),ring(i+1,10,.08),ring(i+1,9.48,.08),0xff922e);
      }
      material=0;
      box(10,.24,2,.35,.48,.35,0xfd4d12);
      box(-13,.12,5,3,.23,3.5,0x453628);
      for(const side of [-1,1]){
        const x=-13+side*1.5;
        quad([x,.19,3.25],[x,.19,6.75],[-13,1.86,6.75],[-13,1.86,3.25],0xf47e24);
        const z=5+side*1.75;
        tri([-14.5,.19,z],[-11.5,.19,z],[-13,1.86,z],side>0?0xfebb39:0x3a3033);
      }
      transform=null;
    }
    material=9;
    place(base,m.runway);
    box(0,.04,0,51,.1,85,0x96968c);
    box(0,.12,0,14,.08,85,0x434a4d);
    material=0;
    for(const end of [-1,1]){
      for(let j=-4;j<=4;j++)box(j*1.28,.18,end*38,.69,.028,5.2,0xf6f1d6);
      for(const side of [-1,1])box(side*3.9,.18,end*29,1.2,.03,4.8,0xfff7da);
    }
    for(let i=-36;i<39;i+=8)box(0,.18,i,.38,.02,4,0xfff9d5);
    for(const side of [-1,1]){
      box(6.4*side,.18,0,.24,.03,84,0xffd14a);
      for(let j=-40;j<=40;j+=10)box(side*7,.58,j,.36,1,.36,0xffa109);
      material=14;
      box(side*17,3,12,13,6,17,0xeeebcc);
      box(side*17,6.1,12,14,.7,18,0xb84933);
      for(let j=0;j<17;j++)box(side*17,6.47,3.5+j,14,.11,.13,0x833b2d);
      for(let j=-5;j<=5;j++)box(side*17+j,3.04,3.3,.073,5.27,.16,0x526572);
      box(side*17,4.19,3.25,9.85,.68,.12,0x223344);
      box(side*17,2.65,3.46,10,5,.2,0x324955);
      for(let k=0;k<6;k++){
        box(side*17,.55+k*.73,3.33,10,.075,.085,0x9cabb1);
        box(side*10.46,3,5+k*2.8,.16,5.9,.12,0xa6adb0);
        box(side*10.4,4.2,6.4+k*2.7,.15,1.2,1.87,0x304858);
      }
      box(side*10.39,1.21,12,.18,.53,17,0xd44329);
      box(side*17,5.54,3.39,2.1,.21,.15,0xffe4a1);
      for(const end of [-1,1]){
        box(side*17+end*5.64,2.8,3.24,.2,5.55,.23,0xd4dbc9);
        box(side*17+end*5.64,1.1,3.12,.21,.56,.06,0xff9612);
      }
      box(side*16,.121,12,17,.02,23,0x5c6168);
      material=0;
    }
    material=14;
    box(15,6,28,4,12,4,0xfaf0df);box(15,12,28,7,3,7,0x22516a);
    box(15,14,28,8,1,8,0x913326);
    for(let j=-3;j<=3;j++){
      box(15+j,12,24.43,.09,3.1,.18,0xe2e0d6);
      box(11.46,12,28+j,.14,3.1,.1,0xe2e0d6);
    }
    box(15,10.6,28,8,.45,8,0xc54c2a);
    for(let j=0;j<4;j++)box(15,2.15+j*2.4,28,4.08,.63,4.08,0xc33c24);
    box(15,16,28,.15,4,.15,0x444756);
    box(15,18.1,28,.27,.3,.27,0xff3326);
    material=0;
    transform=null;
  }
  // Seções elípticas sucessivas formam o casco, a cauda e as naceles.
  function hull(x,sections,colors){
    const n=16;
    const at=([z,y,w,h],i)=>[x+w*cos(i*tau/n),y+h*sin(i*tau/n),z];
    for(let j=1;j<sections.length;j++)for(let i=0;i<n;i++){
      const a=sections[j-1],b=sections[j];
      const radial=k=>normalOf(cos(k*tau/n),sin(k*tau/n),((a[2]-b[2])+(a[3]-b[3]))/(2*(b[0]-a[0])));
      const n1=radial(i),n2=radial(i+1);
      quad(at(a,i),at(a,i+1),at(b,i+1),at(b,i),colors[j-1]||colors[0],n1,n2,n2,n1);
    }
  }
  function foil(a,b,color){
    // x, altura, centro longitudinal, corda, espessura
    const at=([x,y,z,w,h],i)=>[x,y+h*sin(i*tau/8),z+w*cos(i*tau/8)];
    for(let i=0;i<8;i++)quad(at(a,i),at(a,i+1),at(b,i+1),at(b,i),color);
  }
  function aircraft(s){
    const red=0xf83414,yellow=0xffbd12,glass=0x142d42,white=0xfff8df,black=0x232931;
    place(s,s.yaw,s.bank,s.pitch);
    if(s.heli){
      hull(0,[[-5.8,1.17,0,0],[-5.2,1.15,.12,.14],[-4.75,1.1,.14,.16],[-4.5,1.08,.15,.17],[-1.4,.8,.39,.4],[-.9,.6,.9,.98],[.4,.5,1.22,1.37],[1.6,.4,1.1,1.19],[2.48,.28,.77,.83],[2.95,.14,0,0]],[red,white,red,yellow,red,red,red,red,red]);
      material=8;oval(0,.66,1.61,1.14,.98,1.27,glass,16);material=0;
      box(0,1.68,-5.2,.13,1.6,.61,red);
      box(0,2.22,-5.2,.14,.18,.62,white);
      box(0,1.17,-4,2.4,.1,.41,red);
      box(0,1.96,0,.24,1,.24,black);
      oval(0,2.36,0,.31,.16,.31,0x898f90);
      box(0,1.7,-5.5,.13,.14,.14,white);
      box(0,-.59,.3,1.54,.52,2.55,0xe2e1d5);
      if(s.intake&&s.airborne){
        const depth=Math.min(7,s.y-.78);
        box(0,-.79-depth/2,.13,.115,depth,.115,0x2c3743);
        oval(0,-.77-depth,.13,.245,.18,.245,0xff9512);
      }
      for(const side of [-1,1]){
        box(side*1.05,-.93,.26,.15,.14,4,black);
        for(const z of [-.65,1.2])box(side*.96,-.48,z,.11,.98,.13,white);
        material=8;
        box(side*1.144,.66,.47,.08,.82,1.12,glass);
        material=0;
        box(side*1.19,.65,.85,.05,.96,.042,black);
        box(side*1.19,.65,-.07,.05,.92,.062,white);
        box(side*1.17,.03,.5,.06,.22,.62,white);
        box(side*1.18,.03,.5,.06,.58,.21,white);
        for(const z of [-.31,-.44,-.57,-.70])box(side*1.071,1.41,z,.051,.25,.058,black);
        box(side*1.12,.14,.52,.08,.14,1.36,white);
        oval(side*.62,1.49,-.51,.44,.47,1.18,yellow);
        oval(side*.62,1.5,-1.56,.31,.32,.18,black);
      }
      const rotor=transform;
      const spin=s.rotor*26;
      transform=(x,y,z)=>rotor(x*cos(spin)-z*sin(spin),y,x*sin(spin)+z*cos(spin));
      for(const side of [-1,1]){
        const width=s.rpm>.64?.10:.23;
        box(side*2.98,2.4,0,5.17,.066,width,black);
        box(side*5.45,2.4,0,.32,.08,.25,yellow);
        box(0,2.4,side*2.98,width,.066,5.17,black);
        box(0,2.4,side*5.45,.25,.08,.32,yellow);
      }
      transform=(x,y,z)=>rotor(x,1.37+y*cos(spin)-z*sin(spin),-5.3+y*sin(spin)+z*cos(spin));
      box(.2,0,0,.08,.15,1.96,black);box(.2,0,0,.08,1.96,.15,white);
    }else{
      hull(0,[[-4.75,.94,0,0],[-4.05,.87,.27,.36],[-3.35,.75,.41,.49],[-3,.67,.52,.55],[-1.4,.34,.9,.82],[.9,.31,1.02,1.01],[2.3,.29,.94,.9],[3.6,.32,.77,.66],[4.21,.27,.43,.42],[4.48,.3,0,0]],[red,yellow,red,yellow,yellow,yellow,yellow,black,black]);
      material=8;oval(0,1,2.14,.91,.65,1.26,glass,16);material=0;
      oval(0,1.46,2.02,.78,.21,.96,yellow,12);
      box(0,1.25,1.02,.065,.55,.064,black);
      box(0,1.18,-.4,.09,.27,.32,white);
      box(0,.99,-1.51,.06,.46,.125,black);
      if(s.intake)box(0,-.59,.38,.7,.39,.82,0x454747);
      for(const side of [-1,1]){
        const wing=(x,y,z,w,h)=>[x*side,y,z,w,h];
        const segments=[wing(.1,.98,.55,1.24,.24),wing(4.7,1.02,.19,.85,.14),wing(5.12,1.07,.15,.8,.14),wing(6.2,1.19,-.05,.64,.1),wing(6.47,1.26,-.12,.35,.05),wing(6.52,1.27,-.12,0,0)];
        for(let j=1;j<segments.length;j++)foil(segments[j-1],segments[j],[0,yellow,white,red,red,red][j]);
        foil(wing(.03,.94,-3.88,.69,.11),wing(2.46,1,-4.12,.46,.06),red);
        foil(wing(2.46,1,-4.12,.46,.06),wing(2.65,1.08,-4.23,.25,.04),white);
        // Ailerons articulados e faixas de identificação.
        const hinge=transform;
        transform=(x,y,z)=>hinge(x,y+(z+.48)*side*s.bank*.42,z);
        box(side*4.84,1.055,-.604,2.41,.05,.29,0xe6a01c);
        transform=hinge;
        box(side*4.86,1.096,-.48,2.39,.026,.026,0x7c4c1c);
        box(side*1.1,1.215,.57,.042,.04,1.12,0x85642d);
        for(let j=0;j<3;j++)box(side*1.56,1.205,.2+j*.135,.48,.035,.042,0x763114);
        box(side*3.3,1.17,.28,.021,.034,1.26,0xba7116);
        box(side*4.22,1.18,-.19,.033,.025,.75,0xad601a);
        box(side*1.45,.99,-.66,1.7,.048,.29,0xe2a41c);
        box(side*3.83,1.18,.181,.88,.034,.18,white);
        box(side*3.83,1.18,.181,.18,.034,.89,white);
        box(side*5.9,1.302,-.06,.041,.018,.92,white);
        const x=side*2.68;
        hull(x,[[-1.14,.89,0,0],[-.56,.87,.38,.43],[.3,.93,.51,.55],[1.72,.98,.55,.56],[2.04,.98,.49,.51],[2.08,.98,0,0]],[black,red,red,white,black]);
        oval(x,.98,2.15,.21,.21,.36,black);
        for(let j=0;j<4;j++){
          const a=s.rotor*34+j*tau/4;
          const tip=(r,q)=>[x+sin(a+q)*r,.98+cos(a+q)*r,2.16];
          quad(tip(.14,0),tip(.14,.43),tip(1.42,.15),tip(1.42,0),black);
          quad(tip(1.42,0),tip(1.42,.15),tip(1.53,.15),tip(1.53,0),yellow);
        }
        for(let j=0;j<5;j++)box(x+.49*side,.99,.68+j*.12,.05,.26,.062,0x292b32);
        for(let j=0;j<3;j++)box(side*.972,.57,-.49+j*.43,.056,.26,.26,glass);
        const gear=s.gear??1;
        if(gear>.04){
          const gx=side*(.86+.35*gear);
          box(gx,-.24*gear,0,.12,.94*gear,.12,0x676b6e);
          oval(gx,-.71*gear,0,.17,.33,.33,black);
          oval(gx+side*.15,-.71*gear,0,.05,.14,.14,0xbcbeb9);
        }
        box(side,.12,.42,.06,.13,1.67,red);
        box(side*5.29,.71,.25,.08,.8,.09,black);
        oval(side*5.29,.27,.21,.22,.22,.96,yellow);
        oval(side*5.29,.26,.82,.174,.179,.39,red);
        box(side*5.29,.49,.1,.054,.065,1.23,black);
        material=4;box(side*6.46,1.25,-.1,.14,.13,.26,side>0?0x42ff92:red);material=0;
      }
      const gear=s.gear??1;
      if(gear>.22){
        box(0,-.49*gear,2.66,.09,.78*gear,.09,0xb5babb);
        oval(0,-.826*gear,2.66,.12,.21,.21,black);
      }
      const fin=transform;
      transform=(x,y,z)=>fin(y-1+(s.rudder||0)*.21*(x/2),x+1,z);
      foil([0,1,-3.7,.98,.114],[1.48,1,-4.27,.53,.07],red);
      foil([1.48,1,-4.27,.53,.07],[1.72,1,-4.34,.49,.06],white);
      foil([1.72,1,-4.34,.49,.06],[2.02,1,-4.43,.44,.045],red);
    }
    transform=null;
  }
  function hiker(m,s,yaw){
    const site=m.site,f=s.hoist;
    if(f>=1||Math.hypot(s.x-site.x,s.z-site.z)>210)return;
    const hook={x:s.x+1.36*cos(s.yaw),y:s.y+.04,z:s.z-1.36*sin(s.yaw)};
    const person={x:site.x+(hook.x-site.x)*f,y:.08+(hook.y-1.48)*f,z:site.z+(hook.z-site.z)*f};
    if(s.winch){
      const chest={x:person.x,y:person.y+1.38,z:person.z};
      const dx=hook.x-chest.x,dy=hook.y-chest.y,dz=hook.z-chest.z;
      const len=Math.hypot(dx,dy,dz);
      place({x:(hook.x+chest.x)/2,y:(hook.y+chest.y)/2,z:(hook.z+chest.z)/2},
        Math.atan2(dx,dz),0,-Math.atan2(Math.hypot(dx,dz),dy));
      box(0,0,0,.088,len,.088,0x212933);
      box(0,-len/2,.015,.14,.23,.12,0xffba22);
      place(hook,s.yaw);box(-.38,0,0,.9,.1,.12,0x6c7076);
      transform=null;
    }
    const face=yaw+Math.PI;
    place(person,face);
    box(0,1.07,-.24,.49,.68,.32,0x215360);
    oval(0,1.1,0,.31,.47,.22,0xff5814);
    box(0,1.22,.012,.54,.074,.44,0xffef9e);
    box(0,.86,0,.49,.12,.37,0x302629);
    oval(0,1.66,.025,.184,.226,.183,0xc78256);
    oval(0,1.78,0,.2,.13,.206,0xfdad1c);
    box(0,1.77,.17,.33,.045,.25,0xffbe13);
    for(const side of [-1,1]){
      place(person,face);
      box(side*.136,.46,0,.205,.75,.255,0x263958);
      box(side*.136,.12,.04,.22,.17,.35,0x302627);
      const arm=transform;
      const angle=side*(s.winch ? .43:2.36+.41*sin(5*s.elapsed+side));
      transform=(x,y,z)=>arm(side*.246+x*cos(angle)-y*sin(angle),1.33+x*sin(angle)+y*cos(angle),z);
      box(0,-.244,0,.16,.51,.17,0xff6512);
      oval(0,-.55,0,.083,.115,.09,0xd98d5a);
    }
    transform=null;
  }
  function rotorBlur(s){
    if(s.rpm<.64)return;
    place(s,s.yaw,s.bank,s.pitch);
    function disc(rad,spin,point){
      for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
        const p=point(x*rad,y*rad);
        data.push(...p,x,y,spin%tau,12,0,1,0);
      }
    }
    if(s.heli){
      disc(5.63,s.rotor*26,(x,z)=>transform(x,2.4,z));
      disc(1,s.rotor*26,(z,y)=>transform(.24,1.37+y,-5.3+z));
    }else{
      for(const side of [-1,1])disc(1.55,s.rotor*34,(x,y)=>transform(side*2.68+x,.98+y,2.17));
    }
    transform=null;
  }
  function particles(m,s,yaw){
    const t=s.elapsed;
    if(m.site&&s.hoist<1){
      const d=Math.hypot(s.x-m.site.x,s.z-m.site.z);
      const size=Math.min(1,Math.max(.17,(d-25)/95));
      for(let i=17;i>=0;i--){
        const f=(i/18+t*.16)%1,r=(6+f*22)*size;
        card(m.site.x+10+f*f*m.wind.x*14*size,.5+f*55*size,
          m.site.z+2+f*f*m.wind.z*14*size,r,r*1.25,yaw,15,f);
      }
    }
    const sorted=m.fires.map((p,i)=>({...p,i,d:Math.hypot(s.x-p.x,s.z-p.z)})).sort((a,b)=>b.d-a.d);
    for(const {x,z,i} of sorted){
      if(s.out&(1<<i))continue;
      card(x,.05,z,25,17,yaw,13,.63);
      for(let k=12;k>=0;k--){
        const f=(k/13+t*.145)%1;
        const r=12+f*16;
        card(x+f*f*m.wind.x*14+sin(k*4)*3,5+f*42,z+cos(k*2)*3+f*f*m.wind.z*14,r,r*1.11,yaw,6,f);
      }
      for(let k=0;k<11;k++){
        const u=x+sin(k*4)*5,v=z+cos(k*4)*5;
        card(u,.08,v,9+sin(t*7+k)*2,12+5*cos(t*6+k),yaw,7,k*.17);
      }
    }
    if(s.drop){
      const a=s.drop;
      for(let j=0;j<44;j++){
        const t=a.t-j*.006;
        if(t<0)continue;
        const u=t/a.duration,w=1.2+u*3;
        card(a.x+a.vx*t+(a.wx||0)*t*t+u*5*sin(j*3),a.y+a.vy*t-4.905*t*t-w*.5,a.z+a.vz*t+(a.wz||0)*t*t+u*5*cos(j*3),w,w,yaw,10,.52);
      }
    }
    if(s.splash){
      const {x,z,time}=s.splash;
      const f=(s.elapsed-time)/.95;
      for(let i=0;i<21;i++){
        const a=i*tau/21,r=(2+f*10)*(.7+sin(i*7)*.3);
        card(x+r*cos(a),.3+Math.sin(f*Math.PI)*2,z+r*sin(a),5+f*4,4+f*5,yaw,10,1-f);
      }
    }
    if(s.collecting){
      for(let i=0;i<32;i++){
        const f=(i/32+t*1.45)%1;
        const a=s.yaw+(i%2?1:-1)*.42;
        card(s.x-sin(a)*f*11,.22,s.z-cos(a)*f*11,2+f*2,1+sin(f*3.14)*2,yaw,10,.9-f*.8);
      }
    }
  }
  function bindBuffer(buffer){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    attrs.forEach((id,i)=>{
      gl.enableVertexAttribArray(id);
      gl.vertexAttribPointer(id,i===2?1:3,gl.FLOAT,false,40,[0,12,24,28][i]);
    });
  }
  function drawBuffer(buffer,count){
    bindBuffer(buffer);
    gl.drawArrays(gl.TRIANGLES,0,count);
  }
  function upload(buffer,usage){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),usage);
    const count=data.length/10;data.length=0;return count;
  }
  function render(m,s){
    if(gl.isContextLost())return;
    lastScene=[m,s];
    const ratio=Math.min(devicePixelRatio||1,1.6,1150/Math.max(canvas.clientWidth,canvas.clientHeight));
    const w=Math.max(1,Math.round(canvas.clientWidth*ratio)),h=Math.max(1,Math.round(canvas.clientHeight*ratio));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
    if(level!==m){
      terrain(m);lastMask=-1;texture('horizon',6,skyline(m));staticSize=upload(fixed,gl.STATIC_DRAW);
      buildTrees(m);level=m;
    }
    if(lastMask!==s.out)paintLighting(m,s.out);
    gl.clearColor(.34,.69,.94,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const preview=s.phase==='ready'||s.phase==='done';
    // No içamento, mostre a porta lateral e a pessoa no cabo sem girar a aeronave.
    const lift=preview?0:s.hoistView||0;
    const yaw=preview?s.yaw+.67:(s.cameraYaw??s.yaw)-1.48*lift;
    const wide=w>h;
    const back=preview?(s.heli?12.8:14.8):s.heli?13.7+1.1*lift:18.8;
    const search=preview?0:s.searchView||0;
    const up=preview?5.9:(s.heli?6.3:7.9)+Math.min(2.7,s.y*.1)+search*5;
    const center=m.site?lift*(1-s.hoist)*.45:0;
    const camX=s.x-back*sin(yaw)+(m.site?center*(m.site.x-s.x):0);
    const camZ=s.z-back*cos(yaw)+(m.site?center*(m.site.z-s.z):0);
    const camY=s.y+up*(1-lift)+3.5*lift;
    gl.uniform4f(view,camX,camY,camZ,yaw);
    // Reserva o lado direito da prévia para a seleção de aeronave.
    const side=wide?Math.min(.42,410/canvas.clientWidth):0;
    gl.uniform2f(framing,preview?-side:0,preview&&!wide?Math.max(0,Math.min(.25,1.1-canvas.clientHeight/700)):0);
    const follow=.275+Math.min(.115,s.y*.004)-s.pitch*.13+search*.49;
    const cable=Math.atan2(3.5+.31*s.y,back);
    gl.uniform2f(orbit,w/h,preview?(wide?.36:.52):follow+(cable-follow)*lift);
    gl.uniform1f(clock,s.elapsed);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform3f(waterCenter,m.lake.x,m.lake.z,m.lakeRadius);
    gl.uniform1f(relevo,1);
    drawBuffer(fixed,staticSize);
    gl.uniform1f(relevo,0);
    drawTrees(camX,camZ,yaw);
    aircraft(s);
    const planeSize=upload(moving,gl.DYNAMIC_DRAW);
    const water=Math.hypot(s.x-m.lake.x,s.z-m.lake.z)<m.lakeRadius;
    const runway=Math.hypot(s.x-m.base.x,s.z-m.base.z)<42;
    gl.uniform1f(shadowHeight,(water||runway) ? .21:.045);
    drawBuffer(moving,planeSize);
    gl.uniform1f(shadowHeight,0);
    drawBuffer(moving,planeSize);
    if(m.site&&s.hoist<1){
      hiker(m,s,yaw);
      if(data.length)drawBuffer(moving,upload(moving,gl.DYNAMIC_DRAW));
    }
    gl.depthMask(false);
    particles(m,s,yaw);
    rotorBlur(s);
    drawBuffer(moving,upload(moving,gl.DYNAMIC_DRAW));
    gl.depthMask(true);
  }
  texture('pine',3,pineTexture());
  texture('turbulence',4,noiseTexture());
  canvas.onwebglcontextlost=e=>e.preventDefault();
  canvas.onwebglcontextrestored=()=>{render=createRescueScene(canvas)};
  return (m,s)=>render(m,s);
}
