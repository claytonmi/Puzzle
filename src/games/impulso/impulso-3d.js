function createImpulsoScene(canvas){
  const T=ImpulsoTHREE, V=T.Vector3;
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(56,2,.22,7200);
  const skyLight=new T.HemisphereLight(0xe1eeff,0x877061,1.86),sun=new T.DirectionalLight(0xffebcd,2.82);
  sun.position.set(80,96,46);
  const flare=new T.PointLight(0xff7620,0,27,1.55);
  scene.add(skyLight,sun,flare);
  const loader=new T.TextureLoader();
  function texture(url){
    const t=loader.load(url);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;
    return t;
  }
  const metal=texture(impulsoMetal),grass=texture(rescueTextures.grass),rock=texture(rescueTextures.rock),sky=texture(rescueTextures.sky);
  sky.generateMipmaps=false;sky.minFilter=T.LinearFilter;
  const fx=Efeitos3D.tres(T,80,46);
  const group=(parent=scene)=>{const g=new T.Group();parent.add(g);return g};
  const pad=group(),craft=group(),routeObjects=group(),coast=group();
  const geometry=new Map(),mats=new Map();
  const infrared={value:false};
  // Converte a luz da superfície antes da neblina, no próprio passe de desenho.
  // O calor aparente do objeto independe da cor da pintura durante o dia.
  function thermal(mat,floor,contrast){
    const compile=mat.onBeforeCompile,cacheKey=mat.customProgramCacheKey();
    mat.customProgramCacheKey=()=>cacheKey+'-ir';
    mat.onBeforeCompile=(shader,engine)=>{
      compile.call(mat,shader,engine);
      shader.uniforms.irMode=infrared;
      shader.uniforms.irResponse={value:new T.Vector2(floor,contrast)};
      shader.fragmentShader='uniform bool irMode; uniform vec2 irResponse;\n'+shader.fragmentShader.replace('#include <fog_fragment>',`
        if(irMode){
          float signal=dot(gl_FragColor.rgb,vec3(.34,.47,.19));
          float tone=irResponse.x+signal*irResponse.y;
          float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
          gl_FragColor.rgb=vec3(clamp(tone+.037*(grain-.5),.018,1.));
        }
        #include <fog_fragment>`);
    };
  }
  function material(hex,kind=0){
    const key=hex+'_'+kind;
    if(!mats.has(key)){
      let m;
      if(kind===1)m=new T.MeshBasicMaterial({color:hex});
      else if(kind===2)m=new T.MeshLambertMaterial({color:hex});
      else m=new T.MeshPhongMaterial({color:hex,specular:kind===3?0x989daa:0x585d61,shininess:kind===3?55:23,map:kind===3?metal:null});
      if(kind===3)m.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
          'diffuseColor.rgb *= vec3(.28) + texture2D(map,vMapUv).rgb * 1.35;');
      };
      // Relevo antes da câmera térmica, para o calor também mostrar o volume.
      if(kind===3)fx.material(m,{freq:[9,3,9],bump:.10,f0:.24,rugosidade:.36,cor:.14});
      else if(kind===0)fx.material(m,hex===ink?{freq:16,bump:.10,f0:.05,rugosidade:.55,cor:.12}:
        {freq:8,bump:.025,f0:.05,rugosidade:.2,cor:.04});
      if(kind===1)thermal(m,.9,.16);
      else if(kind===2)thermal(m,.04,.85);
      else thermal(m,.13,.8);
      mats.set(key,m);
    }
    return mats.get(key);
  }
  function add(parent,geo,mat,x=0,y=0,z=0){
    const mesh=new T.Mesh(geo,mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh;
  }
  function geo(key,create){
    if(!geometry.has(key))geometry.set(key,create());
    return geometry.get(key);
  }
  function box(g,x,y,z,w,h,d,col,type=0){
    const obj=add(g,geo('box',()=>new T.BoxGeometry()),material(col,type),x,y,z);
    obj.scale.set(w,h,d);return obj;
  }
  function cyl(g,x,y,z,top,base,h,col,type=0,n=24){
    const obj=add(g,geo('c'+[top/base,n],()=>new T.CylinderGeometry(top/base,1,1,n)),material(col,type),x,y,z);
    obj.scale.set(base,h,base);return obj;
  }
  function torus(g,x,y,z,r,t,c,kind=0,n=44){
    const o=add(g,geo('r'+[t/r,n],()=>new T.TorusGeometry(1,t/r,6,n)),material(c,kind),x,y,z);
    o.scale.setScalar(r);return o;
  }
  function ball(g,x,y,z,r,col,type=0){
    const o=add(g,geo('sphere',()=>new T.SphereGeometry(1,24,14)),material(col,type),x,y,z);
    o.scale.setScalar(r);return o;
  }
  const gold=0xff8226,ink=0x1a2633,steel=0xa7b5bf,white=0xf1efe5,glow=0x6cfff3;
  const dome=add(scene,new T.SphereGeometry(5200,40,20),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,uniforms:{...fx.uniforms,pan:{value:sky},air:{value:new T.Color()},irMode:infrared},
    vertexShader:'varying vec2 tex;varying vec3 ray; void main(){tex=uv;ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D pan;uniform vec3 air;uniform bool irMode;varying vec2 tex;varying vec3 ray;${Efeitos3D.glsl}
    void main(){vec3 olhar=normalize(ray);vec2 alvo=fxUV(olhar);
      vec3 sky=texture2D(pan,vec2(alvo.x,1.-alvo.y)).rgb;
      if(!irMode)sky=fxDomo(sky,olhar,1.);
      if(irMode){
        vec3 d=normalize(ray);
        float clouds=smoothstep(.14,.8,sky.r);
        float moon=length(d-normalize(vec3(.245,.097,-1.)));
        float halo=.085*exp(-moon*12.);
        float disc=.72*(1.-smoothstep(.028,.031,moon));
        sky=vec3(.0018+.014*clouds+halo+disc);
      }
      vec3 color=mix(air,sky,smoothstep(.47,.61,tex.y));
      // Acima da névoa, o horizonte desce e as nuvens ficam abaixo do foguete.
      float high=smoothstep(5000.,18000.,cameraPosition.y);
      if(high>0.){
        float h=normalize(ray).y+min(.18,sqrt(cameraPosition.y)*.00055);
        float clouds=texture2D(pan,vec2(tex.x,.55+.37*clamp(-h,0.,1.))).r;
        vec3 below=irMode?vec3(.009+.04*clouds):mix(vec3(.036,.13,.24),air,clouds);
        vec3 above=irMode?sky:vec3(.002,.009,.035);
        vec3 horizon=mix(air,below,smoothstep(.0,.26,-h));
        color=mix(color,mix(horizon,above,smoothstep(-.02,.24,h)),high);
      }
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`}));
  dome.renderOrder=-5;
  const themes=[
    [0xb5d4e8,0x89ad62,0x36542f,0x26768c,0xffedd2],
    [0xfbd8ab,0xe6ad70,0xaa5732,0x528886,0xffddaa],
    [0xcbddec,0xf6fcff,0x91a3b6,0x285777,0xd8edff],
    [0xd6ac9c,0x685750,0x382e30,0xc54913,0xffb781]
  ];
  function pedestal(){
    cyl(pad,0,.04,0,10,11,.38,0x394451,3,48);
    cyl(pad,0,.3,0,5.6,5.9,.5,0x566676,3,48);
    cyl(pad,0,.6,0,3.3,3.6,.27,ink);
    for(const r of [4.7,8.6,9])torus(pad,0,r<5?.58:.28,0,r,.052,r<5?glow:gold,1,72).rotation.x=Math.PI/2;
    for(let j=0;j<24;j++){
      const a=j*Math.PI/12;
      box(pad,Math.sin(a)*7,.255,Math.cos(a)*7,.26,.034,j%3?.75:1.9,j%3?white:gold).rotation.y=a;
    }
    for(const s of [-1,1]){
      const x=s*11,z=-8;
      for(const a of [-1,1])for(const b of [-1,1])box(pad,x+a*.51,7,z+b*.51,.14,14,.14,0x526172,3);
      for(let j=0;j<7;j++){
        box(pad,x,j*2+1,z+.51,.106,2.21,.12,0x93452a).rotation.z=(j%2?1:-1)*.49;
        box(pad,x,j*2,z,1.21,.11,1.21,steel,3);
      }
      box(pad,x,14,z,1.8,.38,1.8,ink);ball(pad,x,14.35,z,.23,0xff482a,1);
      for(let j=0;j<3;j++){
        box(pad,s*(17+5*j),1.7,-17,4,3.4,6,0x7d8a93,3);
        box(pad,s*(17+5*j),2,-13.95,3.8,.3,.18,0xffaa39);
      }
    }
  }
  pedestal();
  // Cada perfil tem extensão, altura na raiz e as duas pontas da borda externa.
  // As superfícies dianteiras acompanham o ombro do nariz em todos os corpos.
  const finsByLevel=[
    {tail:[.68,1.35,.34,-.16]},
    {tail:[1.08,1.84,.25,-.46]},
    {tail:[1.17,1.42,.92,-.22],front:[.54,.68,.3,-.12]},
    {tail:[1.56,2.12,.22,-.71],front:[.75,.85,.12,-.28]},
    {tail:[1.45,1.65,1.1,.18],front:[.91,.8,.72,.16],offset:true},
    {tail:[1.85,1.93,-.06,-.82],front:[1.01,.83,.18,-.31],split:true},
    {tail:[1.68,1.18,1.87,.75],front:[1.16,.97,.06,-.44],offset:true},
    {tail:[2.18,2.72,.63,-.18],front:[.94,.69,1.08,.58]},
    {tail:[2.02,2.35,.12,-.9],front:[1.51,1.06,.06,-.54],offset:true},
    {tail:[2.36,2.52,.22,-.88],front:[1.34,.98,.68,-.21],split:true}
  ];
  function wing(parent,shape,root,y,paint){
    const [span,height,top,bottom]=shape;
    const blade=geo('wing'+shape,()=>{
      const v=[],idx=[];
      for(const sign of [-1,1]){
        v.push(0,0,sign*.085,0,height,sign*.085,span,top,sign*.043,span,bottom,sign*.043);
      }
      idx.push(0,1,2,0,2,3,4,6,5,4,7,6);
      for(let i=0;i<4;i++){
        const j=(i+1)%4;idx.push(i,j,j+4,i,j+4,i+4);
      }
      const b=new T.BufferGeometry();
      b.setAttribute('position',new T.Float32BufferAttribute(v,3));
      b.setIndex(idx);const flat=b.toNonIndexed();flat.computeVertexNormals();return flat;
    });
    add(parent,blade,material(paint),root,y,0);
    box(parent,root+span,y+(top+bottom)/2,0,.085,top-bottom+.05,.13,ink);
    box(parent,root+span,y+top,0,.097,.104,.146,glow,1);
    const edge=Math.hypot(span,top-height);
    box(parent,root+span/2,y+(height+top)/2,0,edge,.055,.134,steel,3).rotation.z=Math.atan2(top-height,span);
  }
  let nozzle,craftKey='',tip=4.26,jetWidth=1;
  function buildCraft(fit){
    const key=fit.join('/');
    if(key===craftKey)return;
    craftKey=key;disposeMerged(craft);
    const [body,fins,motor,tank,frame]=fit;
    const paint=[0xf25b26,0xe8a52a,0x15b7a0,0x2774b6,0xef4024,0x3861ce,0xcc3726,0x14b8cc,0x824bbe,0xff8424][body];
    const r=.91-frame*.026,shoulder=2.56+body*.235;
    const noseLength=[1.08,1.47,1.9,2.34,2.82,3.34,3.82,4.3,4.76,5.23][body];
    tip=shoulder+noseLength;
    cyl(craft,0,(shoulder-3.06)/2,0,r,r,shoulder+3.06,white,0,48);
    const nose=geo('nose'+body,()=>{
      const profile=[];
      for(let i=0;i<=24;i++){
        const t=i/24;
        const radius=Math.pow(1-Math.pow(t,2-body*.107),.46+.059*body);
        profile.push(new T.Vector2(radius,t*noseLength));
      }
      return new T.LatheGeometry(profile,40);
    });
    add(craft,nose,material(paint),0,shoulder,0).scale.set(r,1,r);
    for(const [y,h,c,t] of [[shoulder-.08,.16,ink],[shoulder-.28,.104,paint],[shoulder-.53,.052,steel],
      [-2.46,.11,paint],[-2.93,.29,ink,3]]){
      cyl(craft,0,y,0,r+.018,r+.018,h,c,t,40);
    }
    // A estrutura afina independentemente do reservatório.
    const tankR=r+.033+tank*.077,base=-1.63,cap=.18+tank*.062;
    const vessel=geo('tank'+[frame,tank],()=>{
      const points=[[r-.02,base-.42],[r+.018,base-.38],[tankR,base],[tankR,cap],[r+.02,cap+.36],[r-.02,cap+.38]];
      return new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),40);
    });
    add(craft,vessel,material(0xb5c2ca,3));
    for(const [y,h,c] of [[base+.11,.16,ink],[base+.32,.125,paint],[cap-.13,.18,ink],[cap-.34,.067,paint]]){
      cyl(craft,0,y,0,tankR+.015,tankR+.015,h,c,0,40);
    }
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6,x=Math.sin(a),z=Math.cos(a);
      box(craft,x*r,-2.46,z*r,.079,.84,.068,steel,3).rotation.y=a;
      if(j%3)continue;
      const strip=group(craft);strip.rotation.y=a;
      box(strip,0,(base+cap)/2,tankR,.32,1.06,.076,ink);
      for(let i=0;i<10;i++)box(strip,0,(base+cap)/2-.423+i*.094,tankR+.046,.207,.051,.045,
        i<=tank?glow:steel,i<=tank?1:0);
      // As placas no trecho livre identificam o nível da estrutura.
      const top=shoulder-.65,low=cap+.46;
      box(strip,0,(top+low)/2,r,.196,top-low,.055,ink);
      for(let i=0;i<=frame;i++)box(strip,0,low+(i+.5)*(top-low)/10,r+.04,.15,.053,.04,glow,1);
    }
    const mouth=.59+motor*.122,neck=.47+motor*.062;
    jetWidth=mouth*1.34;
    cyl(craft,0,-3.27,0,r+.05,neck+.095,.47,steel,3,40);
    cyl(craft,0,-3.83,0,neck,mouth,.71,0x69727b,3,40);
    for(let j=0;j<=2+motor;j++){
      const t=j/(3+motor),ring=neck+(mouth-neck)*t+.04;
      cyl(craft,0,-3.505-t*.71,0,ring,ring,.045,j%3===0?ink:steel,0,40);
    }
    cyl(craft,0,-4.18,0,mouth*1.045,mouth*1.045,.16,ink,0,40);
    cyl(craft,0,-4.14,0,mouth*1.06,mouth*1.06,.045,paint,0,40);
    nozzle=cyl(craft,0,-4.27,0,mouth*.85,mouth*.85,.035,0xffb32a,1,40);
    const style=finsByLevel[fins];
    for(let j=0;j<4;j++){
      const g=group(craft);g.rotation.y=j*Math.PI/2+Math.PI/4;
      wing(g,style.tail,r-.064,-2.93,paint);
      if(style.split)wing(g,[1.42,.75,.25,-.14],r-.048,-1.36,ink);
      if(style.front){
        const fore=group(craft);fore.rotation.y=g.rotation.y+(style.offset?Math.PI/4:0);
        wing(fore,style.front,r-.058,shoulder-style.front[1]-.085,paint);
      }
    }
    merge(craft,nozzle);
  }
  // Agrupa as peças rígidas por material. O bocal iluminado continua independente.
  function disposeMerged(root){
    root.traverse(o=>{if(o.userData.combined)o.geometry.dispose()});root.clear();
  }
  function merge(root,except=null){
    root.updateWorldMatrix(true,true);
    const inv=new T.Matrix4().copy(root.matrixWorld).invert(),sets=new Map();
    root.traverse(o=>{
      if(!o.isMesh||o===except)return;
      if(!sets.has(o.material))sets.set(o.material,[]);
      const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
      g.deleteAttribute('uv');
      sets.get(o.material).push(g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)));
    });
    root.clear();if(except)root.add(except);
    for(const [mat,list] of sets){
      // O mapa metálico usa projeção local, inclusive nas superfícies curvas.
      const g=T.mergeGeometries(list),pos=g.attributes.position;
      const uv=new Float32Array(pos.count*2);
      for(let i=0;i<pos.count;i++){
        uv[i*2]=(pos.getX(i)+pos.getZ(i)*.51)*.32;
        uv[i*2+1]=(pos.getY(i)+pos.getZ(i)*.69)*.32;
      }
      g.setAttribute('uv',new T.BufferAttribute(uv,2));add(root,g,mat).userData.combined=true;
      list.forEach(k=>k.dispose());
    }
  }
  merge(pad);
  const terrainMat=new T.MeshLambertMaterial({vertexColors:true});
  // A textura de pedra aparece nos paredões, com detalhe mais fino junto ao solo.
  terrainMat.onBeforeCompile=shader=>{
    shader.uniforms.cliff={value:rock};
    shader.vertexShader='varying float incline;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nincline=1.-normal.y;');
    shader.fragmentShader='uniform sampler2D cliff; varying float incline;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      float slope=smoothstep(.025,.24,incline);
      vec3 land=texture2D(map,vMapUv).rgb;
      vec3 wall=texture2D(cliff,vMapUv*.64).rgb;
      vec3 tint=diffuseColor.rgb;
      if(irMode)tint=mix(tint,vec3(.42),.42);
      diffuseColor.rgb=mix(tint*land,mix(tint,vec3(.76),.51)*wall,slope);
      diffuseColor.rgb*=.84+.43*texture2D(map,vMapUv*4.3).g;`);
  };
  const stoneMat=new T.MeshLambertMaterial({map:rock});
  fx.material(terrainMat,{freq:.11,bump:.42,f0:0,rugosidade:1,cor:.22,mundo:true});
  fx.material(stoneMat,{freq:3.2,bump:.4,f0:0,rugosidade:1,cor:.3});
  const sea=add(scene,new T.PlaneGeometry(7200,7200),new T.MeshPhongMaterial({color:0x2b8396,shininess:50}));
  fx.material(sea.material,{freq:[.05,.05,.085],bump:.13,f0:.05,rugosidade:.14,cor:.12,mundo:true,onda:true});
  thermal(terrainMat,.04,.96);
  thermal(stoneMat,.085,.92);
  thermal(sea.material,.02,.32);
  sea.rotation.x=-Math.PI/2;sea.position.y=-6;
  const chunks=new Map();
  let stage,goal,core,rings=[],blocks=[];
  function lighting(w){
    infrared.value=w.night;fx.uniforms.fxForca.value=w.night?0:1;
    const [haze,,,water,light]=themes[w.theme];
    scene.fog=new T.FogExp2(w.night?0x292929:haze,w.night ? .00063 : .00052);
    dome.material.uniforms.air.value.copy(scene.fog.color);
    sun.color.set(w.night?0xffffff:light);
    sun.position.set(w.night?-80:80,w.night?43:96,46);
    skyLight.intensity=w.night?1.22:1.86;
    sea.material.color.set(water);
  }
  function resetStage(w){
    stage=w;
    for(const g of chunks.values())removeChunk(g);
    chunks.clear();disposeMerged(routeObjects);rings=[];blocks=[];
    lighting(w);
    terrainMat.map=w.theme===0?grass:rock;terrainMat.needsUpdate=true;
    for(const entry of w.rings){
      const node=group(routeObjects);node.position.set(entry.x,entry.y,-entry.z);
      torus(node,0,0,0,entry.r,3.4,0x123d42,2);
      torus(node,0,0,2.4,entry.r,1.8,0x42ffda,1);
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        box(node,entry.r*Math.sin(a),entry.r*Math.cos(a),3,7,9,3,0xcffff4,1).rotation.z=-a;
      }
      merge(node);rings.push(node);
    }
    for(const entry of w.blocks){
      const node=group(routeObjects),a=entry.r;
      node.position.set(entry.x,0,-entry.z);
      cyl(node,0,entry.y*.46,0,a*.71,a,entry.y*1.08,0x394858,3,8);
      for(const y of [.46,.83,.94])cyl(node,0,y*entry.y,0,a*.89,a*.89,8,0xf46424,2,8);
      cyl(node,0,entry.y,0,a*.81,a*.85,4,0xff5030,1,8);
      for(const x of [-1,1])box(node,x*a*.49,entry.y*.57,a*.62,5,entry.y*.52,6,0xffad45,1);
      merge(node);blocks.push(node);
    }
    const t=w.target,rr=t.r;
    goal=group(routeObjects);goal.position.set(t.x,t.y,-t.z);
    const red=0xff4c24;
    cyl(goal,0,-t.y/2,0,rr*.5,rr*.79,t.y+25,0x344555,3,12);
    if(t.type===1){
      cyl(goal,0,0,0,rr*.6,rr,rr*1.55,0x7e8893,3,8);
      for(let j=-1;j<=1;j++)cyl(goal,0,j*rr*.49,0,rr*.95,rr*.95,6,red,1,8);
    }else if(t.type===2){
      for(const x of [-1,1]){
        cyl(goal,x*rr*.39,0,0,rr*.38,rr*.38,rr*1.47,0xdf6430,2);
        for(const sign of [-1,1])cyl(goal,x*rr*.39,sign*rr*.52,0,rr*.39,rr*.39,6,0xffcb69,1);
      }
    }else{
      ball(goal,0,0,0,rr*.78,0x38353f);
      for(let j=0;j<3+t.type;j++)torus(goal,0,0,0,rr,3,red,1).rotation.y=j*3.14/(3+t.type);
      if(t.type===3)torus(goal,0,0,0,rr*1.34,7,0xffba56,1).rotation.x=1.2;
      if(t.type===4)add(goal,geo('crystal',()=>new T.OctahedronGeometry(1)),material(0xff4040,1)).scale.set(rr,rr*1.41,rr);
    }
    cyl(goal,0,150,0,1.6,3,310,0xffba35,1);
    merge(goal);
    core=torus(goal,0,0,rr*.97,rr*.51,4,0xffeb82,1);
    ball(goal,0,0,rr*.96,rr*.31,red,1);
  }
  function removeChunk(node){
    coast.remove(node);
    node.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.geometry)o.geometry.dispose()});
  }
  function makeChunk(index){
    const node=group(coast),pos=[],cols=[],uv=[],indices=[];
    const w=stage,base=index*500;
    const a=new T.Color(themes[w.theme][1]),b=new T.Color(themes[w.theme][2]);
    const floor=w.theme===0?1.74:w.theme===2?2.5:1.64;
    for(let j=0;j<=20;j++)for(let i=0;i<=80;i++){
      const z=base+j*25,x=(i-40)*65,y=w.ground(x,z);
      pos.push(x,y,-z);uv.push(x/160,z/160);
      const v=.45+.2*Math.sin(x*.0065)+.16*Math.sin(z*.009+x*.012)+.15*Math.cos(.013*z);
      const col=a.clone().lerp(b,v).multiplyScalar(floor);
      if(y>340&&w.theme===2)col.lerp(new T.Color(0xffffff),.86);
      cols.push(col.r,col.g,col.b);
      if(i&&j){const k=i+j*81;indices.push(k-82,k-81,k,k-82,k,k-1)}
    }
    const ground=new T.BufferGeometry();
    ground.setAttribute('position',new T.Float32BufferAttribute(pos,3));ground.setIndex(indices);
    ground.setAttribute('color',new T.Float32BufferAttribute(cols,3));ground.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    ground.computeVertexNormals();add(node,ground,terrainMat);
    let seed=(index+303)*167+w.level*347;
    const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
    const trees=w.theme===0||w.theme===2;
    const model=geo(trees?'pine':'stone',()=>{
      if(!trees){
        const boulder=new T.OctahedronGeometry(1,1);
        const attr=boulder.attributes.position;
        for(let i=0;i<attr.count;i++){
          const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i);
          const k=1+.21*Math.sin(14*x+19*y+12*z);
          attr.setXYZ(i,x*k,y*k,z*k);
        }
        boulder.computeVertexNormals();return boulder;
      }
      const layers=[0,1,2].map(i=>new T.ConeGeometry(1-i*.21,.67-i*.1,6,1,true)
        .rotateY(i*.6).translate(0,i*.235-.13,0));
      const pine=T.mergeGeometries(layers);
      layers.forEach(layer=>layer.dispose());return pine;
    });
    const foliage=new T.InstancedMesh(model,trees?material(0xffffff,2):stoneMat,trees?440:110);
    const tmp=new T.Object3D();let n=0;
    for(let i=0;i<foliage.count;i++){
      const z=base+rand()*500,x=w.mid(z)+(rand()-.5)*2500,y=w.ground(x,z);
      if(y<0||Math.abs(x-w.mid(z))<205||Math.hypot(x,z)<155)continue;
      const h=trees?7+rand()*27:8+rand()*42;
      tmp.position.set(x,y+(trees?.28:0)*h,-z);tmp.rotation.set(0,rand()*6,trees?0:rand()*.53);
      tmp.scale.set(h*(trees?.19:.86),h,h*(trees?.19:.77));tmp.updateMatrix();
      foliage.setMatrixAt(n,tmp.matrix);
      foliage.setColorAt(n++,new T.Color(trees?(w.theme===0?0x29442c:0x526871):themes[w.theme][1]).multiplyScalar(.55+rand()*.92));
    }
    foliage.count=n;node.add(foliage);return node;
  }
  function stream(f,eco){
    // A esta altura o cenário já está totalmente encoberto pela névoa.
    const nearGround=f.y<5000;
    coast.visible=sea.visible=routeObjects.visible=nearGround;
    pad.visible=nearGround&&f.z<1300;
    if(!nearGround)return;
    const i=Math.floor(f.z/500),count=eco?4:6;
    const start=i-(Math.cos(f.yaw)<0?count:2),end=i+(Math.cos(f.yaw)<0?2:count);
    for(const [k,g] of chunks)if(k<start||k>end){removeChunk(g);chunks.delete(k)}
    for(let k=start;k<=end;k++)if(!chunks.has(k))chunks.set(k,makeChunk(k));
    rings.forEach((obj,n)=>obj.visible=Math.abs(-obj.position.z-f.z)<2200&&!f.passed.includes(n));
    blocks.forEach(obj=>obj.visible=Math.abs(-obj.position.z-f.z)<2450);
    goal.visible=stage.length-f.z<3000&&f.end!=='hit';
    sea.position.z=-f.z;
  }
  // Volume local da pluma. Integra a emissão ao longo do raio da câmera,
  // com ruído interpolado entre fatias e animação ao longo do eixo do motor.
  const noiseBytes=new Uint8Array(256*256*4);
  for(let i=0;i<noiseBytes.length;i++)noiseBytes[i]=Math.random()*256;
  const noise=new T.DataTexture(noiseBytes,256,256);noise.wrapS=noise.wrapT=T.RepeatWrapping;
  noise.magFilter=noise.minFilter=T.LinearFilter;noise.needsUpdate=true;
  const plumeMat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.BackSide,blending:T.AdditiveBlending,
    uniforms:{clock:{value:0},eye:{value:new V()},grain:{value:noise},low:{value:false},irMode:infrared},
    vertexShader:`varying vec3 obj;
      void main(){obj=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 obj;
    uniform float clock;
    uniform vec3 eye;
    uniform sampler2D grain;
    uniform bool low;
    uniform bool irMode;
    float field(vec3 p){
      vec2 uv=p.xz+floor(p.y)*vec2(19.,47.);
      float f=fract(p.y);f=f*f*(3.-2.*f);
      return mix(texture2D(grain,uv/256.).r,texture2D(grain,(uv+vec2(19.,47.))/256.).r,f);
    }
    void main(){
      vec3 ray=normalize(obj-eye);
      vec3 dist=(sign(ray)*vec3(2.,6.,2.)+obj)/max(abs(ray),vec3(.0001))*sign(ray);
      float span=min(length(obj-eye),min(dist.x,min(dist.y,dist.z)));
      float slice=span/(low?10.:18.);
      vec3 rgb=vec3(0.);
      float jitter=texture2D(grain,gl_FragCoord.xy/256.).g;
      for(int i=0;i<18;i++){
        if(low&&i==10)break;
        vec3 p=obj-ray*(float(i)+jitter)*slice;
        float u=clamp((6.-p.y)/12.,0.,1.);
        vec3 q=p*vec3(2.8,1.15,2.8)+vec3(0.,clock*17.,0.);
        float n=field(q)*.7+field(q*2.8+vec3(2.,clock*9.,8.))*.3;
        vec2 swirl=p.xz+u*vec2(sin(11.*u+clock*8.),cos(15.*u-clock*7.))*.2;
        float r=length(swirl);
        float width=.64+u*.31-u*u*.79+.11*sin(u*38.-clock*7.)+(n-.5)*(.22+1.27*u);
        float heat=(1.-smoothstep(.06,1.,u))*max(0.,width-r);
        float jet=1.-smoothstep(.1,.86,r+u*.38);
        float phase=1.-smoothstep(.06,.43,u);
        vec3 flame=mix(vec3(1.,.19,.027),vec3(1.,.74,.22),heat*2.);
        rgb+=slice*(heat*flame*2.5+phase*jet*vec3(.31,.62,1.14)+
          vec3(1.,.16,.022)*.21*exp(-r*2.5)*(1.-u)*n);
      }
      if(irMode)rgb=vec3(dot(rgb,vec3(.7,.44,.26)));
      gl_FragColor=vec4(1.-exp(-rgb*1.72),1.);
    }`});
  const plume=add(scene,new T.BoxGeometry(4,12,4),plumeMat);plume.renderOrder=3;
  const count=176,cloudGeo=new T.BufferGeometry(),coords=new Float32Array(count*3),info=new Float32Array(count*3);
  cloudGeo.setAttribute('position',new T.BufferAttribute(coords,3));
  cloudGeo.setAttribute('info',new T.BufferAttribute(info,3));
  const cloudMat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{grain:{value:noise},pixels:{value:400},irMode:infrared},
    vertexShader:`attribute vec3 info; varying vec3 data;uniform float pixels;
      void main(){vec4 pos=modelViewMatrix*vec4(position,1.);data=info;
        gl_Position=projectionMatrix*pos;gl_PointSize=clamp(info.x*pixels/max(1.,-pos.z),1.,200.);}`,
    fragmentShader:`uniform sampler2D grain;uniform bool irMode;varying vec3 data;
      void main(){
        vec2 v=gl_PointCoord-.5;
        float d=length(v);
        float n=texture2D(grain,v*.042+data.z*.55).r*.52+texture2D(grain,v*.113+data.z).b*.48;
        float edge=1.-smoothstep(.11,.48,d+(n-.5)*.29);
        vec3 col=vec3(.39,.39,.41)+vec3(.41*n-.22*v.y);
        if(data.z>1.)col=mix(vec3(1.,.24,.025),vec3(1.,.96,.59),edge*n);
        if(irMode)col=vec3(data.z>1. ? .73+.27*edge : .25+.43*n);
        gl_FragColor=vec4(col,edge*data.y);
      }`});
  const cloud=new T.Points(cloudGeo,cloudMat);cloud.frustumCulled=false;cloud.renderOrder=2;scene.add(cloud);
  const particles=Array.from({length:count},()=>({life:0,p:new V(),v:new V()}));
  let cursor=0,budget=0,burstAge=0;
  const blast=ball(scene,0,0,0,1,0xffc057,1);
  function emit(origin,dir,hot,burst){
    const a=particles[cursor++%count],speed=burst?22:3.5;
    a.life=a.full=burst?.6+Math.random()*.95:hot?.25+Math.random()*.45:1+Math.random()*1.35;
    a.p.copy(origin);
    a.v.set(Math.random()-.5,Math.random()-.45,Math.random()-.5).multiplyScalar(speed);
    if(!burst)a.v.addScaledVector(dir,hot?-33:-10);
    a.hot=hot;a.seed=Math.random();a.burst=burst;
  }
  function effects(f,dir,dt,time,eco){
    const on=!!f.burning&&!f.end;
    nozzle.visible=on;plume.visible=on;blast.visible=false;flare.intensity=0;
    const start=craft.position.clone().addScaledVector(dir,-4.25);
    if(on){
      const scale=.92+Math.sin(time*49)*.054+Math.random()*.06;
      const wide=jetWidth;
      plume.quaternion.copy(craft.quaternion);
      plume.scale.set(wide,scale,wide);plume.position.copy(start).addScaledVector(dir,-6*scale);
      plume.updateMatrixWorld(true);
      const u=plumeMat.uniforms;
      u.clock.value=time;u.low.value=eco;u.eye.value.copy(camera.position);plume.worldToLocal(u.eye.value);
      flare.position.copy(start).addScaledVector(dir,-.65);flare.intensity=76+Math.random()*52;
      budget+=dt*(eco?35:65);
      while(budget>1){
        budget--;
        const hot=Math.random()<.43;
        emit(start.clone().addScaledVector(dir,hot?-2:-7),dir,hot,false);
      }
    }
    const destroyed=f.end==='hit';
    if(f.end){
      if(!burstAge)for(let i=0;i<count;i++){
        emit(craft.position,dir,i%3!==0,true);
        if(destroyed)particles[(cursor-1)%count].v.multiplyScalar(4.8);
      }
      burstAge+=dt;blast.visible=burstAge<.34;blast.position.copy(craft.position);
      blast.scale.setScalar(1+Math.sin(Math.min(1,burstAge/.34)*Math.PI)*(destroyed?19:6));
      flare.position.copy(blast.position);flare.intensity=500*Math.max(0,1-burstAge);
    }else burstAge=0;
    let n=0;
    for(const p of particles){
      if(p.life<=0)continue;
      p.life-=dt;p.p.addScaledVector(p.v,dt);
      if(!p.hot)p.v.y+=dt*4;
      if(!p.burst&&p.p.y<.45&&p.p.z>-16){p.p.y=.45;p.v.y=0;p.v.x*=1+dt*.38;p.v.z*=1+dt*.38}
      const k=Math.max(0,p.life/p.full);
      p.p.toArray(coords,n*3);
      info[n*3]=p.burst?(destroyed?3.5:1)*(p.hot?7:11)*(1.3-k):p.hot?.14+p.seed*.2:2.7+7*(1-k);
      info[n*3+1]=k*(p.hot?1:p.burst?.83:.44);info[n*3+2]=p.seed+(p.hot?2:0);
      n++;
    }
    cloudGeo.attributes.position.needsUpdate=cloudGeo.attributes.info.needsUpdate=true;
    cloudGeo.setDrawRange(0,n);cloudMat.uniforms.pixels.value=canvas.height;
  }
  const dir=new V(),flat=new V(),look=new V(),tmp=new V();
  let slow=false,lastW=0,lastH=0,clock=0,scale=1,elapsed=0,frames=0,shopMode=false;
  function render(w,f,fit,angle,dt,eco){
    const shop=!f;
    if(w!==stage)resetStage(w);
    else if(infrared.value!==w.night)lighting(w);
    if(shop!==shopMode){
      particles.forEach(p=>p.life=0);burstAge=0;
      shopMode=shop;
    }
    buildCraft(fit);
    clock+=dt;fx.uniforms.fxTempo.value=clock*.5;
    // Sem folga de desempenho, o grão procedural é o primeiro a sair.
    fx.uniforms.fxDetalhe.value=eco||slow?0:1;
    const width=canvas.clientWidth||1,height=canvas.clientHeight||1;
    elapsed+=dt;frames++;
    if(elapsed>1.7){
      if(frames/elapsed<28){scale=Math.max(.66,scale-.17);if(scale<.7)slow=true}
      else if(frames/elapsed>48)scale=Math.min(1,scale+.17);
      elapsed=frames=0;
    }
    const ratio=Math.min(devicePixelRatio||1.2,1.65,(eco?880:1460)/width)*scale;
    const x=Math.round(width*ratio),y=Math.round(height*ratio);
    if(x!==lastW||y!==lastH){
      lastW=x;lastH=y;renderer.setSize(x,y,false);
    }
    camera.aspect=width/height;camera.fov=shop?42:60;
    if(shop)camera.setViewOffset(width,height,width*.25,0,width,height);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    const state=f||{x:0,y:5.3,z:0,yaw:0,pitch:Math.PI/2,roll:0,passed:[]};
    stream(state,eco);
    const yaw=state.yaw,pitch=state.nosePitch??state.pitch;
    dir.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
    flat.set(Math.sin(yaw),0,-Math.cos(yaw));
    craft.position.set(state.x,state.y,-state.z);
    // A orientação continua estável até mesmo no mergulho vertical.
    craft.rotation.set(pitch-Math.PI/2,-yaw,0,'YXZ');
    craft.rotateY(shop?angle:state.roll);
    craft.visible=!state.end;
    if(shop){
      const length=tip+4.27,center=state.y+(tip-4.27)/2;
      // Afasta a câmera só em parte para que a mudança de altura continue visível.
      const small=T.MathUtils.smoothstep(height,460,670);
      const compact=1-T.MathUtils.smoothstep(height,310,385);
      const framing=2.73-.048*fit[0]-small*(.22+.014*fit[0])+compact*.14;
      look.set(0,center-length*(.068-.05*small+compact*.029),0);
      camera.position.set(length*.39*framing,center+length*.18,length*.92*framing);
    }else{
      const lift=Math.min(1,(state.elapsed||0)/1.9);
      const a=lift*lift*(3-2*lift);
      const rise=Math.max(0,Math.sin(pitch));
      camera.position.copy(craft.position).addScaledVector(flat,-16.6-(6.4+6*rise)*a);
      camera.position.y+=3.3+(6.7-5*rise)*a;
      camera.position.x+=9.1*(1-a);
      look.copy(craft.position).addScaledVector(flat,a*23);
      look.y+=.75-(3.45+4*rise)*a;
      // Mantém a trajetória no campo de visão ao deixar a subida vertical.
      const follow=a*(1-T.MathUtils.smoothstep(pitch,.24,1.21));
      const aim=Math.max(-.9,Math.min(.33,pitch));
      const chase=aim-.34;
      tmp.copy(craft.position).addScaledVector(flat,-26*Math.cos(chase));
      tmp.y-=26*Math.sin(chase);
      camera.position.lerp(tmp,follow);
      tmp.copy(camera.position).addScaledVector(flat,48*Math.cos(aim-.17));
      tmp.y+=48*Math.sin(aim-.17);
      look.lerp(tmp,follow);
      const stretch=Math.max(0,tip-4);
      if(stretch>0){
        const liftView=stretch*(.47-.15*a)*rise;
        camera.position.addScaledVector(flat,-stretch*(1.65-.72*a)*rise);
        camera.position.y+=liftView;look.y+=liftView;
      }
      if(state.emptyTime){
        // Mostra a curva de queda de três quartos sem cortar para outra câmera.
        const side=T.MathUtils.smoothstep(state.emptyTime,0,2.2);
        tmp.copy(craft.position).addScaledVector(flat,-19);
        tmp.x+=Math.cos(yaw)*16;tmp.z+=Math.sin(yaw)*16;tmp.y+=10;
        camera.position.lerp(tmp,side);
        tmp.copy(craft.position).addScaledVector(flat,6);
        tmp.y+=Math.sin(pitch)*6;
        look.lerp(tmp,side);
      }
      if(state.end){
        camera.position.addScaledVector(flat,-burstAge*(state.end==='hit'?55:7));look.copy(craft.position);
      }
    }
    camera.lookAt(look);camera.updateMatrixWorld();
    dome.position.copy(camera.position);
    effects(state,dir,dt,clock,eco);
    if(core)core.scale.setScalar(w.target.r*(.5+.022*Math.sin(clock*4)));
    renderer.render(scene,camera);
    const tar=w.target;
    tmp.set(tar.x,tar.y,-tar.z).applyMatrix4(camera.matrixWorldInverse);
    const behind=tmp.z>-.1;
    if(behind)tmp.z=-.1;
    tmp.applyMatrix4(camera.projectionMatrix);
    const marker={x:tmp.x,y:tmp.y,behind};
    tmp.copy(craft.position).addScaledVector(dir,600).project(camera);
    marker.aim=tmp.y;marker.aimX=tmp.x;
    return marker;
  }
  function dispose(){
    for(const g of chunks.values())removeChunk(g);
    chunks.clear();
    scene.traverse(o=>{
      if(o.geometry)o.geometry.dispose();
      if(o.material)o.material.dispose();
    });
    for(const a of [fx,metal,grass,rock,sky,noise,...geometry.values(),...mats.values()])a.dispose();
    stoneMat.dispose();
    // A coletânea reutiliza o mesmo canvas ao reabrir o jogo.
    const gl=renderer.getContext();
    renderer.resetState();renderer.dispose();
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  }
  return {render,dispose};
}
