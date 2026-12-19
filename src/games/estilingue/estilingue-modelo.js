// Unidades de jogo em metros e segundos. O eixo z aponta para a frente.
const EstilingueModelo=(()=>{
  const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
  const planes=[
    ['Dobradura',0],['Brinquedo amarelo',190],['Esportivo',640],
    ['Jato executivo',1950],['Jato de passageiros',4500]
  ];
  const parts=[
    ['left','Asa esquerda',38],['right','Asa direita',38],
    ['fin','Leme vertical',65],['tailL','Cauda esquerda',80],['tailR','Cauda direita',80],
    ['m1','Motor 1 · Esq.',160],['m2','Motor 2 · Dir.',360],
    ['m3','Motor 3 · Esq.',790],['m4','Motor 4 · Dir.',1390]
  ];
  const lengths=[2.85,2.4,2.9,3.6,4.4],spans=[3.7,3.76,4.05,4.56,5.23];
  const seconds=[0,5,9,15,23,34,45,55,65,75,90];
  const tanks=[0,95,260,630,1350,2700,3600,4700,6000,7500,9200];
  const economyPrices=[0,450,1400,3000];
  const economyMax=economyPrices.length-1;
  const endurance=(tank,economy=0)=>seconds[tank]*(10+economy)/10;
  const goals=[30,40,60,75,95,125,165,220,290,380,490,640,810,1050,1300,1600,1950,2300,2700,3100];
  function fresh(){
    return {cash:0,best:0,lastLanding:null,bestLanding:null,flights:0,level:0,body:0,owned:0,hangar:{},kit:{},tank:0,flight:null};
  }
  // O avião em uso fica em kit/tank. Os demais ficam estacionados no hangar.
  function restore(save){
    if(!save)return fresh();
    if(save.hangar)return save;
    const d={...fresh(),...save,kit:{...save.kit}};
    // Na versão anterior só existia um conjunto, sem histórico de instalação.
    // Reembolsa peças que não cabem no modelo ativo pelos preços originais.
    for(const [id,,price] of parts){
      if(id[0]==='m'&&Number(id[1])>d.body&&d.kit[id]){
        delete d.kit[id];d.cash+=price;
      }
    }
    if(!d.body)for(let n=1;n<=d.tank;n++)d.cash+=tanks[n+1];
    d.tank=d.body&&(d.tank||d.kit.m1)?d.tank+1:0;
    return d;
  }
  function preview(d,body){
    if(body===d.body)return d;
    const parked=d.hangar[body]||{kit:{},tank:0};
    return {...d,body,...parked};
  }
  function stats(d){
    const k=d.kit,b=d.body;
    const wings=Number(!!k.left)+Number(!!k.right);
    const tails=Number(!!k.tailL)+Number(!!k.tailR);
    const engines=Math.min(b,['m1','m2','m3','m4'].filter(key=>k[key]).length);
    const imbalance=Number(!!k.left)-Number(!!k.right);
    return {wings,tails,engines,fin:!!k.fin,imbalance,body:b,
      trim:Number(!!k.tailL)-Number(!!k.tailR),
      fuel:engines?endurance(d.tank,k.economy):0,
      fuelFactor:1+(k.economy||0)*.1,
      launch:17.4+b*3.4,reference:14+b*3,
      drag:(.0116-.0013*wings-.00045*tails-(k.fin?.0005:0))/(1+.73*b),
      thrust:engines?(3.7+2.9*engines):0};
  }
  function offer(d,id,n){
    let reason='',price=0;
    if(id==='body'){
      if(!Number.isInteger(n)||!planes[n])return null;
      if(n===d.body)reason='Em uso';
      else if(n>d.owned+1)reason='Compre o anterior';
      price=n>d.owned?planes[n][1]:0;
    }else if(id==='economy'){
      price=economyPrices[(d.kit.economy||0)+1]||0;
      if(!d.body)reason='Planador';
      else if(!d.kit.m1)reason='Instale um motor';
      else if(!price)reason='Eficiência máxima';
    }else if(id==='tank'){
      price=tanks[d.tank+1]||0;
      if(!d.body)reason='Planador';
      else if(!price)reason='Tanque máximo';
    }else{
      const part=parts.find(item=>item[0]===id);
      if(!part)return null;
      price=part[2];
      if(d.kit[id])reason='Instalado';
      else if(id[0]==='m'){
        const num=Number(id[1]);
        if(d.body<num)reason='Use '+planes[num][0];
        else if(num>1&&!d.kit['m'+(num-1)])reason='Falta motor '+(num-1);
        else if(!d.kit[num%2?'left':'right'])reason=num%2?'Falta asa esquerda':'Falta asa direita';
      }
    }
    if(id!=='body')price=Math.ceil(price*[1,1.5,2.4,3.6,5][d.body]);
    if(d.flight)reason='Em voo';
    return {reason,price,ok:!reason&&d.cash>=price};
  }
  function buy(d,id,n){
    const o=offer(d,id,n);
    if(!o?.ok)return false;
    d.cash-=o.price;
    if(id==='body'){
      const next=preview(d,n);
      d.hangar[d.body]={kit:d.kit,tank:d.tank};
      d.body=n;d.owned=Math.max(d.owned,n);
      d.kit=next.kit;d.tank=next.tank;delete d.hangar[n];
    }
    else if(id==='tank')d.tank++;
    else if(id==='economy')d.kit.economy=(d.kit.economy||0)+1;
    else d.kit[id]=true;
    return true;
  }
  function start(d,power,aim){
    const s=stats(d),p=clamp(power,0,1);
    const speed=s.launch*(.12+.88*p);
    const angle=.44+.085*p;
    return {x:0,y:5.1,z:0,h:speed*Math.cos(angle),v:speed*Math.sin(angle),pitch:angle,
      yaw:clamp(aim,-1,1)*.55,rudder:0,slip:0,bank:0,elevator:0,diveTrim:0,time:0,fuel:s.fuel,rings:0,gust:0,landed:false};
  }
  function ring(i,s){
    return {z:65+i*114,x:Math.sin(i*2.3)*22,y:i===0&&!s.body?10.5:17+Math.sin(i*.8)*1.6};
  }
  function step(f,s,steer,dt,elevator=0,rudder=0){
    // Mantém a manobra consistente mesmo quando o celular desenha menos quadros.
    const count=Math.ceil(dt*120);
    for(let i=0;i<count&&!f.landed;i++)advanceFlight(f,s,steer,dt/count,elevator,rudder);
  }
  function advanceFlight(f,s,steer,dt,elevator,rudder){
    f.time+=dt;
    const burn=Math.min(f.fuel,dt);
    f.fuel-=burn;
    if(f.fuel<1e-9)f.fuel=0;
    const g=9.81;
    // Meia etapa de gravidade antes e depois da rotação do vetor velocidade.
    const midV=f.v-g*dt*.5;
    const speed=Math.hypot(f.h,midV),path=Math.atan2(midV,f.h);
    // A eficiência aumenta o tempo de queima sem acrescentar combustível.
    const fuelLoad=f.fuel/s.fuelFactor;
    const mass=1+.0015*Math.min(34,fuelLoad)+.0003*Math.max(0,fuelLoad-34);
    const pressure=(speed/s.reference)**2/mass;
    const air=Math.min(1,pressure);
    const tail=s.tails*.12+(s.fin?.27:0);
    // A asa isolada levanta seu lado. A cauda reduz a oscilação de rolagem.
    const wobble=(Math.sin(f.time*3.8)+.45*Math.sin(f.time*7))*(.12-.03*s.wings);
    const bias=(s.imbalance*.84+s.trim*.16+wobble)*(1-tail);
    const command=clamp(steer,-1,1)*(.11+.31*s.wings+tail*.33);
    const bank=clamp((bias+command)*air,-1.27,1.27);
    f.bank+=(bank-f.bank)*(1-Math.exp(-dt*(3.5+tail*5)));
    const input=s.wings?clamp(elevator,-1,1):0;
    f.elevator=(f.elevator||0)+(input-(f.elevator||0))*(1-Math.exp(-dt*(5+1.8*s.tails)));
    const load=.03+s.wings*.406+s.tails*.026+(s.fin?.012:0);
    const incidence=f.elevator*s.wings*(.41+.075*s.tails);
    // Pressão dinâmica relativa à velocidade de planeio. A resposta continua
    // crescendo acima da velocidade de referência, com limite suave de carga.
    const q=pressure*1.43;
    const excess=Math.max(0,q-1);
    const response=Math.min(1,q)+excess/(1+1.32*excess);
    const slope=Math.sin(path);
    const trim=load*((.77+.016*s.tails)*Math.cos(path)-slope*((slope>0?1.51:.89)+.16*s.tails));
    // A estabilidade longitudinal tende a levantar o nariz após um mergulho
    // rápido. A cauda ajuda a arredondar a trajetória mesmo ao soltar o manche.
    const recovery=clamp(-slope-.15,0,.8)*clamp(q-.74,0,1);
    f.diveTrim??=0;
    const rate=recovery>f.diveTrim?3.2:1.15;
    f.diveTrim+=(recovery-f.diveTrim)*(1-Math.exp(-dt*rate));
    const stability=f.diveTrim*s.wings*(1.27+.19*s.tails);
    const cl=clamp(trim+incidence*(incidence>0?1.26:1)+stability,-1.4,.2+1.4*s.wings);
    // Transição entre planeio e compensação de cruzeiro, inclusive no corte do motor.
    const powered=Math.min(1,f.fuel);
    const cruise=Math.max(powered,clamp((q-2.22)/2.1,0,1));
    const fastTrim=clamp(load*(Math.cos(path)-f.v*(.055+.021*s.tails)),-1.62,1.7*load);
    // Em subida motorizada o manche pede uma razão de subida. A assistência
    // perde força ao soltar o manche e termina com a última fração de combustível.
    const pull=Math.max(0,f.elevator);
    const assist=burn/dt*clamp(pull*5,0,1);
    const stall=(1-assist)*clamp((.52+Math.max(0,incidence)**2*.66-q)*2.5,0,1);
    f.stalled=s.wings>0&&stall>.45;
    const efficiency=1-.83*stall;
    const glideLift=cl*response;
    const cruiseLift=(fastTrim+incidence+stability*.4)*air/mass;
    const naturalLift=g*efficiency*(glideLift+(cruiseLift-glideLift)*cruise);
    // Limita a subida em baixa velocidade para o motor ganhar embalo na saída.
    const climbCapacity=(3.8+1.3*s.engines)*(.48+.26*s.wings)*(.84+.24*tail);
    const climbRate=climbCapacity*pull*Math.min(1,speed/s.reference);
    const requested=g*Math.cos(path)+clamp((climbRate-midV)*1.65,-11,14);
    const climbLift=requested/Math.max(.68,Math.cos(f.bank));
    let lift=naturalLift+(climbLift-naturalLift)*assist;
    // Após o corte, a inércia permite mais alguns metros de subida. Evita
    // que o retorno ao modelo de planeio faça o nariz disparar para cima.
    if(burn>0&&!f.fuel)f.coastingUp=pull>.05&&midV>0;
    if(f.coastingUp&&!burn){
      const coastLimit=g*Math.cos(path)-1.6;
      if(lift<=coastLimit||input<=0)f.coastingUp=false;
      else lift=coastLimit;
    }
    // Em planeio rápido, a resposta do profundor já tem limite de carga.
    // Limita também a frenagem extra ao puxar na saída de um mergulho.
    const pullDrag=3.1*Math.max(0,incidence)**4/(burn?1:Math.max(1,q));
    const pitchDrag=(1-assist)*pullDrag+assist*.32*pull**2;
    const parasitic=s.drag*speed**2*(1-.095*s.wings*(1-cruise)+.32*f.bank**2+cruise*pitchDrag);
    const induced=.48*((1-assist)*(cl*efficiency)**2*response+assist*(lift/g)**2);
    // O manche coordena a curva com o leme. Os pedais corrigem o rumo
    // independentemente da inclinação. Soltar o comando mantém o novo rumo.
    f.rudder??=0;
    const pedal=clamp(rudder+.48*steer,-1,1);
    f.rudder+=(pedal-f.rudder)*(1-Math.exp(-dt*(s.fin?8:5)));
    const authority=(.12+.09*s.wings+(s.fin?.38:0))*air;
    f.slip=f.rudder*authority*.36;
    // Sem motor, o anel só reduz o arrasto parasita por dois segundos.
    // Mesmo dentro da corrente de ar, toda manobra dissipa energia.
    const gust=clamp(f.gust||0,0,2);
    const drag=parasitic*(burn?1:1-.15*gust)+induced+.24*stall*speed+f.slip**2*speed*.32;
    const sideways=lift*Math.sin(f.bank)/Math.max(6,f.h);
    const yawRate=sideways+.1*f.bank+f.rudder*authority;
    f.yaw=clamp(f.yaw+dt*yawRate,-1.23,1.23);
    // A sustentação age na perpendicular e só muda a direção. Sem empuxo,
    // a subida consome velocidade e o arrasto dissipa energia em toda manobra.
    const angle=clamp(path+dt*lift*Math.cos(f.bank)/Math.max(1,speed),-1.56,1.52);
    const next=Math.max(0,speed+(s.thrust*burn-drag*dt)/mass);
    const h=next*Math.cos(angle),v=next*Math.sin(angle)-g*dt*.5;
    f.y+=(f.v+v)*.5*dt;
    const horizontal=(f.h+h)*.5;
    f.h=h;f.v=v;
    const nose=Math.atan2(v,h)+(.12*f.elevator+.038*s.wings)*air;
    f.pitch+=(nose-f.pitch)*(1-Math.exp(-dt*(4.2+tail)));
    const z0=f.z;
    f.gust=Math.max(0,gust-dt);
    const advance=horizontal*(burn?1+.22*f.gust:1)*dt;
    f.z+=advance*Math.cos(f.yaw);
    f.x+=advance*Math.sin(f.yaw);
    if(burn&&!f.fuel)f.glideStart=z0+(f.z-z0)*burn/dt;
    if(f.z>=65){
      const r=ring(Math.floor((f.z-65)/114),s);
      if(z0<r.z&&Math.hypot(f.x-r.x,f.y-r.y)<6.5){
        f.rings++;f.gust=2;
        if(f.fuel>0)f.v+=1.4;
      }
    }
    // Contato do nariz, barriga ou ponta da asa com a água.
    const lowWing=f.bank>0?s.wings>s.imbalance:s.wings>-s.imbalance;
    const wing=lowWing?Math.abs(Math.sin(f.bank))*spans[s.body]-.23:0;
    const bow=Math.max(0,-Math.sin(f.pitch))*lengths[s.body];
    const ground=(f.z<5.8 ? .43 : 0)+Math.max(s.body ? .46 : .16,wing,bow);
    if(f.y<=ground){
      f.impactSpeed=Math.max(0,-v);
      f.y=ground;f.landed=true;
    }
  }
  function marks(d){
    // Os saves antigos guardavam apenas o número inteiro do recorde.
    const best=d.bestLanding||(d.best>0?{z:d.best,x:null}:null);
    return {last:d.lastLanding||null,best};
  }
  function settle(d){
    const f=d.flight;
    if(!f?.landed)return null;
    const prior=marks(d);
    const meters=Math.floor(f.z),record=f.z>(prior.best?.z||0),previous=d.level;
    d.lastLanding={x:f.x,z:f.z};
    if(record)d.bestLanding={...d.lastLanding};
    d.best=Math.max(d.best,meters);
    while(d.level<goals.length&&d.best>=goals[d.level])d.level++;
    const reward=meters+f.rings*30+(d.level-previous)*20;
    d.cash+=reward;d.flights++;d.flight=null;
    const glideMeters=f.glideStart==null?null:Math.floor(f.z-f.glideStart);
    return {meters,glideMeters,record,reward,rings:f.rings,medals:d.level-previous,prior};
  }
  return {fresh,restore,preview,stats,lengths,spans,planes,parts,tanks,seconds,economyMax,endurance,goals,offer,buy,start,step,ring,settle,marks,clamp};
})();
