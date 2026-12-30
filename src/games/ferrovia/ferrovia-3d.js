function createSerraWorld(canvas){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:true,powerPreference:'high-performance'});
  if(!gl)throw Error('WebGL indisponível. Ative a aceleração gráfica para dirigir.');
  const program=gl.createProgram();
  function shader(type,src){
    const sh=gl.createShader(type);
    gl.shaderSource(sh,src);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program,sh);gl.deleteShader(sh);
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec3 point,normal,tint;
    attribute float surface;
    uniform vec4 view;
    uniform vec2 lens;
    uniform mat4 model;
    uniform vec4 gear;
    varying vec3 local,p,n,c;
    varying float mat;
    void main(){
      vec3 pos=point,dir=normal;
      if(surface>9.5){
        // Vértices do acervo em unidades de meio milímetro.
        pos*=.0005;
        mat2 axle=mat2(gear.x,gear.y,-gear.y,gear.x);
        pos.yz=axle*pos.yz+gear.zw;
        dir.yz=axle*dir.yz;
      }
      local=pos;
      p=(model*vec4(pos,1.)).xyz;n=mat3(model)*dir;c=tint;mat=surface;
      if(surface==3.)p+=view.xyz;
      if(surface==4.)p.xz+=normal.x*vec2(cos(view.w),-sin(view.w));
      vec3 q=p-view.xyz;
      float x=q.x*cos(view.w)-q.z*sin(view.w),z=dot(q.xz,vec2(sin(view.w),cos(view.w)));
      float y=q.y*cos(lens.y)-z*sin(lens.y),d=z*cos(lens.y)+q.y*sin(lens.y);
      gl_Position=vec4(x*1.62/max(.81,lens.x),y*1.62*min(1.,lens.x/.81),d*1.00028-.31,d);
    }
  `);
  shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    uniform vec4 view,light;
    uniform vec4 engine;
    uniform vec3 env;
    uniform sampler2D sky,rock,grass,trees,locoColor,locoMetal;
    uniform vec4 enamel;
    uniform float cabLight;
    uniform mat4 model;
    varying vec3 local,p,n,c;
    varying float mat;
    ${Efeitos3D.glsl}
    vec3 panorama(vec3 d){
      vec3 foto=texture2D(sky,fxUV(d)).rgb;
      return sqrt(min(fxDomo(foto*foto,d,env.x),vec3(1.)));
    }
    void main(){
      vec3 ray=normalize(p-view.xyz);
      float dist=1./gl_FragCoord.w;
      float day=env.x;
      vec3 haze=mix(vec3(.08,.12,.22),vec3(.72,.815,.875),day);
      vec3 sun=normalize(vec3(-.57,.76,.37));
      if(mat>2.5&&mat<3.5){
        vec3 col=panorama(ray)*mix(vec3(.17,.24,.43),vec3(1.05),day);
        float a=atan(ray.x,ray.z);
        float h=.105+.071*sin(a*7.)+.033*cos(15.*a)+.017*sin(39.*a)+.008*cos(119.*a);
        if(ray.y<h)col=mix(haze*.6,haze,.46+texture2D(rock,ray.xy*5.).x*.32+.18*fxFractal(ray*34.).x);
        else col=mix(haze,col,smoothstep(0.,.38,ray.y));
        gl_FragColor=vec4(col,1.);return;
      }
      vec3 N=normalize(n+vec3(0.,.0001,0.));
      if(dot(N,ray)>0.)N=-N;
      // O ruído usa a posição na peça e acompanha a composição em movimento.
      float localY=local.y,freq=mat>9.5?9.:mat>7.5?2.4:mat>1.5&&mat<2.5?1.7:mat>.5&&mat<1.5?.62:14.;
      vec4 grao=vec4(.5,0.,0.,0.);
      float perto=mat>2.5&&mat<7.5||mat>14.5&&mat<15.5?0.:fxFoco(dist,freq);
      if(perto>0.){
        grao=fxFractal(local*freq);
        float forca=mat>9.5?.035:mat>7.5?.4:mat>1.5&&mat<2.5?.2:mat>.5&&mat<1.5?.2+.3*smoothstep(.08,.5,1.-abs(N.y)):.06;
        N=fxBump(N,mat3(model)*grao.yzw,forca*perto);
        grao.x=mix(.5,grao.x,perto);
      }
      float diffuse=max(0.,dot(N,sun));
      vec3 base=c;
      if(mat>9.5){
        vec3 reflection=reflect(ray,N);
        float fresnel=pow(1.-max(0.,dot(-ray,N)),3.);
        float metal=.7,rough=.34;
        vec3 glow=vec3(0.);
        if(mat<10.5){
          vec3 tex=texture2D(locoColor,c.xy).rgb;
          vec3 orm=texture2D(locoMetal,c.xy).rgb;
          float painted=smoothstep(.018,.065,tex.g-tex.r)*smoothstep(.01,.042,tex.g-tex.b*.88);
          float wear=clamp(tex.g*3.8,.12,1.65);
          vec3 coat=enamel.rgb;
          if(enamel.a>1.5){
            if(localY>3.41||localY<2.16)coat=vec3(.79,.82,.81);
            if(abs(localY-2.31)<.075)coat=vec3(1.,.62,.13);
          }
          base=mix(tex*1.28+.036,coat*wear,painted);
          rough=clamp(orm.g,.22,.86);
          metal=mix(orm.b,.25,painted);
        }else if(mat<11.5)base=vec3(.69,.7,.69);
        else if(mat<12.5)base=vec3(.95,.65,.25);
        else if(mat<13.5){base=vec3(.46,.45,.4);glow=env.y*vec3(1.,.88,.6);}
        else if(mat<14.5)base=vec3(.78,.4,.24);
        else if(mat<15.5){
          base=mix(vec3(.055,.104,.14),panorama(reflection),.25+.32*fresnel);
          glow=cabLight*vec3(.67,.4,.14);
        }else if(mat<16.5){base=vec3(.4,.16,.035);glow=vec3(1.,.33,.045);}
        else if(mat<17.5)base=vec3(.84,.78,.68);
        else if(mat<18.5){base=vec3(.6,.035,.02);glow=vec3(.55,.03,.01);}
        else if(mat<19.5)base=panorama(reflection);
        else base=vec3(.12,.29,.4);
        float spec=pow(max(0.,dot(reflection,sun)),mix(78.,9.,rough));
        float bounce=.52+.14*N.y+.16*max(0.,dot(N,vec3(.64,.2,-.73)));
        float occlusion=smoothstep(-.1,1.5,localY);
        vec3 finish=base*(bounce+diffuse*vec3(.71,.66,.55));
        vec3 tom=mix(vec3(1.),clamp(base*1.7,0.,1.),metal);
        finish=fxSoma(finish,tom*fxReflexo(reflection,rough)*(.03+.24*fresnel+.13*metal)*(1.-rough*.55));
        finish+=spec*vec3(1.,.89,.72)*(.34-.28*rough);
        finish*=mix(.69,1.,occlusion)*mix(vec3(.18,.24,.39),vec3(1.),day);
        gl_FragColor=vec4(finish+glow,1.);return;
      }
      if(mat>.5&&mat<1.5){
        vec2 uv=vec2(p.x*.8+p.z*.6,p.y+p.z*.8-p.x*.6);
        vec3 turf=texture2D(grass,p.xz*.068).rgb;
        turf*=(.63+.79*texture2D(grass,p.xz*.015).g)*(.78+.44*grao.x);
        vec3 cliff=texture2D(rock,uv*.042).rgb*(.72+.56*grao.x);
        base*=mix(turf,cliff,smoothstep(.08,.52,1.-abs(N.y)));
      }else if(mat>1.5&&mat<2.5){
        base*=.46+texture2D(rock,(p.xz+vec2(.45,.77)*p.y)*.37).r*.9+.2*grao.x;
      }else if(mat>3.5&&mat<4.5){
        if(dist<6.0)discard;
        vec4 tree=texture2D(trees,c.xy);
        if(tree.a<.4)discard;
        base=tree.rgb/max(.6,tree.a)*c.z*(1.25-.56*c.y);
        diffuse=.66;
      }else if(mat>4.5&&mat<5.5){
        vec2 ripple=texture2D(rock,p.xz*.062+env.z*.03).rg-.5;
        vec3 onda=normalize(vec3(ripple.x*.34,1.,ripple.y*.3));
        float calma=fxFoco(dist,1.);
        if(calma>0.)onda=fxBump(onda,fxFractal(vec3(p.x*.55,env.z*.6,p.z*.85)).yzw,.07*calma);
        vec3 r=reflect(ray,onda);
        base=mix(vec3(.035,.33,.38),panorama(r),.18+.49*pow(1.-abs(ray.y),3.));
      }else if(mat>5.5&&mat<6.5){
        base=mix(c,panorama(reflect(ray,N)),.35);
      }
      vec3 delta=p-light.xyz;
      float front=dot(delta.xz,vec2(sin(light.w),cos(light.w)));
      float side=length(delta.xz-vec2(sin(light.w),cos(light.w))*front);
      float beam=env.y*(1.-.73*day)*smoothstep(-1.,3.,front)*(1.-smoothstep(4.,90.,front))*
        (1.-smoothstep(1.,3.5+front*.16,side+abs(delta.y+front*.045)*.66));
      vec3 col=base*(vec3(.48,.54,.59)*(.68+.34*fxDifusa(N))+vec3(.74,.66,.53)*diffuse)*mix(vec3(.2,.28,.48),vec3(1.),day);
      if(mat<.5||mat>5.5)col=fxSoma(col,day*fxBrilho(N,ray,.42,.05));
      if(mat>7.5&&mat<8.5)col=base*(.06+.18*grao.x+.09*max(0.,dot(N,-ray)));
      col+=beam*(base+.095)*vec3(1.28,1.04,.67);
      if(mat>6.5&&mat<7.5)col=base;
      if(mat>8.5)col=base*(.6+.6*day);
      vec3 rel=p-engine.xyz;
      vec2 axis=vec2(sin(light.w),cos(light.w));
      float along=dot(rel.xz,axis);
      float across=dot(rel.xz,vec2(axis.y,-axis.x));
      float under=1.-smoothstep(.0,.38,rel.y);
      float foot=1.-smoothstep(1.05,2.17,abs(across));
      float extent=1.-smoothstep(engine.w-.25,engine.w+1.,along);
      extent*=smoothstep(-engine.w-14.,-engine.w-10.,along);
      float shade=1.-smoothstep(1.15,2.8,abs(across-1.12*cos(light.w)-.8*sin(light.w)));
      col*=1.-under*extent*(.47*foot+.28*day*shade);
      gl_FragColor=vec4(mix(col,haze,smoothstep(70.,620.,dist)),1.);
    }
  `);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
  const u=k=>gl.getUniformLocation(program,k);
  const view=u('view'),lens=u('lens'),light=u('light'),env=u('env');
  const engineCenter=u('engine');
  const model=u('model'),gear=u('gear'),enamel=u('enamel'),cabLight=u('cabLight');
  const identity=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  gl.uniformMatrix4fv(model,false,identity);
  const attrs=['point','normal','tint','surface'].map(k=>gl.getAttribLocation(program,k));
  const random=SerraModel.rand(934),sin=Math.sin,cos=Math.cos,tau=Math.PI*2;
  function texture(name,i,src){
    const t=gl.createTexture();
    gl.uniform1i(u(name),i);
    function bind(){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)}
    function upload(img){
      bind();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    }
    bind();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([130,160,170,255]));
    if(!src)return t;
    if(typeof src!=='string')upload(src);
    else {
      const img=new Image();img.onload=()=>{if(!gl.isContextLost())upload(img)};img.src=src;
    }
    return t;
  }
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

  texture('sky',0,rescueTextures.sky);texture('rock',1,rescueTextures.rock);
  texture('grass',2,rescueTextures.grass);texture('trees',3,pineTexture());
  const colorMap=texture('locoColor',4);
  const metalMap=texture('locoMetal',5);
  Efeitos3D.ligar(gl,program,6,-.57,.37);
  let vertices=[],place,route,material=0;
  function frame(p,roll=0){
    const a=cos(p.yaw),b=sin(p.yaw),h=p.grade||0,f=cos(roll),g=sin(roll);
    place=(x,y,z)=>[p.x+(x*f-y*g)*a+z*b,p.y+x*g+y*f+z*h,p.z-(x*f-y*g)*b+z*a];
  }
  function quad(a,b,c,d,tint,type=material){
    const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],h=c[0]-a[0],j=c[1]-a[1],k=c[2]-a[2];
    const nx=y*k-z*j,ny=z*h-x*k,nz=x*j-y*h;
    const r=(tint>>16)/255,g=((tint>>8)&255)/255,l=(tint&255)/255;
    for(const p of [a,b,c,a,c,d])vertices.push(p[0],p[1],p[2],nx,ny,nz,r,g,l,type);
  }
  function box(x,y,z,w,h,d,col,type=material){
    const face=a=>[place(x-w/2,a,z-d/2),place(x+w/2,a,z-d/2),place(x+w/2,a,z+d/2),place(x-w/2,a,z+d/2)];
    const l=face(y-h/2),m=face(y+h/2);
    quad(...l,col,type);quad(...m,col,type);
    for(let i=0;i<4;i++){const j=(i+1)%4;quad(l[i],l[j],m[j],m[i],col,type)}
  }
  function tube(x,y,z,r,len,col,axis=2,n=12,type=0){
    const p=(i,d)=>{const a=cos(tau*i/n)*r,b=sin(tau*i/n)*r;
      return axis===0?place(x+d,y+a,z+b):axis===1?place(x+a,y+d,z+b):place(x+a,y+b,z+d)};
    const low=[],high=[];
    for(let i=0;i<n;i++){low.push(p(i,-len/2));high.push(p(i,len/2))}
    for(let i=0;i<n;i++){
      const j=(i+1)%n;quad(low[i],low[j],high[j],high[i],col,type);
      if(i>0&&i<n-1)for(const v of [low,high])quad(v[0],v[i],v[j],v[j],col,type);
    }
  }
  function tree(x,y,z,h,w,kind,shade){
    for(const i of [0,1,2,0,2,3]){
      const u=i===1||i===2?1:0,v=i>=2?1:0;
      vertices.push(x,y+v*h,z,w*(u-.5),1,0,(kind+.02+u*.96)/4,1-v,shade,4);
    }
  }
  function upload(dynamic){
    const buffer=dynamic||gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    const data=new Float32Array(vertices);vertices.length=0;
    gl.bufferData(gl.ARRAY_BUFFER,data,dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
    return {buffer,count:data.length/10};
  }
  function draw(mesh){
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffer);
    for(let i=0;i<4;i++){gl.enableVertexAttribArray(attrs[i]);gl.vertexAttribPointer(attrs[i],i===3?1:3,gl.FLOAT,false,40,i*12)}
    gl.drawArrays(gl.TRIANGLES,0,mesh.count);
  }
  for(let i=0;i<20;i++){
    const p=(j,y)=>[860*sin(j*tau/20),y,860*cos(j*tau/20)];
    quad(p(i,-450),p(i+1,-450),p(i+1,1050),p(i,1050),0xffffff,3);
  }
  const sky=upload(),dynamic=gl.createBuffer(),chunks=new Map();

  function section(d){
    const p=route.at(d),a=cos(p.yaw),b=sin(p.yaw);
    return (x,h)=>[p.x+x*a,p.y+h,p.z-x*b];
  }
  function landscape(d,x){
    const l=route.l,side=Math.sign(x),u=Math.abs(x);
    if(u<4)return -.42;
    const hills=sin(d*.012+side*1.3+l)+.55*cos(d*.031+side)+.18*sin(d*.07+x*.32);
    const v=Math.max(0,u-10),bank=Math.max(0,u-37);
    return -.55+v*(.14+.19*hills)+bank*(.20+.135*l+.11*sin(d*.042+side))+sin(x*.18)*v*.06;
  }
  function tunnel(a,b){
    const ring=(f,i,r)=>f(r*cos(Math.PI*i/12),2.4+r*sin(Math.PI*i/12));
    for(let i=0;i<12;i++){
      quad(ring(a,i,4.45),ring(a,i+1,4.45),ring(b,i+1,4.45),ring(b,i,4.45),0x908d85,8);
    }
    for(const s of [-1,1]){
      quad(a(s*4.45,-.5),a(s*4.45,2.4),b(s*4.45,2.4),b(s*4.45,-.5),0x797c7a,8);
      quad(a(s*4.42,1.1),a(s*4.42,1.18),b(s*4.42,1.18),b(s*4.42,1.1),0xf0ac48,8);
      box(s*4.2,2.55,0,.14,.13,2.4,0xffde98,7);
    }
    for(let i=0;i<12;i++)quad(ring(a,i,4.34),ring(a,i+1,4.34),ring(a,i+1,4.45),ring(a,i,4.45),0x54595e,8);
  }
  function portal(f){
    const point=(i,r)=>f(r*cos(i*Math.PI/12),2.4+r*sin(i*Math.PI/12));
    for(let i=0;i<12;i++){
      quad(point(i,4.45),point(i+1,4.45),point(i+1,5.3),point(i,5.3),0xb6a893,2);
      quad(point(i,5.3),point(i+1,5.3),point(i+1,22),point(i,22),0x968374,2);
    }
    for(const s of [-1,1]){
      quad(f(s*4.45,-1),f(s*4.45,2.4),f(s*22,2.4),f(s*22,-1),0x938675,2);
      quad(f(s*22,-1),f(s*22,2.4),f(s*15,17),f(s*57,1),0x948976,2);
    }
  }
  function station(d,at){
    // Plataforma do lado oposto ao da primeira câmera.
    box(5,.18,0,6,.96,10.05,0xbfafa3,2);
    box(2.38,.69,0,.23,.025,10.05,0xffc539);
    if(d===at.d&&at!==route.stops[0]){
      box(-2.3,1.15,0,.13,2.75,.15,0x393933);
      for(let j=0;j<6;j++)box(-2.3,1.45+j*.2,0,.83,.204,.1,j%2?0xffffff:0x141d25);
    }
    if(!route.people&&(at===route.stops[0]||at===route.stops.at(-1))){
      box(10,.18,0,4,.96,10.05,0xb0a59a,2);
      return;
    }
    box(6.42,2.55,0,.2,4.12,.2,0x374d50);
    box(5.2,4.76,0,6.5,.26,10.04,0x773728,2);
    box(1.97,4.67,0,.14,.27,10.1,0x393e39);
    for(let j=-5;j<5;j++)box(5.2,4.92,j,6.55,.09,.14,0x6a3a33);
    if(d%30===0){
      box(5,3.58,0,1.77,.66,.095,0x083955);
      box(5,3.48,-.06,1.48,.095,.12,0xfbd38b);
      box(5,4.07,0,.12,.53,.14,0x1e2b37);
    }
    box(5.15,4.55,0,6.3,.14,.18,0x9b8d78);
    box(4.3,4.48,0,.15,.09,2,0xffe7a0,7);
    if(d%20===0){
      box(6.8,1.1,0,.67,.12,2.5,0x855637);
      for(const z of [-1,1])box(6.8,.88,z,.29,.4,.2,0x343434);
    }
    if(d<at.d-20&&d>at.d-90){
      box(11.5,2.5,0,6,5.2,10.02,0xe3be8d,2);
      box(11.5,5.3,0,6.8,.75,10.1,0x87492d);
      for(let j=-4;j<5;j+=3)box(8.43,2.5,j,.18,2.2,1.55,0x354954,6);
    }
  }
  function build(i){
    const r=SerraModel.rand((i+41)*34561+route.id);
    const wide=[-210,-150,-110,-73,-45,-26,-13,-6,-2.25,2.25,6,13,26,45,73,110,150,210];
    for(let d=i*100;d<i*100+100;d+=10){
      const a=section(d),b=section(d+10),p=route.at(d+5);
      const site=route.stops.find(t=>d>=t.d-205&&d<t.d+40);
      const over=p.feature==='bridge',inside=p.feature==='tunnel';
      const strip=(x,y,u,v,c,t)=>quad(a(x,y),a(u,v),b(u,v),b(x,y),c,t);
      frame(p);
      if(!over){
        for(let k=1;k<wide.length;k++){
          const h=(s,x)=>landscape(s,x);
          const x=wide[k-1],y=wide[k];
          quad(a(x,h(d,x)),a(y,h(d,y)),b(y,h(d+10,y)),b(x,h(d+10,x)),route.l===2?0xffe1b3:0xd4eac1,1);
        }
        if(!inside){
          for(const side of [-1,1]){
            // Mantém o gabarito das câmeras livre de galhos.
            for(let j=0;j<17;j++){
              const u=side*(8+Math.pow(r(),1.6)*78),t=d+r()*10;
              if(site&&Math.abs(u)<18||Math.abs(u)<17)continue;
              // Faixa livre à esquerda da estação inicial para a tomada panorâmica.
              if(side<0&&t<54&&t>-350&&Math.abs(u)<57)continue;
              const y=landscape(t,u),h=4+r()*13;
              const kind=(r()*4)|0;
              tree(...section(t)(u,y-1),h,h*(kind<2?.69:1.08),kind,.74+r()*.54);
              if(Math.abs(u)<26){
                const f=section(t-1.8),g=section(t+1.8);
                quad(f(u-2,y+.12),f(u+2,y+.12),g(u+2,y+.12),g(u-2,y+.12),0x354328,2);
              }
            }
          }
          if(site)station(d,site);
          else if(d%40===0){
            const ground=landscape(d+5,-13);
            box(-13,ground+2.96,0,.17,6.2,.17,0x66472e);
            box(-13,ground+5.55,0,1.6,.1,.14,0x57462c);
            for(const x of [-13.62,-12.38])box(x,ground+5.69,0,.14,.29,.14,0xd3dadb);
          }
        }else{
          tunnel(a,b);
          if(route.at(d-1).feature!=='tunnel')portal(a);
          if(route.at(d+10).feature!=='tunnel')portal(b);
        }
      }else{
        const river=route.sites.find(f=>d>=f.start&&d<f.end);
        const water=route.at(river.start).y-18;
        const level=(f,x)=>{const p=f(x,0);p[1]=water;return p};
        quad(level(a,-280),level(a,280),level(b,280),level(b,-280),0x447883,5);
        for(const side of [-1,1]){
          const cliff=(f,t)=>f(side*(187+22*sin(t*.017)),45+18*cos(t*.046+side));
          quad(level(a,side*144),cliff(a,d),cliff(b,d+10),level(b,side*144),0xb5c49c,1);
        }
        strip(-2.74,-.24,2.74,-.24,0x584943,2);
        for(const side of [-1,1]){
          const x=side*2.57;
          strip(x,-1.6,x,-.1,0x783c28,2);
          for(const y of [.58,1.1])strip(x,y,x,y+.07,0xa35431,0);
          for(let k=-5;k<5;k+=2.5)box(x,.5,k,.1,1.4,.11,0x8f432c);
          if(d%30===0)box(side*1.83,-15,0,1.33,30,2.2,0xa9a6a3,2);
        }
        if(route.at(d-1).feature!=='bridge'||route.at(d+10).feature!=='bridge'){
          const start=d===river.start,t=start?d:d+10,f=start?a:b;
          const shore=x=>{
            const point=section(t+(start?1:-1)*(16+7*sin(x*.08)+4*cos(.21*x)));
            return level(point,x);
          };
          for(let k=1;k<wide.length;k++){
            const x=wide[k-1],y=wide[k];
            quad(f(x,landscape(t,x)),f(y,landscape(t,y)),shore(y),shore(x),0xd1c9a6,1);
          }
        }
      }
      const mat=inside?8:2;
      strip(-2.2,-.36,2.2,-.36,0x97877b,mat);
      strip(-1.61,-.19,1.61,-.19,0x8c8681,mat);
      for(const side of [-1,1]){
        strip(side*1.61,-.19,side*2.28,-.42,0x716a68,mat);
        const x=side*.75;
        strip(x,-.13,x,.032,0x754c3a,mat);
        strip(x-.057,.035,x+.057,.035,0xbcc9ca,inside?8:0);
      }
      for(let j=0;j<14;j++){
        const t=d+j*10/14,f=section(t),g=section(t+.23);
        quad(f(-1.29,-.085),f(1.29,-.085),g(1.29,-.085),g(-1.29,-.085),0x4d3b2f,mat);
      }
    }
    return upload();
  }

  const iron=0x232930,brass=0xd89c43,rim=0x949ca0,red=0xae2d1c;
  // O pacote local é carregado sob demanda para não ocupar a GPU nos demais jogos.
  let engineMesh,requested;
  function releaseEngine(){
    requested=null;
    if(engineMesh){
      for(const [unit,tex] of [[4,colorMap],[5,metalMap]]){
        gl.activeTexture(gl.TEXTURE0+unit);
        gl.bindTexture(gl.TEXTURE_2D,tex);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        gl.generateMipmap(gl.TEXTURE_2D);
      }
      gl.deleteBuffer(engineMesh.verts);gl.deleteBuffer(engineMesh.indices);
      engineMesh=null;
    }
  }
  function prepareEngine(engine){
    const key=engine?'diesel':'vapor';
    if(requested===key)return;
    releaseEngine();requested=key;
    const install=()=>{
      if(requested!==key||gl.isContextLost())return;
      const data=window['serra_'+key];
      if(!data)return;
      const images=[new Image(),new Image()];
      images[0].src=data.color;images[1].src=data.metal;
      Promise.all(images.map(img=>img.decode())).then(()=>{
        if(requested!==key||gl.isContextLost()||engineMesh)return;
        images.forEach((img,i)=>{
          gl.activeTexture(gl.TEXTURE4+i);
          gl.bindTexture(gl.TEXTURE_2D,i?metalMap:colorMap);
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
        });
        function buffer(target,source){
          const b=gl.createBuffer(),raw=atob(source),bytes=new Uint8Array(raw.length);
          for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
          gl.bindBuffer(target,b);gl.bufferData(target,bytes,gl.STATIC_DRAW);
          return b;
        }
        engineMesh={verts:buffer(gl.ARRAY_BUFFER,data.vertices),indices:buffer(gl.ELEMENT_ARRAY_BUFFER,data.indices),parts:data.parts};
      }).catch(e=>console.warn('Textura da locomotiva indisponível',e));
    };
    if(window['serra_'+key])install();
    else{
      const script=document.createElement('script');
      script.src='assets/ferrovia/ferrovia-'+key+'.js';
      script.onload=()=>{script.remove();install()};
      script.onerror=()=>{script.remove();console.warn('Usando a locomotiva simplificada')};
      document.head.appendChild(script);
    }
  }
  function locomotive(s,pose,roll){
    const paint=SerraModel.paints[s.paint];
    gl.uniform4f(enamel,(paint>>16)/255,((paint>>8)&255)/255,(paint&255)/255,s.engine);
    gl.uniform1f(cabLight,s.cabin?1:0);
    transform(pose,roll);
    gl.bindBuffer(gl.ARRAY_BUFFER,engineMesh.verts);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,engineMesh.indices);
    gl.vertexAttribPointer(attrs[0],3,gl.SHORT,false,14,0);
    gl.vertexAttribPointer(attrs[1],3,gl.BYTE,true,14,6);
    gl.vertexAttribPointer(attrs[2],2,gl.UNSIGNED_SHORT,true,14,10);
    gl.vertexAttribPointer(attrs[3],1,gl.UNSIGNED_BYTE,false,14,9);
    for(const [name,offset,count,x,y,z] of engineMesh.parts){
      let angle=0,dy=0,dz=0;
      if(name.startsWith('wheelset')||name.startsWith('driver')){
        angle=s.metres/(y-.636);
      }else if(name!=='body'){
        // Os pinos das duas faces da roda motriz estão defasados em 90 graus.
        const start=name.endsWith('_L')?Math.PI*.75:Math.PI*1.25;
        const spin=start+s.metres/.94;
        const pinY=.33*cos(spin),pinZ=.33*sin(spin);
        if(name.startsWith('coupling')){
          dy=pinY-.33*cos(start);dz=pinZ-.33*sin(start);
        }else{
          const length=Math.hypot(z+.8-.33*sin(start),.33*cos(start));
          dz=-.8+pinZ+Math.sqrt(length*length-pinY*pinY)-z;
          if(name.startsWith('connecting'))angle=Math.asin(pinY/length)-Math.asin(.33*cos(start)/length);
        }
      }
      const a=cos(angle),b=sin(angle);
      gl.uniform4f(gear,a,b,dy+y*(1-a)+z*b-.60,dz+z*(1-a)-y*b);
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,offset);
    }
  }
  const {carOffset,carDistance}=SerraModel;
  function loco(s,inCab){
    const paint=SerraModel.paints[s.paint];
    box(0,.075,0,2.96,.045,11.8,0x201e1b);
    box(0,1.09,0,2.75,.42,11.35,iron);
    for(const side of [-1,1]){
      // Corrimãos, linhas de rebites e estribos da caldeira.
      box(side*1.44,1.53,1.13,.09,.09,8.2,brass);
      for(let j=0;j<14;j++)box(side*1.395,1,-5+j*.78,.05,.082,.086,rim);
      for(const z of [-1.8,-.3,1.2,2.7,4.2])box(side*1.37,1.82,z,.053,.64,.053,rim);
      box(side*1.37,2.14,1.11,.052,.052,6.62,rim);
    }
    for(const dir of [-1,1]){
      box(0,1,5.78*dir,3,.36,.22,red);
      for(const x of [-.9,.9])tube(x,.99,5.95*dir,.21,.23,iron,2,8);
    }
    if(!s.engine){
      tube(0,2.48,1.13,1.14,7.91,iron,2,22);
      for(const z of [-1,.65,2.25,4.04,5.04])tube(0,2.48,z,1.158,.095,brass,2,22);
      tube(0,2.45,5.14,.9,.19,0x111a21,2,16);
      tube(0,3.94,4.03,.35,1.15,iron,1,14);tube(0,4.54,4.03,.47,.17,brass,1);
      tube(0,4.64,4.03,.39,.05,0x151419,1);
      tube(0,3.64,1.08,.43,.72,brass,1);
      tube(0,4.03,1.08,.39,.11,0x986726,1);
      box(0,1.47,1,3,.11,8.65,iron);
      for(const side of [-1,1]){
        box(side*1.18,2.17,.96,.055,.082,7.65,brass);
        tube(side*1.07,.97,3.75,.37,1.44,iron,2,10);
        box(side*1.3,1.7,-.4,.23,.14,5.09,0x646a69);
      }
    }else{
      box(0,2.26,1.39,2.42,2.08,7.87,paint);
      box(0,3.34,1.42,2.46,.17,8.04,iron);
      box(0,2.17,1.39,2.48,.25,7.92,0xffca64);
      for(const side of [-1,1])for(let j=0;j<13;j++)box(side*1.226,2.79,-1+j*.38,.07,.56,.21,iron);
    }
    box(0,1.87,-4.06,3,1.26,3.21,paint);
    box(0,2.23,-4.06,3.04,.13,3.24,brass);
    if(!inCab){
      box(0,4.16,-4,3.37,.24,3.76,iron);
      box(0,4.29,-4,3,.1,3.49,0x45484a);
    }
    for(const side of [-1,1]){
      for(const z of [-5.57,-4.8,-2.55])box(side*1.43,3.21,z,.18,1.73,.2,paint);
      box(side*1.46,2.6,-4,.16,.12,3.37,brass);
      box(side*1.54,1.85,-3.92,.07,.4,.95,0x252521);
      for(let j=0;j<3;j++)box(side*1.589,1.88,-4.18+j*.25,.03,.23,.093,brass);
      if(!inCab)box(side*1.437,3.29,-3.69,.04,1.29,1.92,0x273c44,6);
      for(let j=0;j<3;j++)box(1.54*side,.54+j*.23,-5.18,.36,.07,.65,rim);
      if(!inCab){
        for(let j=0;j<6;j++){
          const z=-4.47+j*1.78,r=j<4?.81:.54;
          tube(side*1.04,r,z,r,.29,iron,0,12);
          tube(side*1.2,r,z,r*.86,.04,rim,0,12);
          tube(side*1.24,r,z,r*.73,.062,red,0,12);
          tube(side*1.29,r,z,.19,.095,iron,0,8);
        }
      }
    }
    box(0,3.29,-5.61,2.83,1.8,.07,paint);
    for(const x of [-.71,.71])box(x,3.26,-5.67,.99,.93,.08,s.cabin?0xf1c880:0x223948,s.cabin?7:6);
    box(0,3.23,-2.55,.21,1.69,.17,paint);
    box(0,2.55,-2.79,2.83,.29,.58,s.cabin?0x97764c:0x323439);
    for(const x of [-1.2,1.2]){
      tube(x,1.68,5.31,.209,.31,brass,2,10);
      tube(x,1.68,5.48,.157,.05,s.lamps?0xffefa3:0x3d4446,2,10,s.lamps?7:0);
    }
  }
  // Na traseira, a locomotiva fica a mais de 150 m. Uma única malha substitui
  // as peças mecânicas que, nessa escala, ocupariam menos de um pixel.
  function distantEngine(s){
    const paint=SerraModel.paints[s.paint],length=s.engine?19.6:13.2;
    box(0,.83,0,2.56,1.46,length,iron);
    if(s.engine){
      box(0,2.61,-2.56,2.32,2.43,13.32,paint);
      box(0,2.95,5.38,2.95,3.08,3.35,paint);
      box(0,4.52,5.38,3.08,.17,3.66,s.engine===2?rim:iron);
      box(0,2.16,8.18,2.18,1.64,2.44,paint);
      box(0,3.88,-2.56,2.41,.16,13.32,s.engine===2?rim:iron);
      box(0,3.31,5.54,3.02,.72,2.55,s.cabin?0xffd794:0x213041,s.cabin?7:0);
    }else{
      tube(0,2.55,.92,1.26,10.4,paint,2,8);
      tube(0,2.55,5.22,1.29,1.95,iron,2,8);
      tube(0,3.92,5.23,.32,1.12,iron,1,6);
      box(0,2.75,-5.17,2.82,2.56,2.68,paint);
      box(0,4.12,-5.17,2.97,.23,2.83,iron);
      box(0,3.15,-6.53,2.44,.69,.06,s.cabin?0xffd794:0x213041,s.cabin?7:0);
    }
  }
  function distantCar(s,i){
    const paint=SerraModel.paints[s.paint];
    box(0,.74,0,2.52,.94,11.91,iron);
    box(0,.82,6,.52,.26,1.1,iron);
    if(route.people){
      box(0,2.51,0,2.94,2.94,11.91,paint);
      box(0,4.07,0,3.02,.23,11.97,0x788289);
      for(const side of [-1,1]){
        const x=side*1.48;
        const panel=(y,z,h,w,c,t)=>quad(place(x,y,z),place(x,y+h,z),place(x,y+h,z+w),place(x,y,z+w),c,t);
        panel(2.15,-5.88,.11,11.72,brass,0);
        for(let j=0;j<7;j++)panel(2.54,-5.5+j*1.35,.92,1.02,s.cabin?0xf0bf7c:0x1b2e38,s.cabin?7:0);
        panel(1.1,4.24,2.35,1.65,0xc78732,0);
      }
    }else{
      box(0,1.24,0,2.86,.4,11.93,0x754e39);
      if(!s.load)return;
      if(route.job===2){
        box(0,2.13,0,2.46,1.37,10.65,0x724326);
        for(let j=-1;j<=1;j++)tube(j*.82,2.63,0,.403,10.7,0x854d2c,2,6);
      }else box(0,2.53,0,2.77,2.18,10.88,containerTones[i%4],2);
      for(const z of [-3.8,3.8])box(0,route.job===2?3.05:3.64,z,2.74,.07,.18,iron);
    }
  }
  const containerTones=[0x915238,0x397084,0xb37232,0x42675d];
  function rearLights(backing){
    box(0,.91,-6.02,2.72,.34,.19,0x702b24);
    box(0,.74,-6.25,.46,.27,.53,iron);
    for(const side of [-1,1]){
      const x=side*1.12,y=route.people?2.3:1.18;
      box(x,y,-6.04,.42,.42,.2,iron);
      tube(x,y,-6.16,.165,.12,0xa72217,2,10);
      tube(x,y,-6.24,.119,.05,backing?0xfff8db:0xff3924,2,10,7);
      box(x,.93,-6.135,.26,.08,.04,0xffd47c,7);
    }
  }
  function wagon(s,i,far){
    const paint=SerraModel.paints[s.paint];
    box(0,.96,0,2.68,.28,11.88,iron);
    box(0,.83,6,1,.22,.68,iron);
    box(0,.61,0,1.85,.6,4.36,0x202025);
    for(const side of [-1,1]){
      box(side*1.34,.95,0,.09,.18,11.89,0x3b3e3d);
      for(const z of [-4.08,4.08]){
        box(side*.94,.53,z,.41,.74,2.78,0x202128);
        if(!far){
          box(side*1.24,.55,z,.13,.33,2.52,0x373739);
          for(const k of [-.74,.74]){
            tube(side*.76,.47,z+k,.455,.22,0x393639,0,12);
            tube(side*.9,.47,z+k,.407,.05,0x706e64,0,12);
            tube(side*1.24,.47,z+k,.185,.27,0x575455,0,8);
          }
          for(let j=0;j<5;j++)tube(side*1.29,.42+j*.065,z,.135,.042,0x63615b,1,7);
        }
      }
    }
    if(route.people){
      // Vestíbulo recuado atrás das duas folhas deslizantes.
      box(0,2.5,-.87,2.93,2.91,10.14,paint);
      box(-.44,2.5,5.07,2.05,2.91,1.74,0x262b32);
      box(0,3.67,5.07,2.93,.55,1.74,paint);
      box(0,3.96,0,3.02,.09,11.99,0x25292d);
      const roof=(x,z)=>place(x,4.25-.108*x*x,z);
      for(let j=0;j<10;j++){
        const x=-1.5+j*.30;
        quad(roof(x,-5.99),roof(x+.3,-5.99),roof(x+.3,5.99),roof(x,5.99),0x788289);
        for(const end of [-5.99,5.99])quad(roof(x,end),roof(x+.3,end),place(x+.3,4,end),place(x,4,end),0x404a50);
      }
      if(!far){
        for(const z of [-3.67,2.85]){
          box(0,4.26,z,1.11,.14,1.29,0x494f53);
          for(let j=-4;j<=4;j++)box(0,4.34,z+j*.124,.92,.043,.064,0x77868b);
        }
        for(const z of [-5.98,5.98]){
          box(0,2.35,z,1.46,2.63,.14,iron);
          box(0,2.58,z*1.016,.85,1.94,.045,0x454d4e);
          box(0,2.96,z*1.02,.61,.71,.05,0x213041,6);
        }
      }
      box(0,2.2,-.87,2.98,.12,10.14,brass);
      box(1.54,1.08,5.05,.52,.14,1.71,0x484e50);
      box(1.79,1.12,5.05,.05,.05,1.71,brass);
      box(.68,3.31,5.05,.21,.08,1.32,0xffdf99,7);
      for(const side of [-1,1]){
        box(1.47*side,3.62,-.87,.035,.042,10.14,brass);
        box(1.47*side,1.36,-.87,.035,.055,10.14,brass);
        for(let j=0;j<7;j++){
          const z=-4.99+j*1.35;
          if(!far)box(1.471*side,3,z,.046,1.063,1.12,0x21272a);
          box(1.49*side,3,z,.036,.933,1.005,s.cabin?0xf0bf7c:0x16293a,s.cabin?7:6);
          if(!far)box(1.515*side,3.23,z,.022,.036,1.062,0x859697);
        }
        if(side<0||!s.doors)doorPanels(side,0);
      }
    }else{
      box(0,1.23,0,2.86,.41,11.93,0x754e39);
      if(!s.doors&&s.load)payload(i,0,1.44);
    }

  }
  function doorPanels(side,open){
    for(const k of [-1,1]){
      const z=5.05+k*(.44+open*.88),x=side*1.53;
      box(x,2.27,z,.078,2.33,.86,0xc78732);
      box(x+side*.048,2.76,z,.045,.88,.64,0x1f333d,6);
      box(x+side*.052,2.25,z-k*.32,.03,2.29,.042,iron);
      box(x+side*.064,1.74,z,.04,.065,.77,0xffddb0);
    }
  }
  function payload(i,x,y){
    if(route.job===2){
      for(let j=0;j<6;j++){
        const u=x+(j%3-1)*.84,v=y+.43+(j>=3?.77:0);
        tube(u,v,0,.415,10.7,0x854d2c,2,9);
        for(const sign of [-1,1])tube(u,v,sign*5.36,.347,.028,0xdbab70,2,9);
      }
      for(const z of [-3.85,3.85])for(const side of [-1,1])box(x+side*1.26,y+.78,z,.08,1.62,.16,iron);
    }else{
      const tone=containerTones[i%4];
      box(x,y+1.09,0,2.7,2.18,10.79,tone,2);
      for(let j=-15;j<=15;j++)box(x,y+1.09,j*.34,2.79,2.14,.17,tone);
      for(const sign of [-1,1]){
        box(x,y+1.09,5.42*sign,2.72,2.19,.065,0x30373a);
        for(const side of [-1,1]){
          box(x+side*.65,y+1.09,5.46*sign,1.245,2.04,.066,tone);
          for(const bar of [.27,1.04])tube(x+side*bar,y+1.09,5.51*sign,.035,2.16,0xb0ada0,1,6);
        }
      }
      box(x+1.406,y+1.45,3,.06,.53,2.65,0xf2ddae);
      for(let j=-1;j<=1;j++)box(x+1.44,y+1.45,3+j*.72,.042,.26,.49,tone);
    }
    for(const z of [-3.8,3.8])box(x,y+(route.job===2?1.63:2.2),z,2.75,.09,.2,iron);
  }
  function crane(i,scene){
    const clamp=v=>SerraModel.clamp(v,0,1),ease=v=>{const f=clamp(v);return f*f*(3-2*f)};
    const t=clamp((scene.cargo-(i-1)*.055)/.82);
    const f=scene.terminal?1-t:t;
    const x=5.2*(1-ease((f-.26)/.48));
    const y=.68+2.87*ease(f/.26)-2.11*ease((f-.74)/.26);
    const top=y+(route.job===2?1.75:2.32);
    const yellow=0xedaa27;
    for(const z of [-5.73,5.73]){
      box(2.63,7.15,z,11.52,.54,.38,yellow);
      box(2.63,7.44,z,11.68,.09,.46,iron);
      for(const u of [-2.72,7.98]){
        box(u,3.61,z,.36,7.18,.35,yellow);
        box(u,.72,z,.65,1.54,.68,iron);
        for(let k=0;k<3;k++)box(u,1.71+k*.42,z,.385,.18,.37,iron);
      }
      box(x,6.87,z,1.86,.48,.64,0xb65220);
      for(const sign of [-1,1]){
        box(x+sign*1.06,(6.77+top)/2,z*.91,.055,6.77-top,.055,iron);
      }
      box(x,top,z*.91,2.82,.18,.28,yellow);
      box(5,6.85,z,.86,.12,.21,0xffdfaa,7);
    }
    box(x,6.7,0,1.5,.3,11.6,iron);
    for(const sign of [-1,1])box(x+sign*1.12,top,0,.14,.15,10.67,yellow);
    payload(i,x,y);
  }
  function passengers(s,scene){
    const st=route.calls[s.stop];
    if(!st)return;
    // Cada fila tem uma porta. Primeiro sai quem chegou, depois a fila avança.
    for(let i=1;i<=(scene?2:6);i++){
      const p=route.at((scene?s.metres:st.d)-carOffset(s)-12.5*i);
      for(const exiting of [true,false]){
        if(exiting&&(!scene||!s.stop)||!exiting&&s.stop===route.calls.length-1)continue;
        for(let j=0;j<5;j++){
          const id=j+i*5+(exiting?3:0);
          const phase=exiting?scene.out:scene?.enter||0;
          const progress=SerraModel.clamp((phase-j*.14)/.44,0,1);
          if(exiting?progress<=0:progress>=1)continue;
          const f=exiting?progress:1-progress;
          const length=exiting?4.32-j*.44:1.45+j*.69;
          const x=.98+length*f;
          const along=exiting?5.9-j*1.15:-1.06;
          const z=5.05+Math.max(0,f-.31)*along;
          const stride=progress>0&&progress<1?sin(progress*Math.hypot(length,along*.69)*6.4):0;
          const turn=SerraModel.clamp((f-.24)*5,0,1)*Math.atan2(along,length);
          const floor=.45*SerraModel.clamp((2.19-x)/.56,0,1)+.045*Math.abs(stride);
          const dx=cos(p.yaw),dz=sin(p.yaw);
          frame({x:p.x+x*dx+z*dz,z:p.z-x*dz+z*dx,y:p.y+floor+z*p.grade,yaw:p.yaw-turn+(exiting?Math.PI:0)});
          person(id,stride);
        }
      }
    }
  }
  function person(j,stride){
      const x=0;
      const shirt=[0xb33c22,0x486891,0xe7bc47,0x305245,0x965955][j%5];
      const skin=[0xd69a71,0xf2c09b,0x965f42][j%3];
      const step=.32*stride;
      const hair=[0x30231f,0x633723,0xb37c43,0x28272c][j%4];
      tube(x,1.85,0,.217,.63,shirt,1,7);
      tube(x,2.34,0,.153,.32,skin,1,8);
      tube(x+.02,2.48,0,.167,.134,hair,1,8);
      if(j%4===1)box(.14,2.31,0,.095,.29,.25,hair);
      if(j%4===2)box(-.126,2.46,0,.232,.038,.32,shirt);
      box(-.149,2.32,0,.043,.05,.043,skin);
      box(-.149,2.256,0,.012,.014,.064,0x71382a);
      if(j%3)box(x+.21,1.87,0,.14,.46,.32,0x513f32);
      const base=place;
      function swing(y,angle){
        const c=cos(angle),v=sin(angle);
        place=(x,h,z)=>base(x*c-(h-y)*v,y+x*v+(h-y)*c,z);
      }
      for(const k of [-1,1]){
        place=base;
        box(-.144,2.372,k*.064,.025,.029,.028,0x241f23);
        swing(2.045,-step*k);
        tube(0,1.83,.24*k,.08,.54,shirt,1,6);
        tube(0,1.52,.24*k,.067,.16,skin,1,5);
        swing(1.54,step*k);
        tube(0,1.16,.104*k,.1,.8,0x303644,1,6);
        box(-.04,.77,.104*k,.28,.13,.16,0x202530);
      }
      place=base;
  }
  // Mantém as peças rígidas na GPU. Apenas bielas, rodas e pessoas mudam a cada quadro.
  const parts=new Map(),matrix=new Float32Array(16);
  function vehicle(key,p,roll,buildPart){
    if(!parts.has(key)){
      frame({x:0,y:0,z:0,yaw:0});
      buildPart();
      parts.set(key,upload());
    }
    transform(p,roll);
    draw(parts.get(key));
  }
  function transform(p,roll){
    const a=cos(p.yaw),b=sin(p.yaw),c=cos(roll),v=sin(roll);
    matrix.set([a*c,v,-b*c,0,-a*v,c,b*v,0,b,p.grade,a,0,p.x,p.y,p.z,1]);
    gl.uniformMatrix4fv(model,false,matrix);
  }
  function motion(s,roll,pose){
    frame(pose,roll);
    const a=s.metres/.81;
    for(const side of [-1,1]){
      for(let j=0;j<4;j++){
        const z=-4.47+j*1.78;
        for(let k=0;k<5;k++){
          const angle=a+k*tau/5;
          tube(side*1.28,.81+.425*sin(angle),z+.425*cos(angle),.108,.04,iron,0,5);
        }
        tube(side*1.45,.81+.29*sin(a),z+.29*cos(a),.14,.11,brass,0,8);
      }
      box(side*1.38,.81+.29*sin(a),-1.78+.29*cos(a),.12,.12,5.66,0xd0cfbb);
    }
  }
  function clearParts(){
    for(const m of parts.values())gl.deleteBuffer(m.buffer);
    parts.clear();
  }
  // Histerese para não redimensionar o canvas a cada oscilação de FPS.
  let style,quality=1,windowStart=0,frames=0;
  function rearScale(active){
    if(!active){windowStart=frames=0;quality=1;return 1}
    const now=performance.now();
    if(!windowStart||now-windowStart>3000){windowStart=now;frames=0}
    else if(now-windowStart>=1500){
      const fps=1000*frames/(now-windowStart);
      if(fps<28)quality=Math.max(.7,quality-.15);
      else if(fps>45)quality=Math.min(1,quality+.15);
      frames=0;windowStart=now;
    }
    frames++;
    return quality;
  }
  function clearChunks(){
    clearParts();
    for(const m of chunks.values())gl.deleteBuffer(m.buffer);
    chunks.clear();
  }
  function render(r,s,intro,tip,eco,orbit=0){
    if(gl.isContextLost())return;
    if(route!==r){clearChunks();route=r}
    const w=canvas.clientWidth,h=canvas.clientHeight;
    const rear=s.cam===3&&!intro&&!tip&&!s.doors?SerraModel.rearView(r,s,w>h,orbit):null;
    if(!rear)prepareEngine(s.engine);
    const maxPixels=eco?820:rear?1200:1450;
    const ratio=rearScale(!!rear)*Math.min(devicePixelRatio||1,1.65,maxPixels/Math.max(w,h));
    const width=Math.max(1,Math.round(w*ratio)),height=Math.max(1,Math.round(h*ratio));
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height)}
    const d=s.metres,front=r.at(d),dark=rear?rear.inside:front.feature==='tunnel';
    // O topo de um modelo com rotação positiva se move para -X.
    const side=s.cam===1?1:-1;
    const roll=tip?-s.derailSide*tip:0;
    const pose={...front};
    if(tip){
      const slide=s.derailSide*(1.05*(1-cos(tip))+.42*tip);
      pose.x+=slide*cos(front.yaw);pose.z-=slide*sin(front.yaw);
      pose.y+=1.13*sin(tip);
    }
    const scene=s.doors?SerraModel.platform(r,s):null;
    const inCab=!rear&&!intro&&!scene&&!tip&&(s.cam===2||dark||r.at(d-24).feature==='tunnel'||r.at(d+6+orbit*16).feature==='tunnel');
    const sweep=intro?Math.min(1,intro/.34):tip?0:orbit;
    const zoom=intro?Math.pow(Math.max(0,(intro-.34)/.66),1.75):0;
    const wide=w/h>1,span=r.cars*12.5;
    let camera,focus;
    if(rear){
      camera=rear.camera;focus=rear.focus;
    }else if(tip&&[d-14,d,d+6].some(t=>r.at(t).feature==='tunnel')){
      camera=section(d-10)(-s.derailSide*2.6,4.75);
      focus=section(d)(s.derailSide*.7,1.75);
    }else if(scene){
      // Corte para a plataforma seguido de um recuo suave, sem cruzar o teto do vagão.
      const u=Math.min(1,scene.t/1.55),pull=u*u*(3-2*u);
      const pan=scene.t/scene.total;
      frame(r.at(carDistance(s,1)));
      if(r.people){
        camera=place(5.08+.84*pull,2.94+.55*pull,(wide?3.5:1.8)-pull*2.96+pan*1.16);
        focus=place(2.36,1.89,5.09+.52*pan);
      }else{
        camera=place((wide?10.8:13.6)+pull*1.95,5.2+pull*1.46,3.44-pan*5.4);
        focus=place(2.58,3.36,0);
      }
    }else if(inCab){
      frame(front,roll);
      camera=s.engine&&engineMesh?place(-.91,3.8,6.72):place(-1.21,3.92,-3.99);
      focus=section(d+32)(s.engine?-.93:-1.18,1.56);
    }else{
      const nearPlatform=side>0&&!intro?r.stops.reduce((n,p)=>Math.max(n,
        SerraModel.clamp(Math.min(d-p.d+244,p.d+94-d)/24,0,1)),0):0;
      const gap=carOffset(s)+(wide?11.6:15.6)-nearPlatform*(wide?2:3.5);
      const angle=sweep*sweep*(3-2*sweep);
      const behind=gap*(1-2*angle)+zoom*(span*.51+gap);
      const ref=r.at(d-behind);
      const clearance=wide?9.5:7.6;
      const pull=sin(Math.PI*angle)*(wide?(s.engine?1.8:0):(s.engine?12:6));
      const lateral=side*((clearance+pull-1.8*angle)*(1-nearPlatform)+4.7*nearPlatform+zoom*(wide?.8:1.1)*span);
      camera=[ref.x+lateral*cos(front.yaw),ref.y+5.22-nearPlatform*1.54-1.5*angle*(1-nearPlatform)+zoom*span*(wide?.43:.61),ref.z-lateral*sin(front.yaw)];
      focus=section(d+1+angle*1.8-zoom*(span*.48+2.8))(0,1.25+.48*angle);
    }
    const dx=focus[0]-camera[0],dz=focus[2]-camera[2];
    const yaw=Math.atan2(dx,dz),pitch=Math.atan2(focus[1]-camera[1],Math.hypot(dx,dz));
    gl.uniform4f(view,...camera,yaw);gl.uniform2f(lens,w/h,pitch);
    const head=engineMesh?(s.engine?9.54:6.28):5.48;
    gl.uniform4f(engineCenter,pose.x,pose.y,pose.z,head);
    gl.uniform4f(light,pose.x+head*sin(front.yaw),pose.y+2,pose.z+head*cos(front.yaw),front.yaw);
    gl.uniform3f(env,dark?.055:r.night?(scene?.42:.18):r.l===2?.84:1,s.lamps?1:0,s.elapsed);
    gl.clearColor(.56,.73,.84,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const index=Math.floor(d/100);
    // Mantenha a via desde a câmera até além da locomotiva, sem aumentar
    // a janela de terreno em função do número de vagões.
    const lo=rear?Math.floor((rear.d-8)/100):index-(intro?4:sweep>.35?3:1);
    const hi=rear?Math.max(index+1,lo+(eco?5:7)):index+(eco?4:6);
    for(const [k,v] of chunks)if(k<lo||k>hi){gl.deleteBuffer(v.buffer);chunks.delete(k)}
    for(let k=lo;k<=hi;k++){
      if(!chunks.has(k))chunks.set(k,build(k));
      draw(chunks.get(k));
    }
    // O teste de profundidade evita sombrear o céu por trás do terreno.
    draw(sky);
    const current=[s.paint,s.engine,s.cabin,s.lamps,s.doors,!!s.load].join('/');
    if(style!==current){clearParts();style=current}
    if(rear)vehicle('distantEngine',pose,0,()=>distantEngine(s));
    else if(engineMesh)locomotive(s,pose,roll);
    else vehicle(inCab?'cab':'loco',pose,roll,()=>loco(s,inCab));
    let count=2;
    if(inCab)count=0;
    else if(rear||intro)count=r.cars;
    else if(scene)count=4;
    else if(sweep>.35)count=Math.min(r.cars,eco?7:14);
    for(let j=0;j<count;j++){
      const i=rear?r.cars-j:j+1;
      const tail=i===r.cars;
      const low=!scene&&j>=(eco?2:4),far=j>=2;
      const key=(tail?(s.backing?'tailReverse':'tail'):low?'low':far?'far':'near')+(route.people||r.job===2?0:i%4);
      vehicle(key,r.at(carDistance(s,i)),0,()=>{
        if(low&&!tail)distantCar(s,i);
        else wagon(s,i,far&&!tail);
        if(tail)rearLights(s.backing);
      });
    }
    gl.uniformMatrix4fv(model,false,identity);
    if(scene)for(let i=1;i<=4;i++){
      frame(r.at(carDistance(s,i)));
      if(r.people)doorPanels(1,scene.open);
      else crane(i,scene);
    }
    if(!rear&&!inCab&&!engineMesh)motion(s,roll,pose);
    if(vertices.length)draw(upload(dynamic));
    if(r.people&&!rear){
      if(s.doors){
        passengers(s,scene);
        if(vertices.length)draw(upload(dynamic));
      }else if(r.calls[s.stop]?.d-d<190&&s.stop<r.calls.length-1){
        const key='platform'+s.stop;
        if(!parts.has(key)){passengers(s);parts.set(key,upload())}
        draw(parts.get(key));
      }
    }
    return inCab;
  }
  canvas.onwebglcontextlost=e=>e.preventDefault();
  return {render,clearChunks(){clearChunks();releaseEngine()}};
}
