function oficinaCena(canvas){
  const T=ImpulsoTHREE,M=OficinaModelo,V=T.Vector3;
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,2,.1,18000);
  scene.background=new T.Color(0x0d1d36);
  const lamp=new T.DirectionalLight(0xfff0d8,3);
  lamp.position.set(8,14,6);
  const rim=new T.DirectionalLight(0x63cfff,2);rim.position.set(-6,3,-7);
  scene.add(lamp,rim,new T.HemisphereLight(0xf1f8ff,0x667692,1.8));
  const white=0xe4ebee,blue=0x146889,ink=0x17273e,orange=0xff702a,metal=0x758ba0,teal=0x4dfbe4;
  const fx=Efeitos3D.tres(T,8,6);
  function group(parent=scene){const o=new T.Group();parent.add(o);return o}
  function mesh(parent,geometry,color,x,y,z,basic=false){
    const mat=basic?new T.MeshBasicMaterial({color}):fx.material(new T.MeshPhongMaterial({color,shininess:50}),
      color===metal?{freq:[26,5,26],bump:.09,f0:.34,rugosidade:.34,cor:.12}:
      color===ink?{freq:22,bump:.16,f0:.05,rugosidade:.62,cor:.2}:
      {freq:13,bump:.035,f0:.05,rugosidade:.24,cor:.05});
    const o=new T.Mesh(geometry,mat);parent.add(o);o.position.set(x,y,z);return o;
  }
  const box=(g,x,y,z,w,h,d,c)=>mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z);
  const cyl=(g,y,a,b,h,c,x=0,z=0)=>mesh(g,new T.CylinderGeometry(a,b,h,32),c,x,y,z);
  function clear(g){
    g.traverse(o=>{
      o.geometry?.dispose();o.material?.dispose();
    });g.clear();
  }
  const craft=group(),pad=group(),station=group(),stars=group(),released=group();
  const panorama=new T.TextureLoader().load(rescueTextures.sky);
  panorama.colorSpace=T.SRGBColorSpace;panorama.wrapS=T.RepeatWrapping;
  panorama.generateMipmaps=false;panorama.minFilter=T.LinearFilter;
  const skyDome=new T.Mesh(new T.SphereGeometry(8100,36,20),new T.ShaderMaterial({
    side:T.BackSide,transparent:true,depthWrite:false,
    uniforms:{...fx.uniforms,foto:{value:panorama},opaco:{value:1}},
    vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform sampler2D foto;uniform float opaco;${Efeitos3D.glsl}
      void main(){
        vec3 ray=normalize(d);vec2 uv=fxUV(ray);
        vec3 cor=fxDomo(texture2D(foto,vec2(uv.x,1.-uv.y)).rgb,ray,1.);
        // A curvatura do planeta deixa ver abaixo do horizonte, onde o panorama espelha as nuvens.
        cor=mix(vec3(.30,.42,.56),cor,smoothstep(-.02,.14,ray.y));
        gl_FragColor=vec4(cor,opaco);
        #include <colorspace_fragment>
      }`
  }));
  skyDome.renderOrder=-1;scene.add(skyDome);
  const grid=new T.GridHelper(120,60,0x84dbde,0x32516a);pad.add(grid);
  cyl(pad,-.3,65,65,.52,0x142843);
  cyl(pad,.24,5.8,6,.45,metal);cyl(pad,.48,5.6,5.6,.12,ink);
  for(let i=0;i<3;i++){
    const ring=mesh(pad,new T.TorusGeometry(3.7+i*.78,.055,5,60),i===1?orange:teal,0,.57,0,true);
    ring.rotation.x=Math.PI/2;
  }
  const coords=[];
  for(let j=0;j<1300;j++){
    const a=Math.random()*6.283,v=Math.random()*2-1,r=Math.sqrt(1-v*v);
    coords.push(9000*r*Math.cos(a),9000*v,9000*r*Math.sin(a));
  }
  const sGeo=new T.BufferGeometry();
  sGeo.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  stars.add(new T.Points(sGeo,new T.PointsMaterial({color:0xbfdafa,size:1.55,sizeAttenuation:false})));
  function globe(lunar){
    // Relevo, mares, crateras e nuvens calculados por pixel. As oitavas finas
    // aparecem aos poucos conforme a nave se aproxima da superfície.
    const mat=new T.MeshPhongMaterial({color:0xffffff,shininess:lunar?4:40,specular:lunar?0x080808:0x38444c});
    mat.customProgramCacheKey=()=>lunar?'lua-fx':'planeta-fx';
    mat.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,fx.uniforms);
      shader.vertexShader='varying vec3 astro;varying float raioAstro;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nastro=position;raioAstro=length(modelMatrix[0].xyz);');
      shader.fragmentShader='varying vec3 astro;varying float raioAstro;uniform float fxTempo;uniform mat3 normalMatrix;\n'+
        shader.fragmentShader.replace('#include <common>','#include <common>\n'+Efeitos3D.glsl+`
        vec4 terreno(vec3 q,float dist){
          vec4 soma=vec4(0.);float f=3.,a=.5;
          for(int i=0;i<9;i++){
            float k=a*(1.-smoothstep(120.,420.,dist*f));
            if(k<=0.)break;
            vec4 n=fxRuido(q*f+float(i)*13.7);
            // O gradiente cresce mais devagar que a frequência para as oitavas finas não dominarem.
            soma+=vec4(k*(n.x-.5),k*n.yzw*pow(f,.55));f*=2.07;a*=.5;
          }
          return soma;
        }`+(lunar?`
        vec4 crateras(vec3 q,float f){
          // Uma cratera por célula: fundo plano, borda alta e queda suave.
          vec3 c=q*f,i=floor(c),centro=i+.5+.26*(vec3(fxHash(i),fxHash(i+7.),fxHash(i+19.))-.5);
          float r=.13+.2*fxHash(i+31.);vec3 v=c-centro;float d=length(v)/r;
          float dentro=smoothstep(.45,.95,d)*(1.-smoothstep(.95,1.02,d)),fora=smoothstep(.98,1.05,d)*(1.-smoothstep(1.05,1.45,d));
          return vec4(-.5*(1.-smoothstep(.6,.95,d))+.5*fora,normalize(v+.0001)*(dentro-.55*fora));
        }`:''))
        .replace('#include <color_fragment>',`#include <color_fragment>
          vec3 q=normalize(astro);
          float perto=length(vViewPosition)/raioAstro;
          vec4 solo=terreno(q,perto);
          vec3 inclina=solo.yzw;float forca=.5;`+(lunar?`
          vec4 c1=crateras(q,5.),c2=crateras(q+3.1,13.),c3=crateras(q+9.4,37.);
          float fino=1.-smoothstep(4.,14.,perto*37.*.25);
          inclina=inclina*.6+c1.yzw*.9+c2.yzw*.8+c3.yzw*.7*fino;
          float mar=smoothstep(-.02,.16,terreno(q*.5+4.,perto).x);
          diffuseColor.rgb=mix(vec3(.50,.49,.48),vec3(.24,.24,.25),mar)*(1.+.8*solo.x+.22*(c1.x+c2.x+c3.x*fino));`:`
          float terra=smoothstep(.015,.045,solo.x),alto=smoothstep(.06,.26,solo.x);
          float polo=smoothstep(.80,.90,abs(q.z)+solo.x*.35);
          vec3 mar=mix(vec3(.006,.052,.16),vec3(.02,.21,.30),smoothstep(-.10,.03,solo.x));
          vec3 chao=mix(vec3(.055,.15,.05),vec3(.27,.20,.10),smoothstep(-.1,.2,fxRuido(q*5.+2.).x-.5+alto*.3));
          chao=mix(chao,vec3(.42,.38,.33),alto*.7);
          diffuseColor.rgb=mix(mix(mar,chao,terra),vec3(.80,.87,.92),polo);
          vec3 vento=q*vec3(4.2,4.2,8.)+fxTempo*.006;
          vec4 torce=fxFractal(vento*.7);
          float nuvem=smoothstep(.52,.72,fxFractal(vento+torce.yzw*.35).x
            +.16*(fxFractal(vento*7.+torce.yzw).x-.5)+.09*(fxFractal(vento*45.).x-.5));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92),nuvem*.88);
          forca=.42*max(terra,polo)*(1.-nuvem);`))
        .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
          normal=fxBump(normal,normalMatrix*inclina*raioAstro,forca);`)
        .replace('#include <specularmap_fragment>',lunar?'float specularStrength=0.;':
          'float specularStrength=(1.-terra)*(1.-nuvem)*(1.-polo);')
        .replace('#include <opaque_fragment>',(lunar?'':`
          // Atmosfera fina e azulada na borda iluminada.
          float borda=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),3.);
          outgoingLight+=vec3(.16,.38,.75)*borda*.55;`)+'\n#include <opaque_fragment>');
    };
    const o=new T.Mesh(new T.SphereGeometry(1,128,80),mat);scene.add(o);return o;
  }
  const planet=globe(false),moon=globe(true);
  let flames=[],bounds=[],height=8,key='',stationKey='';
  function engineFire(g,x,y,r,side){
    const jets=group(g);jets.position.set(x,y,0);
    for(let n=0;n<3;n++){
      const a=r*(1-n*.24),len=r*(8-2*n);
      const plume=mesh(jets,new T.CylinderGeometry(a,.01,len,14),[0xff7928,0xffda7a,0xf2ffff][n],0,-len/2,0,true);
      plume.material.transparent=true;plume.material.opacity=.42+.26*n;plume.material.depthWrite=false;
    }
    flames.push({jets,side});
  }
  function panels(g){
    box(g,0,0,0,10,.17,.2,metal);
    for(const sign of [-1,1]){
      box(g,sign*3.4,0,0,4,2,.14,0x234097);
      for(let i=-2;i<=2;i++)box(g,sign*3.4+i,0,0,.045,2,.18,metal);
      for(let j=-1;j<=1;j++)box(g,sign*3.4,j,0,4,.05,.18,white);
    }
  }
  function module(g,id,h){
    cyl(g,0,.96,.96,h,white);
    for(const k of [-1,1])cyl(g,k*(h/2-.14),1,1,.21,blue);
    cyl(g,h/2+.09,.54,.76,.18,ink);
    if(id==='solar')panels(g);
    if(id==='hub')for(const x of [-1,1])box(g,x,0,0,.5,1,1,metal);
    if(id==='lab')for(let i=-1;i<=1;i++)box(g,0,i*.69,.96,.67,.38,.08,blue);
    if(id==='dock')cyl(g,0,1.02,1.02,.8,orange);
  }
  function build(items,selected){
    clear(craft);flames=[];bounds=[];
    height=items.reduce((s,o)=>s+M.parts[o.id].h,0);
    let top=height/2;
    items.forEach(({id,fin,boost},i)=>{
      const g=group(craft),p=M.parts[id],h=p.h;
      g.position.y=top-h/2;bounds.push([top,top-h]);top-=h;
      if(id==='probe'){
        cyl(g,.23,.11,1,1.54,white);cyl(g,-.77,1,1,.46,ink);
        cyl(g,-.48,.92,.98,.15,orange);cyl(g,.88,.09,.27,.26,orange);
        for(let j=0;j<4;j++){const w=group(g);w.rotation.y=j*Math.PI/2;box(w,0,-.24,.77,.43,.27,.07,blue).rotation.x=-.47}
      }else if(p.kind==='top')module(g,id,h);
      else if(id==='sep'){
        cyl(g,0,1.05,1.05,h,orange);cyl(g,0,1.07,1.07,.15,ink);
      }else if(id==='shell'){
        cyl(g,0,.96,.96,h,metal);
        for(const j of [-1,1])cyl(g,j*(h*.5-.12),1,1,.24,white);
        for(let j=0;j<8;j++){
          const rib=group(g);rib.rotation.y=j*Math.PI/4;
          box(rib,0,0,.96,.12,h-.4,.09,white);
        }
      }else if(p.thrust){
        if(i<items.length-1)cyl(g,0,1,1,h,white);
        cyl(g,h*.33,1,.83,h*.34,ink);cyl(g,h*.32,1.02,1.02,.13,orange);
        const nozzles=id==='motor'?[0]:[-.55,.55];
        const r=nozzles.length===1?.74:.48;
        for(const x of nozzles){
          cyl(g,0,.3,.22,.45,metal,x);cyl(g,-h*.26,.23,r,h*.49,ink,x);
          cyl(g,-h*.47,r,r,.09,metal,x);
          if(i===items.length-1)engineFire(g,x,-h*.5,r,false);
        }
      }else{
        cyl(g,0,.99,.99,h,id==='large'?0xe46c30:white);
        for(const j of [-1,1]){
          cyl(g,j*(h*.5-.1),1.02,1.02,.18,metal);
          cyl(g,j*(h*.5-.29),1,1,.14,ink);
        }
        cyl(g,.22,1,1,.51,id==='large'?white:blue);
        box(g,.57,0,.84,.09,h-.17,.08,metal);
        if(fin)for(let k=0;k<4;k++){
          const b=group(g);b.rotation.y=(k+.5)*Math.PI/2;
          const shape=new T.BufferGeometry();
          shape.setAttribute('position',new T.Float32BufferAttribute([.9,-h/2+1.85,0,.9,-h/2,0,2.17,-h/2-.3,0],3));
          shape.computeVertexNormals();
          mesh(b,shape,blue,0,0,0).material.side=T.DoubleSide;
        }
        if(boost)for(const x of [-1.56,1.56]){
          box(g,x*.69,0,0,.55,.42,.43,metal);
          cyl(g,0,.47,.47,3.5,white,x);cyl(g,2.2,.04,.47,.9,orange,x);
          cyl(g,-1.58,.49,.49,.26,orange,x);cyl(g,-1.97,.19,.43,.44,ink,x);
          engineFire(g,x,-2.2,.43,true);
        }
      }
      if(i===selected)for(const j of [-1,1]){
        const o=mesh(g,new T.TorusGeometry(1.17,.052,6,40),teal,0,j*h/2,0,true);
        o.rotation.x=Math.PI/2;
      }
    });
  }
  const sky=new T.Color(0x5199cb),space=new T.Color(0x040c21),work=new T.Color(0x102540);
  const up=new V(0,1,0),dir=new V(),proj=new V();
  const axis=new V(),offset=new V(),rear=new V(),origin=new V(),frame=new T.Matrix4(),rearRotation=new T.Quaternion();
  let previousFlight,previousStages=0,releaseTime=0,oldHeight=0;
  const separationAxis=new V(),separationOrientation=new T.Quaternion();
  // Reaproveita as malhas do estágio descartado só durante o afastamento.
  // A câmera segue a parte que continua em voo, inclusive no tempo acelerado.
  function detach(f,items){
    clear(released);
    for(const {jets} of flames)jets.visible=false;
    for(const piece of craft.children.slice(items.length))released.add(piece);
    separationOrientation.copy(craft.quaternion);
    separationAxis.copy(up).applyQuaternion(craft.quaternion);
    releaseTime=performance.now();oldHeight=height;
  }
  let chase=0,lastFrame=0;
  function follow(f,altitude,rotation,dist){
    const now=performance.now(),dt=Math.min(.1,(now-lastFrame)/1000);
    lastFrame=now;
    if(!f?.lifted){chase=0;return}
    // O deslocamento lateral deixa o corpo visível mesmo na subida vertical.
    // A transição acompanha o relógio da câmera, independente da velocidade do jogo.
    chase=M.clamp(chase+(f.rear?1:-1)*dt*1.9,0,1);
    if(!chase)return;
    const len=Math.max(dist/3.15,10);
    const clearance=Math.min(altitude,f.moon??Infinity);
    const blend=T.MathUtils.smoothstep(chase,0,1)*T.MathUtils.smoothstep(clearance,0,2*len);
    axis.copy(up).applyQuaternion(craft.quaternion);
    offset.set(Math.sin(rotation),0,Math.cos(rotation)).applyQuaternion(craft.quaternion);
    rear.copy(axis).multiplyScalar(-.79).addScaledVector(offset,.615);
    rearRotation.setFromRotationMatrix(frame.lookAt(rear,origin,axis));
    camera.quaternion.slerp(rearRotation,blend);
    camera.position.set(0,0,dist+(2.32*len-dist)*blend).applyQuaternion(camera.quaternion);
    camera.updateMatrixWorld();
  }
  const zones=[];
  function render(d,selected,rotation,viewStation=false){
    const f=d.flight,w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const scale=Math.min(1.5,devicePixelRatio,1360/w);
    if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale))renderer.setSize(Math.round(w*scale),Math.round(h*scale),false);
    const next=f?'flight'+f.stages.length:JSON.stringify(d.design)+selected;
    if(key!==next||previousFlight!==f){
      const items=f?f.stages.flatMap(s=>s.items):d.design;
      if(f&&previousFlight===f&&previousStages>f.stages.length)detach(f,items);
      else clear(released);
      previousFlight=f;previousStages=f?.stages.length||0;
      key=next;build(items,f?-1:selected);
    }
    const age=(performance.now()-releaseTime)*.001;
    if(released.children.length&&age>1.65)clear(released);
    if(released.children.length){
      const gap=(oldHeight-height)/2+age*2.5+age*age*oldHeight*1.6;
      released.position.copy(separationAxis).multiplyScalar(-gap);
      released.quaternion.copy(separationOrientation);
      released.rotateZ(.14*age);
    }
    const stationId=d.station.join();
    if(stationKey!==stationId){
      stationKey=stationId;clear(station);
      d.station.forEach(id=>{
        const g=group(station);module(g,id,M.parts[id].h);
        g.position.y={hub:0,solar:3,lab:-3.5,dock:-6.75}[id];
      });
    }
    camera.aspect=w/h;camera.updateProjectionMatrix();
    const altitude=f?M.norm(f.p)-M.R:0;
    const framing=released.children.length?T.MathUtils.lerp(oldHeight,height,T.MathUtils.smoothstep(age,0,1.2)):height;
    const dist=viewStation?36:Math.max(9,framing)*(f?3.15:2.62);
    // Acompanha o horizonte aparente a partir da altitude local.
    let elevation=.11+Math.min(1.04,Math.acos(M.R/(M.R+Math.max(0,altitude))))*.82;
    if(f?.mission===2&&f.moon!=null){
      const towardsMoon=T.MathUtils.smoothstep(altitude,130000,370000);
      const horizon=Math.acos(M.moonR/(M.moonR+Math.max(0,f.moon)));
      elevation+=(-.12-horizon*.84-elevation)*towardsMoon;
    }
    if(viewStation)elevation=.58;
    camera.position.set(Math.sin(rotation)*Math.cos(elevation),Math.sin(elevation),Math.cos(rotation)*Math.cos(elevation)).multiplyScalar(dist);
    camera.lookAt(0,0,0);camera.updateMatrixWorld();
    pad.position.y=-height/2-.59-altitude;
    pad.visible=!viewStation&&altitude<130;
    craft.visible=!viewStation;
    planet.visible=!!f||viewStation;moon.visible=!!f;
    skyDome.visible=!!f&&altitude<18000;
    skyDome.material.uniforms.opaco.value=.88*(1-T.MathUtils.smoothstep(altitude,1500,18000));
    // Fora da atmosfera, o céu quase não aparece nos reflexos.
    fx.uniforms.fxForca.value=viewStation?.3:f?1-.7*T.MathUtils.smoothstep(altitude,1500,18000):.8;
    fx.uniforms.fxTempo.value=performance.now()*.001;
    stars.visible=viewStation||!!f&&altitude>12000;
    station.visible=viewStation;
    scene.background.copy(f?sky:work);
    if(viewStation){
      station.position.set(0,1.5,0);
      planet.position.set(0,-3500,0);planet.scale.setScalar(2700);
      scene.background.copy(space);
    }
    if(f){
      scene.background.lerp(space,M.clamp(altitude/20000,0,1));
      const radial=M.unit(f.p),east=M.unit([-radial[1],radial[0],0]);
      const north=[-east[1]*radial[2],east[0]*radial[2],Math.hypot(radial[0],radial[1])];
      const local=v=>dir.set(M.dot(v,east),M.dot(v,radial),M.dot(v,north));
      craft.quaternion.setFromUnitVectors(up,local(f.axis));
      function body(obj,p,r){
        const delta=M.add(p,f.p,-1),len=M.norm(delta);
        const size=3500*r/len;
        // Os globos têm escala visual reduzida. Deixe a câmera fora da
        // superfície quando estiver atrás dos motores, perto de um astro.
        const extra=Math.max(0,Math.min(dist,len-r)-(3500-size));
        obj.position.copy(local(delta)).normalize().multiplyScalar(3500+extra);
        obj.position.y+=obj===planet?-height/2-.65:height/2;
        obj.scale.setScalar(size);
        obj.rotation.z=Math.atan2(f.p[1],f.p[0]);
      }
      body(planet,[0,0,0],M.R);body(moon,M.target(f.time,true).p,M.moonR);
      if(f.mission===3&&d.station.length&&f.stationGap<1500){
        station.visible=true;
        station.position.copy(local(M.add(M.target(f.time,false).p,f.p,-1)));
        station.position.x+=12;
      }
    }else craft.quaternion.identity();
    follow(f,altitude,rotation,dist);
    for(const {jets,side} of flames){
      jets.visible=!!f&&(side?f.sideBurn:f.burn>0);
      if(jets.visible)jets.scale.y=(.9+Math.random()*.22)*(.32+.68*f.burn);
    }
    zones.length=0;
    if(!f){
      const screen=y=>(1-proj.set(0,y,0).project(camera).y)*h*.5;
      for(const [a,b] of bounds)zones.push([screen(a),screen(b)]);
    }
    renderer.render(scene,camera);
  }
  return {render,zones,dispose(){fx.dispose();panorama.dispose();clear(scene);renderer.dispose()}};
}
