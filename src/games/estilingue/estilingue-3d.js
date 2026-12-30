function criarCenaEstilingue(canvas){
  const T=ImpulsoTHREE,M=EstilingueModelo,V=T.Vector3,pi=Math.PI;
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'});
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,2,.12,6500);
  const fog=0xb4cbd7;
  scene.fog=new T.FogExp2(fog,.0027);
  const sun=new T.DirectionalLight(0xfff0db,2.08);
  sun.position.set(45,70,-25);
  scene.add(new T.HemisphereLight(0xe2eeff,0xadbac1,1.41),sun);
  const fx=Efeitos3D.tres(T,45,-25);
  const materials=new Map(),geos=new Map(),white=0xfff9ec,red=0xf04437,blue=0x174a88,ink=0x102942,yellow=0xffb729;
  const group=(parent=scene)=>{const g=new T.Group();parent.add(g);return g};
  function geo(key,make){if(!geos.has(key))geos.set(key,make());return geos.get(key)}
  // Relevo e reflexo por acabamento: tábuas, aço, alumínio, vidro e grafite.
  const plank={freq:[1.7,22,26],bump:.34,f0:.03,rugosidade:.8,cor:.55};
  const finish={0x675041:{...plank,freq:[20,2,20]},
    0x465360:{freq:9,bump:.13,f0:.14,rugosidade:.5,cor:.2},0x8a959a:{freq:[30,4,30],bump:.09,f0:.3,rugosidade:.36},
    0xb1bbc2:{freq:[24,24,5],bump:.05,f0:.42,rugosidade:.2},0x183244:{bump:0,f0:.16,rugosidade:.04,cor:0},
    0x415262:{freq:18,bump:.06,f0:.09,rugosidade:.4},0xe1e5e6:{freq:7,bump:.02,f0:.055,rugosidade:.18,cor:.03}};
  for(const c of [0x94816b,0x83715d,0x988574,0x8d7c6b,0x766451])finish[c]=plank;
  function mat(color,shine=false){
    const key=color+'_'+shine;
    if(!materials.has(key))materials.set(key,shine?new T.MeshBasicMaterial({color}):
      fx.material(new T.MeshPhongMaterial({color,specular:0x3d4548,shininess:32,side:T.DoubleSide}),finish[color]||{bump:.03,f0:.045,rugosidade:.3,cor:.04}));
    return materials.get(key);
  }
  function mesh(g,geometry,color,x,y,z,w,h,d,lit=false){
    const o=new T.Mesh(geometry,mat(color,lit));
    o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o;
  }
  const cube=geo('cube',()=>new T.BoxGeometry());
  const sphere=geo('sphere',()=>new T.SphereGeometry(1,20,14));
  const tube=geo('tube',()=>new T.CylinderGeometry(1,1,1,20));
  const box=(g,c,x,y,z,w,h,d,lit)=>mesh(g,cube,c,x,y,z,w,h,d,lit);
  const oval=(g,c,x,y,z,w,h,d,lit)=>mesh(g,sphere,c,x,y,z,w,h,d,lit);
  const cylinder=(g,c,x,y,z,r,h,lit)=>mesh(g,tube,c,x,y,z,r,h,r,lit);
  const axis=new V(0,1,0),dir=new V();
  function between(o,a,b){
    dir.subVectors(b,a);o.scale.y=dir.length();
    o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(axis,dir.normalize());
  }
  function bar(g,c,a,b,r){
    const o=cylinder(g,c,0,0,0,r,1);between(o,new V(...a),new V(...b));return o;
  }
  // As peças rígidas passam a compartilhar chamadas de desenho por material.
  function batch(g){
    const sets=new Map();
    g.updateWorldMatrix(true,true);
    const inverse=new T.Matrix4().copy(g.matrixWorld).invert();
    g.traverse(o=>{
      if(!o.isMesh)return;
      const b=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
      b.deleteAttribute('uv');
      b.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld));
      if(!sets.has(o.material))sets.set(o.material,[]);
      sets.get(o.material).push(b);
    });
    g.clear();
    for(const [m,list] of sets){
      g.add(new T.Mesh(T.mergeGeometries(list),m));
      list.forEach(b=>b.dispose());
    }
  }
  const skyMap=new T.TextureLoader().load(rescueTextures.sky);
  skyMap.colorSpace=T.SRGBColorSpace;skyMap.wrapS=T.RepeatWrapping;
  skyMap.generateMipmaps=false;skyMap.minFilter=T.LinearFilter;
  const sky=new T.Mesh(new T.SphereGeometry(1300,40,20),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,uniforms:{...fx.uniforms,skyMap:{value:skyMap},haze:{value:new T.Color(fog)}},
    vertexShader:'varying vec3 st;void main(){st=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 st;uniform sampler2D skyMap;uniform vec3 haze;${Efeitos3D.glsl}
      void main(){
        vec3 ray=normalize(st);vec2 uv=fxUV(ray);
        vec3 clouds=fxDomo(texture2D(skyMap,vec2(uv.x,1.-uv.y)).rgb,ray,1.);
        gl_FragColor=vec4(mix(haze,clouds,smoothstep(-.02,.2,ray.y)),1.);
        #include <colorspace_fragment>
      }`
  }));sky.renderOrder=-2;scene.add(sky);
  // Ondulações em três escalas. A textura de inclinações é gerada só uma vez.
  const texels=new Uint8Array(256*256*4);
  let seed=314;
  for(let i=0;i<texels.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;texels[i]=seed>>>24;
  }
  const noise=new T.DataTexture(texels,256,256);
  noise.wrapS=noise.wrapT=T.RepeatWrapping;
  noise.magFilter=noise.minFilter=T.LinearFilter;noise.needsUpdate=true;
  const water=new T.Mesh(new T.PlaneGeometry(13000,13000),new T.ShaderMaterial({
    uniforms:{...fx.uniforms,t:{value:0},haze:{value:new T.Color(fog)},waves:{value:noise},skyMap:{value:skyMap}},
    vertexShader:`varying vec3 pt;void main(){pt=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`,
    fragmentShader:`varying vec3 pt;uniform float t;uniform vec3 haze;uniform sampler2D waves,skyMap;${Efeitos3D.glsl}
      void main(){
        vec2 p=pt.xz;vec3 eye=cameraPosition-pt;
        float dist=length(eye);eye/=dist;
        vec2 a=texture2D(waves,p*vec2(.0015,.0031)+vec2(t*.001,-t*.002)).rg-.5;
        vec2 b=texture2D(waves,p*vec2(.007,.016)+a*.006+vec2(.002,.006)*t).ba-.5;
        vec2 c=texture2D(waves,p*vec2(.026,.08)-b*.005-vec2(.009,.02)*t).rg-.5;
        vec2 slope=a*.22+b*.32*(1.-smoothstep(45.,170.,dist))+c*.19*(1.-smoothstep(9.,58.,dist));
        vec3 n=normalize(vec3(slope.x,1.,slope.y));
        // Marolas procedurais sobre as ondas longas, só onde ainda cabem na tela.
        float calma=fxFoco(dist,1.7);
        if(calma>0.)n=fxBump(n,fxFractal(vec3(p.x*.9,t*.7,p.y*1.5)).yzw,.085*calma);
        vec3 ray=reflect(-eye,n);ray.y=abs(ray.y);
        vec2 alvo=fxUV(ray);
        vec3 sky=texture2D(skyMap,vec2(alvo.x,1.-alvo.y)).rgb*1.3;
        float fres=.057+.8*pow(1.-max(.0,dot(n,eye)),4.);
        vec2 depths=texture2D(waves,p*.000027+a*.00015).rg-.5;
        vec3 sea=mix(vec3(.009,.066,.106),vec3(.012,.197,.201),.5+.44*depths.x+.25*depths.y+a.x*.18);
        vec3 surface=mix(sea,sky*.93+.04,fres);
        surface+=min(max(fxHDR(ray,1.)-1.4,0.)*.02,vec3(.75));
        float horizon=680.+4.5*cameraPosition.y;
        gl_FragColor=vec4(mix(surface,haze,smoothstep(80.,horizon,dist)),1.);
        #include <colorspace_fragment>
      }`
  }));
  water.rotation.x=-pi/2;scene.add(water);
  const dock=group(),wood=0x675041,steel=0x465360;
  for(let i=0;i<26;i++){
    const z=6-i*.485;
    box(dock,[0x94816b,0x83715d,0x988574,0x8d7c6b,0x766451][i%5],0,.23,z,13,.4,.472);
    for(const s of [-1,1])box(dock,steel,s*5.8,.434,z,.061,.012,.061);
  }
  for(const s of [-1,1]){
    for(const z of [4,-5]){
      cylinder(dock,wood,s*6,.1,z,.29,2);
      cylinder(dock,steel,s*6,1.06,z,.312,.14);
    }
    box(dock,steel,s*1.97,.52,0,1.04,.2,2.8);
    for(const z of [-1.13,1.13]){
      cylinder(dock,0xaeb6ba,s*1.97,.66,z,.138,.12);
      bar(dock,steel,[s*2.03,.57,z],[s*3.15,2.59,0],.096);
    }
    bar(dock,steel,[s*1.7,.15,0],[s*5.3,5.8,0],.29);
    bar(dock,0x8a959a,[s*1.76,.34,.12],[s*5.23,5.68,.12],.21);
    for(let j=0;j<7;j++)cylinder(dock,j%2?ink:0xd49125,s*(4.69+j*.102),4.88+j*.16,0,.32,.17).rotation.z=-s*.57;
    cylinder(dock,steel,s*5.12,5.51,0,.375,.82).rotation.x=pi/2;
    cylinder(dock,0xb1bbc2,s*5.12,5.51,.427,.152,.068).rotation.x=pi/2;
    for(let j=0;j<4;j++)box(dock,white,s*2.6,.45,3-j*2.3,.13,.03,1.2);
    box(dock,0xe1be69,s*4,.45,0,.095,.04,10);
    box(dock,white,s*.55,.46,-3,.19,.04,1.64).rotation.y=-s*.76;
  }
  batch(dock);
  const sling=group(),bands=[];
  for(const s of [-1,1])for(const y of [0,.19]){
    const b=cylinder(sling,y?0xd99a39:0x852817,0,0,0,y?.058:.092,1);
    bands.push({b,s,y,a:new V(s*5,5.36+y,0)});
  }
  const pocket=box(sling,0x67321f,0,0,0,1.34,.52,.25);
  const dots=Array.from({length:10},(_,i)=>oval(sling,i%2?0xffdd65:0xffffff,0,0,0,.115,.115,.115,true));
  const craft=group(),body=group(craft),rudder=group(craft),spinners=[];
  const trails=[-1,1].map(()=>mesh(craft,geo('trail',()=>new T.ConeGeometry(1,1,6)),0xdeffff,0,0,0,.04,1,.04,true));
  for(const o of trails)o.rotation.x=pi/2;
  let built='';
  // Painéis de asa com bordas chanfradas, em coordenadas locais do avião.
  function panel(g,c,vertices,depth,vertical=false){
    const b=geo('panel'+[...vertices.flat(),depth,vertical],()=>{
      const v=[],idx=[],n=vertices.length;
      for(const sign of [-1,1])for(const [x,y,z] of vertices)
        v.push(x+(vertical?sign*depth:0),y+(vertical?0:sign*depth),z);
      for(let i=1;i<n-1;i++)idx.push(0,i,i+1,n,n+i+1,n+i);
      for(let i=0;i<n;i++){const j=(i+1)%n;idx.push(i,j,j+n,i,j+n,i+n)}
      const b=new T.BufferGeometry();
      b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.setIndex(idx);
      const flat=b.toNonIndexed();flat.computeVertexNormals();return flat;
    });
    mesh(g,b,c,0,0,0,1,1,1);
  }
  // Superfícies parametrizadas com normais suaves. A malha é reutilizada na oficina.
  function skin(parent,key,color,cols,rows,point){
    const geometry=geo(key,()=>{
      const p=[],faces=[];
      for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
        p.push(...point(i/cols,j/rows));
        if(i&&j){
          const n=j*(cols+1)+i;
          faces.push(n-cols-2,n-cols-1,n,n-cols-2,n,n-1);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(faces);g.computeVertexNormals();
      return g;
    });
    return mesh(parent,geometry,color,0,0,0,1,1,1);
  }
  const alloy=0xb1bbc2,seal=0x293744,glass=0x183244,graphite=0x415262;
  function buildPlane(d){
    const k=d.kit,b=d.body,spec=M.stats(d);
    const key=b+JSON.stringify(k)+'/'+d.tank;
    if(built===key)return;built=key;
    body.children.forEach(o=>o.geometry.dispose());body.clear();
    rudder.clear();
    spinners.forEach(o=>{o.children.forEach(m=>m.geometry.dispose());craft.remove(o)});spinners.length=0;
    const paint=[blue,0xd89319,0x952827,0x226159,0x153552][b];
    const hull=b===1?paint:0xe1e5e6,accent=b===1?seal:paint;
    const length=M.lengths[b],r=[.54,.49,.46,.43,.53][b];
    const rear=length*.81;
    const span=M.spans[b],sweep=[2.05,-.52,.21,1.2,1.61][b];
    if(!b){
      // Folha dobrada, com abas independentes e vincos à vista.
      for(const s of [-1,1]){
        panel(body,0xc9c6b9,[[0,.16,-length],[s*.68,.21,length],[0,-.53,length]],.012);
        panel(body,0xe9e6d9,[[0,.18,-length],[s*.26,.36,length],[s*.68,.22,length]],.012);
        panel(body,0xf5f4eb,[[0,.18,-length],[0,-.5,length],[s*.14,.24,length]],.012);
        bar(body,0x96a4ae,[0,.19,-length],[s*.68,.235,length],.012);
        bar(body,0x91403c,[s*.63,.15,length],[s*.11,-.4,length],.018);
      }
    }else{
      // Estações transversais da fuselagem: distância, raio e deslocamento vertical.
      const stations=b<3?
        [[-1,.04,0],[-.98,.54,0],[-.92,.82,0],[-.77,.91,0],[-.52,1,0],[-.22,1,0],[.05,.93,.03],[.39,.66,.13],[.78,.33,.26],[.98,.14,.29],[1,.01,.29]]:
        [[-1,.01,-.24],[-.986,.31,-.23],[-.95,.54,-.18],[-.89,.76,-.13],[-.79,.96,-.03],[-.68,1,0],[.49,1,0],[.62,.93,.05],[.78,.67,.19],[.94,.26,.44],[1,.07,.49]];
      function surface(t,a,extra=0){
        const i=Math.max(1,stations.findIndex(q=>q[0]>=t));
        const lo=stations[i-1],hi=stations[i],u=(t-lo[0])/(hi[0]-lo[0]);
        const radius=r*(lo[1]+(hi[1]-lo[1])*u)+extra;
        return [radius*Math.sin(a),r*(lo[2]+(hi[2]-lo[2])*u)+radius*Math.cos(a),t*length];
      }
      skin(body,'shell'+b,hull,40,stations.length-1,(u,v)=>surface(stations[Math.round(v*(stations.length-1))][0],2*pi*u));
      function wrap(name,color,start,end,a1,a2,offset=.009){
        skin(body,'wrap'+b+name,color,Math.ceil(Math.abs(a2-a1)*8),Math.max(2,Math.ceil((end-start)*23)),
          (u,v)=>surface(start+(end-start)*v,a1+(a2-a1)*u,offset));
      }
      wrap('keel',b===1?graphite:accent,-.925,.947,1.98,4.303);
      for(const s of [-1,1]){
        wrap('line'+s,accent,-.912,.944,1.76*s,1.86*s);
        wrap('trim'+s,alloy,-.9,.932,1.88*s,1.916*s);
      }
      if(b<3){
        // Canopy em arco com para-brisa inclinado e armações.
        function cover(t,a,delta=0){
          const radius=Math.sqrt(Math.max(0,1-t*t));
          return [(radius*r*.82+delta)*Math.sin(a),r*(.62+.79*radius)+(.29*radius+delta)*Math.cos(a),length*(.38*t-.135)];
        }
        skin(body,'canopy'+b,glass,24,24,(u,v)=>cover(2*v-1,(u-.5)*3.6));
        for(const t of [-.55,.29,.68])skin(body,'brace'+b+t,hull,20,1,(u,v)=>cover(t+v*.044,(u-.5)*3.65,.014));
        wrap('cowl',alloy,-.945,-.923,0,pi*2);
        wrap('hood',accent,-.912,-.532,-.57,.57);
        for(const s of [-1,1])for(let j=0;j<4;j++){
          const t=-.81+j*.047;
          wrap('vent'+s+j,seal,t,t+.019,s*1.33,s*1.65,.016);
        }
      }else{
        for(const s of [-1,1]){
          for(let i=0;i<3;i++){
            const edge=[.025,.5,.94,1.38];
            skin(body,'glass'+b+s+i,glass,6,4,(u,v)=>{
              const a=edge[i]+.018+(edge[i+1]-edge[i]-.036)*u;
              return surface(-.913+.064*v+.069*a*a,s*(a+.032*v),.014);
            });
          }
          const count=b===4?23:9;
          for(let i=0;i<count;i++){
            const t=-.624+i*1.114/(count-1);
            const [x,y,z]=surface(t,s*1.315);
            oval(body,glass,x,y,z,.019,b===4?.061:.079,.049).rotation.z=-s*.25;
          }
          for(const t of [-.687,.546]){
            wrap('door'+s+t,graphite,t,t+.004,s*.9,s*1.93);
            wrap('frame'+s+t,graphite,t+.065,t+.069,s*.9,s*1.93);
            wrap('sill'+s+t,graphite,t,t+.069,s*.9,s*.928);
          }
        }
        wrap('tail',alloy,.941,.999,0,pi*2);
      }
      for(let j=0;j<d.tank;j++){
        const [x,y,z]=surface(.28+(j%5)*.052,j<5?-.27:.27);
        cylinder(body,graphite,x,y,z,.056,.018);
        cylinder(body,alloy,x,y+.012,z,.039,.017);
      }
    }
    for(const s of [-1,1]){
      const wing=s<0?k.left:k.right,tail=s<0?k.tailL:k.tailR;
      const trail=trails[s<0?0:1];
      trail.position.set(s*span,.24,sweep+.63);
      trail.userData.edge=sweep+.63;
      if(wing&&!b){
        panel(body,0xefece1,[[0,.16,-2.81],[s*span,.24,sweep],[s*span,.24,2.68],[0,.16,2.48]],.014);
        panel(body,0xccc7bb,[[s*span,.24,sweep],[s*span,.24,2.68],[s*(span-.14),.25,2.67]],.012);
        bar(body,0x7a939b,[0,.18,-2.81],[s*span,.257,sweep],.01);
        bar(body,0xb66059,[s*.55,.198,2.15],[s*3.38,.268,2.41],.009);
      }else if(wing){
        // Extradorso curvo, bordo de ataque arredondado e bordo de fuga fino.
        function foil(t,u,side=1,offset=0){
          const front=[0,-.94,-1.24,-1.14,-1.32][b]*(1-t)+sweep*t;
          const chord=(b===1?1.53:b===2?1.84:2.29)*(1-t)+(b===1?.94:.56)*t;
          const thick=.55*chord*(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);
          const y=(b===1?.04:-.155)+t*(b>=3?.46:.29)+.072*chord*u*(1-u);
          return [s*span*t,y+side*(thick+offset),front+chord*u];
        }
        const name='wing'+b+s;
        for(const side of [-1,1]){
          skin(body,name+':'+side,hull,22,6,(u,v)=>foil(v,(1-Math.cos(pi*u))*.5,side));
          skin(body,name+'end'+side,accent,12,2,(u,v)=>foil(.925+.075*v,u,side,.008));
          skin(body,name+'edge'+side,alloy,6,4,(u,v)=>foil(.92*v,.068*u,side,.006));
        }
        skin(body,name+'seal',accent,12,1,(u,v)=>foil(1,u,2*v-1));
        for(const [i,t] of [.23,.57,.71,.91].entries())
          skin(body,name+'panel'+i,graphite,9,1,(u,v)=>foil(t+v*.004,.072+.922*u,1,.006));
        skin(body,name+'flap',graphite,1,5,(u,v)=>foil(.136+v*.786,.732+.014*u,1,.006));
        if(b>=3){
          panel(body,paint,[[s*span,.29,sweep],[s*(span+.17),.91,sweep+.47],[s*(span+.17),.91,sweep+.67],[s*span,.29,sweep+.56]],.027,true);
          for(const t of [.29,.56,.73]){
            const [x,y,z]=foil(t,.85,-1);
            oval(body,alloy,x,y-.034,z,.062,.067,.41);
          }
        }
        oval(body,s>0?0x60e5aa:0xff3829,...foil(.99,.04),.05,.048,.064,true);
      }
      if(tail){
        const y=b>=3?.21:.12,spanTail=b>=3?1.8:1.38;
        panel(body,b?hull:0xe2dfcf,[[0,y,rear-.69],[s*spanTail,y+.15,rear+.09],[s*spanTail,y+.15,rear+.47],[0,y,rear+.64]],b?.034:.014);
        bar(body,graphite,[0,y+.04,rear+.37],[s*spanTail,y+.19,rear+.36],.011);
        bar(body,accent,[s*spanTail,y+.15,rear+.09],[s*spanTail,y+.15,rear+.47],.042);
      }
    }
    if(k.fin){
      const h=b>=3?1.76:1.28;
      const color=b?accent:0xf4efe2;
      panel(body,color,[[0,.08,rear-.88],[0,h,rear+.13],[0,h,rear+.38],[0,.08,rear+.38]],.045,true);
      panel(body,b===1?yellow:alloy,[[0,h*.62,rear-.22],[0,h*.82,rear-.024],[0,h*.94,rear+.38],[0,h*.84,rear+.38]],.048,true);
      rudder.position.set(0,0,rear+.39);
      panel(rudder,color,[[0,.17,0],[0,h,0],[0,h,.17],[0,.17,.24]],.036,true);
      bar(body,graphite,[0,h,rear+.39],[0,.17,rear+.39],.047);
      oval(body,red,0,h+.012,rear+.275,.044,.034,.053,true);
    }
    for(let i=0;i<spec.engines;i++){
      const x=b===1?0:(i%2?1:-1)*(i<2?1.55:2.91);
      const z=b===1?-2.28:b===2?-.94:i<2?-.66:.15,y=b===1?0:b===2?-.26:-.55;
      const pod=group(body);pod.position.set(x,y,z);
      if(b>=3)panel(pod,alloy,[[0,0,-.26],[0,.55,.12],[0,.55,.91],[0,0,.54]],.075,true);
      const radius=b===1?.435:b===2?.28:.363;
      const profile=b<3?[[.03,-.61],[.82,-.53],[1,-.4],[.97,.21],[.67,.64],[.16,.96],[.01,.97]]:
        [[.75,-.53],[.79,-.68],[.9,-.72],[.99,-.65],[1,-.41],[.98,.15],[.85,.46],[.74,.5],[.67,.46]];
      const shell=geo('housing'+b,()=>new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(u*radius,v)),32));
      mesh(pod,shell,b===1?paint:b===2?accent:hull,0,0,0,1,1,1).rotation.x=pi/2;
      const disc=(c,z,r,w)=>cylinder(pod,c,0,0,z,r,w).rotation.x=pi/2;
      const spin=group(craft);spin.position.set(x,y,z-(b<3?.64:.57));spinners.push(spin);
      if(b<3){
        disc(alloy,-.425,.994*radius,.055);
        for(let j=0;j<3;j++){
          const blade=group(spin);blade.rotation.z=2*pi*j/3;
          oval(blade,seal,0,.46,0,.082,.45,.026).rotation.y=.35;
          box(blade,alloy,0,.794,0,.094,.066,.041);
        }
        oval(spin,alloy,0,0,-.064,.143,.143,.23);
      }else{
        disc(seal,-.535,.303,.035);disc(graphite,.445,.258,.18);disc(seal,.56,.207,.21);
        disc(alloy,.672,.205,.027);disc(ink,.692,.178,.018);
        oval(pod,graphite,0,0,.7,.109,.109,.215);
        mesh(pod,geo('rimEngine',()=>new T.TorusGeometry(.315,.039,8,32)),alloy,0,0,-.68,1,1,1);
        for(let j=0;j<16;j++){
          const a=j*pi/8;
          const blade=box(spin,graphite,Math.sin(a)*.17,Math.cos(a)*.17,0,.042,.209,.016);
          blade.rotation.z=-a+.34;
        }
        oval(spin,alloy,0,0,-.048,.078,.078,.092);
      }
      batch(spin);
    }
    batch(body);
  }
  // Relevo costeiro com texturas locais de rocha e vegetação.
  function landscapeMap(url){
    const t=new T.TextureLoader().load(url);
    t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t;
  }
  const stone=landscapeMap(rescueTextures.rock),grass=landscapeMap(rescueTextures.grass);
  const groundMat=new T.ShaderMaterial({
    uniforms:{...fx.uniforms,cliff:{value:stone},grass:{value:grass},mist:{value:new T.Color(fog)}},
    vertexShader:`varying vec3 p,n;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        n=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`varying vec3 p,n;uniform vec3 mist;uniform sampler2D grass,cliff;${Efeitos3D.glsl}
      void main(){
        vec3 N=normalize(n);
        float longe=length(cameraPosition-p),perto=fxFoco(longe,.42);
        vec4 grao=vec4(.5,0.,0.,0.);
        if(perto>0.){grao=fxFractal(p*.42);grao.x=mix(.5,grao.x,perto);}
        vec3 B=fxBump(N,grao.yzw,(.2+.4*(1.-smoothstep(.56,.86,N.y)))*perto);
        if(longe<1100.)B=fxBump(B,fxRuido(p*.085).yzw,.32*(1.-smoothstep(600.,1100.,longe)));
        vec2 uv=p.xz*.049+p.y*vec2(.014,.029);
        vec3 stones=texture2D(cliff,uv).rgb*.72;
        vec3 plants=texture2D(grass,uv*1.4).rgb*vec3(.41,.83,.55);
        vec3 land=mix(stones,plants,smoothstep(.56,.83,N.y));
        land=mix(vec3(.41,.33,.21),land,smoothstep(.28,2.1,p.y));
        land*=.74+.52*grao.x;
        land*=.42*fxDifusa(B)+.86*max(0.,dot(B,normalize(vec3(.5,.8,-.34))));
        float dist=longe;
        float horizon=680.+4.5*cameraPosition.y;
        gl_FragColor=vec4(mix(land,mist,smoothstep(45.,horizon,dist)),1.);
        #include <colorspace_fragment>
      }`
  });
  const island=group();
  function heightAt(x,z){
    const radius=Math.hypot(x/63,z/47);
    const ridge=1.5*Math.sin(.19*x+.08*z)+1.75*Math.sin(.22*z-.054*x)+Math.sin(.53*x+.41*z)+.67*Math.cos(z*1.36);
    const peak=32*Math.exp(-((x-16)**2+1.7*(z+6)**2)*.0017)+18*Math.exp(-((x+14)**2+(z+13)**2)*.0025);
    return (1-radius)*10+peak+ridge*Math.max(.32,1.4-radius);
  }
  function relief(cols,rows){
    const terrain=new T.PlaneGeometry(152,120,cols,rows);
    terrain.rotateX(-pi/2);
    const points=terrain.attributes.position;
    for(let i=0;i<points.count;i++)points.setY(i,heightAt(points.getX(i),points.getZ(i)));
    terrain.computeVertexNormals();
    return terrain;
  }
  const tower=group(island);
  const base=heightAt(-23,21);
  cylinder(tower,0xe2dfd4,-23,base+5,21,1.5,14);
  for(let i=0;i<2;i++)cylinder(tower,0xa14032,-23,base+5+i*4,21,1.51,1.65);
  cylinder(tower,ink,-23,base+12,21,1.96,.67);
  cylinder(tower,0xffdb74,-23,base+13.1,21,1.28,1.84,true);
  cylinder(tower,0x973c30,-23,base+14.24,21,1.68,.57);
  batch(tower);
  island.add(new T.Mesh(relief(66,54),groundMat));
  const islands=[island];
  for(let i=1;i<10;i++){
    const g=island.clone();g.children[0].visible=i%5===0;scene.add(g);islands.push(g);
  }
  // Silhuetas com malha reduzida para o horizonte visto de cima.
  const distantTerrain=relief(20,16);
  const coast=Array.from({length:22},()=>{
    const obj=new T.Mesh(distantTerrain,groundMat);scene.add(obj);return obj;
  });
  const hoop=group();
  const loopGeo=geo('ring',()=>new T.TorusGeometry(6.5,.38,8,60));
  mesh(hoop,loopGeo,0xb28335,0,0,0,1,1,1);
  mesh(hoop,geo('rim',()=>new T.TorusGeometry(6.5,.11,6,60)),0xfbe2a2,0,0,.34,1,1,1,true);
  for(let i=0;i<8;i++){
    const a=i*pi/4;box(hoop,white,6.5*Math.cos(a),6.5*Math.sin(a),0,.9,.85,.86).rotation.z=a;
  }
  batch(hoop);
  const hoops=[hoop];
  for(let i=1;i<5;i++){const g=hoop.clone();scene.add(g);hoops.push(g)}
  // A faixa atravessa a pista mesmo que o piloto mude de rumo. A boia é fixa.
  function marker(color){
    const band=group(),pin=group();
    box(band,ink,0,0,0,520,.035,1.08,true);
    box(band,color,0,.035,0,520,.038,.86,true);
    for(let i=-50;i<=50;i++)box(band,white,5*i,.067,0,2.45,.023,.19,true);
    cylinder(pin,ink,0,.18,0,1.05,.34);
    cylinder(pin,color,0,.39,0,.9,.24,true);
    cylinder(pin,white,0,2.11,0,.075,3.38);
    box(pin,color,.89,3.21,0,1.83,1.13,.08,true);
    box(pin,ink,.89,2.69,0,1.84,.14,.095,true);
    box(pin,white,.39,3.23,0,.18,.99,.105,true);
    oval(pin,color,0,3.88,0,.135,.135,.135,true);
    batch(band);batch(pin);
    return (point,x,z)=>{
      const gap=point?point.z-z:Infinity;
      band.visible=gap>=-20&&gap<370;
      pin.visible=band.visible&&Number.isFinite(point.x);
      if(!band.visible)return;
      const height=point.z<6.5 ? .52 : .09;
      band.position.set(x,height,-point.z);
      band.scale.z=Math.max(.65,gap*.052);
      if(pin.visible){
        pin.position.set(point.x,height,-point.z);
        pin.scale.setScalar(Math.max(1,gap*.019));
      }
    };
  }
  const lastMarker=marker(0xff503b),recordMarker=marker(0xffc221);
  const shadow=new T.Mesh(new T.CircleGeometry(1,28),new T.MeshBasicMaterial({transparent:true,color:0x092440,depthWrite:false}));
  shadow.rotation.x=-pi/2;scene.add(shadow);
  const spray=Array.from({length:18},()=>oval(scene,0xedffff,0,0,0,.15,.23,.15,true));
  const pos=new V(),look=new V(),v=new V();
  let prevWidth=0,prevHeight=0,scale=1,elapsed=0,frames=0,clock=0;
  function render(d,view,dt){
    const {mode,power,aim,angle,impact}=view,shop=mode==='shop',f=d.flight;
    const ready=!f&&!shop,release=mode==='release';
    clock+=dt;elapsed+=dt;frames++;
    if(elapsed>1.75){
      if(frames/elapsed<27){
        scale=Math.max(.62,scale-.16);
        // O grão das peças sai quando a resolução mínima ainda não basta.
        if(scale<.65)fx.uniforms.fxDetalhe.value=0;
      }
      else if(frames/elapsed>49)scale=Math.min(1,scale+.16);
      elapsed=frames=0;
    }
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    const ratio=scale*Math.min(devicePixelRatio||1,1.6,1380/w);
    const width=Math.round(w*ratio),height=Math.round(h*ratio);
    if(width!==prevWidth||height!==prevHeight){
      renderer.setSize(width,height,false);prevWidth=width;prevHeight=height;
    }
    const gust=f&&!f.landed&&f.gust?f.gust:0;
    cam.aspect=w/h;cam.fov=shop?40:53+gust*1.6;
    if(shop)cam.setViewOffset(w,h,w*.255,0,w,h);else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    buildPlane(d);
    trails.forEach((o,i)=>{
      o.visible=gust>0&&!!d.kit[i?'right':'left'];
      o.scale.y=gust*2.6;
      o.position.z=o.userData.edge+o.scale.y*.5;
    });
    const tug=ready?power:0,yaw=aim*.55;
    const z=f?.z||0,x=f?.x||0;
    const {last,best}=M.marks(d);
    const recent=f?.landed?f:last;
    const top=f?.landed&&f.z>(best?.z||0)?f:best;
    const combined=recent&&top&&recent.z===top.z&&recent.x===top.x;
    lastMarker(shop||combined?null:recent,x,z);
    recordMarker(shop?null:top,x,z);
    if(f){
      const sink=impact*Math.min(3,.75+(f.impactSpeed||0)*.2);
      craft.position.set(x,f.y-sink,-z);
      // A câmera segue a trajetória enquanto o nariz aponta para o lado do leme.
      craft.rotation.set(f.pitch,-f.yaw-(f.slip||0),-f.bank,'YXZ');
    }else{
      craft.position.set(-tug*Math.sin(yaw)*6,5.1-tug*.95,tug*Math.cos(yaw)*5);
      craft.rotation.set(shop?.04:.1+tug*.34,shop?angle:-yaw,0,'YXZ');
    }
    rudder.rotation.y=(f?.rudder||0)*.52;
    spinners.forEach(o=>o.rotation.z+=dt*(f?.fuel>0?32:shop?2:0));
    dock.visible=!shop&&z<90;sling.visible=ready||!!f&&z<45;
    if(sling.visible){
        const back=ready?M.lengths[d.body]-.15:0;
      pos.set(-Math.sin(yaw)*back,-Math.sin(craft.rotation.x)*back*.7,Math.cos(yaw)*back);
      if(ready)pos.add(craft.position);else pos.set(0,5.1,Math.sin(f.time*31)*Math.exp(-f.time*7));
      pocket.position.copy(pos);pocket.rotation.y=-yaw;
      for(const {b,s,y,a} of bands)between(b,a,v.set(pos.x+s*.57,pos.y+y-.09,pos.z));
      dots.forEach((o,i)=>{
        o.visible=ready&&tug>.08&&!release;
        const dist=3+i*(.72+tug*.92);
        o.position.set(Math.sin(yaw)*dist,5.5+dist*(.11+.33*tug)-dist*dist*.015,-Math.cos(yaw)*dist);
      });
    }
    shadow.visible=!shop;
    shadow.position.set(craft.position.x,z<6?.47:.045,craft.position.z);
    shadow.material.opacity=.32/(1+craft.position.y*.095);
    shadow.scale.set(d.kit.left||d.kit.right?3.3:1,2.6,1);
    const index=Math.floor(z/200);
    for(let i=0;i<islands.length;i++){
      const slot=index+Math.floor(i/2)-1,id=2*slot+i%2;
      const obj=islands[i],s=i%2?1:-1;
      if(obj.userData.id!==id){
        obj.userData.id=id;
        obj.position.set(x+s*(139+Math.sin(id*2.1)*37),0,-slot*200-100-s*48);
        obj.rotation.y=id*1.32;obj.scale.set(1,1.16+.42*Math.sin(id*1.7+2),1);
      }
      // Mantém a faixa navegável sobre a água em curvas prolongadas.
      if((obj.position.x-x)*s<78)obj.position.x=x+s*78;
    }
    const altitude=craft.position.y;
    const horizon=730+4.5*altitude;
    for(let i=0;i<coast.length;i++){
      const obj=coast[i],slot=Math.floor(z/580)+Math.floor(i/2)-1;
      const side=i%2?1:-1,id=2*slot+i%2;
      const ahead=slot*580+side*125-z;
      const offset=780+310*Math.sin(id*2.37);
      obj.visible=Math.hypot(offset,ahead,altitude)<horizon+320;
      if(!obj.visible)continue;
      if(obj.userData.id!==id){
        obj.userData.id=id;
        obj.position.set(x+side*offset,0,-slot*580-side*125);
        obj.rotation.y=id*3.7;
        const size=3.05+1.12*Math.sin(id*1.8);
        obj.scale.set(size,1.6+.9*Math.cos(id*2.9),size*.9);
      }
      if((obj.position.x-x)*side<400)obj.position.x=x+side*400;
    }
    for(let i=0;i<hoops.length;i++){
      const r=M.ring(Math.max(0,Math.ceil((z-66)/114))+i,d);
      hoops[i].position.set(r.x,r.y,-r.z);hoops[i].visible=!shop;
    }
    spray.forEach((o,i)=>{
      o.visible=impact>0&&impact<.88;
      if(o.visible){
        const t=impact*(2+i%6)*(.65+(f?.impactSpeed||0)*.066);
        o.position.set(x+t*Math.cos(i*2.4),.4+impact*(3+i%5+(f?.impactSpeed||0)*.32-11*impact),-z+t*Math.sin(i*2.4));
      }
    });
    if(shop){
      cam.position.set(1,10,Math.max(12.2+d.body*.99,6.65*M.spans[d.body]/cam.aspect+1));
      look.set(0,3.59,0);
    }else{
      const distance=16+4*tug;
      cam.position.set(0,11.8+tug,distance);look.set(0,4.45-1.61*tug,-3.8);
      if(f){
        const blend=T.MathUtils.smoothstep(f.time,0,.85);
        const high=T.MathUtils.smoothstep(f.y,60,510);
        pos.set(x-Math.sin(f.yaw)*13.7,f.y+5.84+3.8*high,-z+Math.cos(f.yaw)*14.5);
        cam.position.lerp(pos,blend);
        v.set(x+Math.sin(f.yaw)*8,Math.max(.32,f.y-.55-2.5*high+1.15*Math.sin(f.pitch)),-z-Math.cos(f.yaw)*9);
        look.lerp(v,blend);
      }
    }
    cam.lookAt(look);
    water.position.set(x,0,-z);water.material.uniforms.t.value=clock;
    sky.position.copy(cam.position);
    renderer.render(scene,cam);
  }
  function dispose(){
    const gs=new Set(geos.values()),ms=new Set(materials.values());
    scene.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)ms.add(o.material)});
    for(const o of [...gs,...ms,fx,skyMap,stone,grass,noise])o.dispose();
    const gl=renderer.getContext();renderer.resetState();renderer.dispose();
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  }
  return {render,dispose};
}
