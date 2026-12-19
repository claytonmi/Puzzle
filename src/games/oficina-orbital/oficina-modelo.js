// Oficina Orbital. Sistema reduzido em metros, segundos, quilogramas e newtons.
// O eixo X aponta para cima no lançamento. A órbita de referência está no plano XY.
const OficinaModelo=(()=>{
  const R=120000,mu=9.81*R*R,moonR=24000,D=800000,moonMu=1.62*moonR**2;
  const orbit=R+35000,omega=Math.sqrt(mu/orbit**3),lunar=Math.sqrt(mu/D**3);
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),norm=a=>Math.hypot(...a);
  const add=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]),mul=(a,k)=>a.map(v=>v*k);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
  const unit=a=>mul(a,1/(norm(a)||1)),angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const parts={
    probe:{name:'Sonda',mass:380,h:2,kind:'top'},
    hub:{name:'Núcleo',mass:900,h:3,kind:'top'},
    lab:{name:'Laboratório',mass:1400,h:4,kind:'top'},
    solar:{name:'Painéis',mass:680,h:3,kind:'top'},
    dock:{name:'Doca',mass:800,h:2.5,kind:'top'},
    mini:{name:'Reserva',mass:190,fuel:340,h:2.2},
    tank:{name:'Tanque S',mass:280,fuel:2200,h:3.6},
    large:{name:'Tanque G',mass:680,fuel:6000,h:6.6},
    motor:{name:'Motor Lume',mass:330,thrust:95000,isp:338,h:1.7},
    heavy:{name:'Motor Atlas',mass:900,thrust:340000,isp:294,h:2.3},
    sep:{name:'Separador',mass:85,h:.46},
    shell:{name:'Corpo',mass:165,h:2.6},
    fin:{name:'4 aletas',mass:95,kind:'side'},
    boost:{name:'2 propulsores',mass:380,kind:'side',fuel:1600,thrust:140000,isp:245}
  };
  const templates=[
    ['probe','mini','motor'],
    ['probe','large','heavy'],
    ['probe','tank','motor','sep','large','heavy'],
    ['hub','tank','motor','sep','large','heavy']
  ];
  function kit(n){return templates[n].map(id=>({id,fin:id==='large',boost:id==='large'&&n>=2}))}
  function fresh(){return {design:kit(0),mission:0,station:[],goals:[],best:0,tests:0,flight:null}}
  function assemble(design){
    const stages=[];
    let issue='',stage;
    function begin(){
      stage={dry:0,fuel:0,boost:0,side:0,fins:0,engine:'',items:[]};
      stages.push(stage);
    }
    begin();
    design.forEach((item,i)=>{
      const p=parts[item.id];
      if(item.id==='sep'){
        if(!stage.engine)issue||=stage.fuel?'Falta o motor acima do separador':'Faltam tanque e motor acima do separador';
        begin();
      }else if(stage.engine)issue||='Use um separador entre os estágios';
      stage.items.push(item);
      if(p.kind==='top'&&i)issue||='Use uma única carga no topo';
      if(p.thrust){
        if(!stage.fuel)issue||=stages.length>1?'Falta um tanque entre o separador e o motor':'Adicione um tanque acima do motor';
        stage.engine=item.id;
      }
      stage.dry+=p.mass;
      if(p.fuel){
        stage.fuel+=p.fuel;
        if(item.fin){stage.fins++;stage.dry+=parts.fin.mass}
        if(item.boost){stage.side++;stage.dry+=parts.boost.mass;stage.boost+=parts.boost.fuel}
      }
    });
    if(!stage.engine)issue||=stages.length===1?'Adicione um motor na base':
      stage.fuel?'Falta o motor do estágio de baixo':'Adicione tanque e motor abaixo do separador';
    if(parts[design[0]?.id]?.kind!=='top')issue='Adicione uma sonda ou carga no topo';
    const mass=weight(stages),force=(parts[stage.engine]?.thrust||0)+stage.side*parts.boost.thrust;
    return {stages,issue,mass,twr:mass?force/(mass*9.81):0};
  }
  // O separador pertence ao estágio descartado e fica logo após o motor
  // que será exposto. Nunca divide um conjunto tanque + motor já instalado.
  function separatorSlot(items,idx){
    let best=-1;
    for(let i=0;i<items.length;i++){
      if(!parts[items[i].id].thrust||items[i+1]?.id==='sep')continue;
      if(best<0||Math.abs(i+1-idx)<Math.abs(best-idx))best=i+1;
    }
    return best;
  }
  function completeStages(design){
    const spec=assemble(design);
    if(!spec.issue||spec.stages.length<2)return null;
    const next=[];
    for(const [i,s] of spec.stages.entries()){
      const items=s.items.slice();
      if(!s.fuel)items.splice(s.engine?items.findIndex(o=>parts[o.id].thrust):items.length,0,{id:i?'large':'tank'});
      if(!s.engine)items.push({id:i?'heavy':'motor'});
      next.push(...items);
    }
    return next.length<=24&&!assemble(next).issue?next:null;
  }
  function weight(stages){return stages.reduce((m,s)=>m+s.dry+s.fuel+s.boost,0)}
  function target(t,moon){
    const rate=moon?lunar:omega,r=moon?D:orbit,a=rate*(t-(moon?0:80));
    const p=[r*Math.cos(a),r*Math.sin(a),0];
    return {p,v:[-p[1]*rate,p[0]*rate,0]};
  }
  function gravity(p,t){
    const delta=add(target(t,true).p,p,-1);
    return add(mul(p,-mu/norm(p)**3),delta,moonMu/norm(delta)**3);
  }
  function start(design,mission){
    const spec=assemble(design);
    if(spec.issue)throw Error(spec.issue);
    return {mission,auto:mission!==0,stages:spec.stages,p:[R,0,0],v:[0,0,0],axis:[1,0,0],time:0,
      throttle:1,burn:0,sideBurn:false,peak:0,fast:0,launched:false,lifted:false,drops:0,
      payload:design[0].id,minMoon:D-R-moonR,stationGap:norm(add([R,0,0],target(0,false).p,-1)),orbital:false};
  }
  function separate(f){
    if(f.stages.length<=1||!f.launched||f.end)return false;
    f.stages.pop();f.drops++;f.burn=0;f.sideBurn=false;return true;
  }
  // Indicadores osculadores em relação ao planeta principal.
  function orbitInfo(p,v){
    const r=norm(p),e=dot(v,v)/2-mu/r,h2=Math.max(0,r*r*dot(v,v)-dot(p,v)**2);
    const ecc=Math.sqrt(Math.max(0,1+2*e*h2/(mu*mu)));
    return {low:h2/(mu*(1+ecc))-R,high:e<0?-mu/(2*e)*(1+ecc)-R:Infinity};
  }
  // O assistente pede uma aceleração. O motor, o combustível e a velocidade
  // de rotação da nave limitam a resposta, inclusive durante a aproximação.
  function guidance(f,g){
    const r=norm(f.p),u=unit(f.p),q=unit([-u[1],u[0],0]),vr=dot(f.v,u),vt=dot(f.v,q);
    let ar,at;
    if(f.mission===2){
      const remaining=D-moonR-r;
      const climb=Math.min(1120,Math.sqrt(Math.max(0,10*remaining)),.13*remaining+1);
      ar=clamp((climb-vr)*.65,-9,14);
      const error=angle(lunar*f.time-Math.atan2(u[1],u[0]));
      at=2*vr*lunar+.3*(r*(lunar+error*.07)-vt);
    }else{
      const t=Math.min(1,f.time/160),h=orbit-R;
      const ref=R+h*t*t*(3-2*t),speed=h*6*t*(1-t)/160;
      const rate=omega*t,err=angle(omega*(f.time<160?80*t*t:f.time-80)-Math.atan2(u[1],u[0]));
      ar=(t<1?h*6*(1-2*t)/160**2:0)+.42*(speed-vr)+.055*(ref-r);
      at=(t<1?r*omega/160:0)+2*vr*rate+.42*(r*rate-vt)+.055*r*err;
    }
    return add(add(mul(u,ar-vt*vt/r),q,at+vr*vt/r),g,-1);
  }
  function step(f,dt,input={}){
    if(!f.launched||f.end)return;
    let stage=f.stages.at(-1);
    if(f.auto&&!stage.fuel&&!stage.boost&&separate(f))stage=f.stages.at(-1);
    const mass=weight(f.stages),engine=parts[stage.engine],aux=parts.boost;
    const g=gravity(f.p,f.time),height=norm(f.p)-R,speed=norm(f.v);
    const rho=1.225*Math.exp(-Math.max(0,height)/3200);
    const air=unit(f.v),point=dot(air,f.axis);
    const area=.46+.24*stage.side+.055*stage.fins+2*(1-point**2);
    const drag=mul(f.v,-.5*rho*speed*area/mass);
    let throttle=f.throttle;
    if(f.auto){
      const command=add(guidance(f,g),drag,-1);
      const desired=unit(command);
      const align=clamp(dot(desired,f.axis),-1,1);
      const turn=Math.acos(align);
      if(turn<dt*1.65)f.axis=desired;
      else{
        let normal=add(desired,f.axis,-align);
        if(norm(normal)<1e-7)normal=[-f.axis[1],f.axis[0],0];
        f.axis=unit(add(f.axis,unit(normal),Math.tan(dt*1.65)));
      }
      const power=(stage.fuel?engine.thrust:0)+(stage.boost?aux.thrust*stage.side:0);
      throttle=clamp(dot(command,f.axis)*mass/(power||1),0,1);
    }else{
      const yaw=(input.x||0)*dt*.85,pitch=(input.y||0)*dt*.85;
      const [x,y,z]=f.axis,a=x*Math.cos(yaw)-y*Math.sin(yaw);
      f.axis=[a*Math.cos(pitch)-z*Math.sin(pitch),y*Math.cos(yaw)+x*Math.sin(yaw),z*Math.cos(pitch)+a*Math.sin(pitch)];
    }
    const stabilizer=clamp(rho*speed**2/15000,0,1)*(.12+.85*stage.fins);
    f.axis=unit(add(f.axis,air,dt*stabilizer));
    const use=Math.min(stage.fuel,throttle*dt*engine.thrust/(engine.isp*9.81));
    const side=Math.min(stage.boost,throttle*dt*stage.side*aux.thrust/(aux.isp*9.81));
    stage.fuel-=use;stage.boost-=side;
    f.burn=use*engine.isp*9.81/(engine.thrust*dt);f.sideBurn=side>0;
    const impulse=(use*engine.isp+side*aux.isp)*9.81;
    const acc=add(drag,f.axis,impulse/(dt*(mass-(use+side)*.5)));
    const half=add(f.v,add(g,acc),dt*.5);
    f.p=add(f.p,half,dt);f.time+=dt;
    f.v=add(half,add(gravity(f.p,f.time),acc),dt*.5);
    const h=norm(f.p)-R;
    if(h>.05)f.lifted=true;
    if(h<=0&&!f.lifted){
      f.p=[R,0,0];f.v=[0,0,0];
      if(!stage.fuel&&!stage.boost&&f.stages.length===1)f.end='Sem empuxo para decolar';
    }else if(h<=0)f.end=norm(f.v)<6?'Pouso no planeta':'Impacto no planeta';
    f.peak=Math.max(f.peak,h);f.fast=Math.max(f.fast,norm(f.v));
    const moon=target(f.time,true),base=target(f.time,false);
    f.moon=norm(add(f.p,moon.p,-1))-moonR;
    f.minMoon=Math.min(f.minMoon??Infinity,f.moon);
    f.stationGap=norm(add(f.p,base.p,-1));
    f.relative=norm(add(f.v,base.v,-1));
    if(f.moon<=0){
      // A face próxima da lua gira em sincronia com a órbita.
      const surface=[-f.p[1]*lunar,f.p[0]*lunar,0];
      f.touch=norm(add(f.v,surface,-1));
      f.end=f.touch<6?'Pouso na Lua':'Impacto na Lua';
    }
    if(h>25000&&h<200000&&!f.orbital)f.orbital=orbitInfo(f.p,f.v).low>24000;
    if(f.mission===1&&f.orbital&&Math.abs(h-35000)<700&&f.relative<8)f.end='Órbita estabelecida';
    if(f.mission===3&&f.stationGap<22&&f.relative<3)f.end='Módulo em órbita';
  }
  const goals=[
    ...[100,1000,5000,10000,20000,35000,80000,200000].map(h=>[h<1000?'Atingir 100 m':'Atingir '+h/1000+' km',f=>f.peak>=h]),
    ...[300,600,900].map(v=>['Chegar a '+v+' m/s',f=>f.fast>=v]),
    ['Separar um estágio',f=>f.drops>0],['Entrar em órbita',f=>f.orbital],
    ['Passar a 50 km da Lua',f=>f.minMoon!=null&&f.minMoon<50000],
    ['Alcançar a Lua',f=>f.moon<=0],['Pousar na Lua',f=>f.touch<6],
    ...['hub','lab','solar','dock'].map(id=>['Estação · '+parts[id].name,(_,d)=>d.station.includes(id)])
  ];
  function finish(d){
    const f=d.flight;
    if(!f?.end)return;
    if(f.end==='Módulo em órbita'&&!d.station.includes(f.payload))d.station.push(f.payload);
    d.tests++;d.best=Math.max(d.best,f.peak);
    goals.forEach(([,test],i)=>{if(!d.goals.includes(i)&&test(f,d))d.goals.push(i)});
    d.flight=null;
  }
  return {parts,fresh,kit,assemble,separatorSlot,completeStages,weight,start,step,separate,finish,goals,orbitInfo,gravity,target,R,D,moonR,orbit,mu,clamp,norm,add,dot,unit};
})();
