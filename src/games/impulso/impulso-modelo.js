// Regras de voo arcade. As unidades e os atributos são próprios do jogo.
const ImpulsoModel=(()=>{
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const approach=(a,b,k)=>a+(b-a)*k;
  const parts=[
    ['Corpo','Arrasto',['Atlas','Bico curto','Ogiva','Agulha','Falcão','Lança','Cometa','Sirius','Eclipse','Zênite'],
      [0,2400,4800,7200,11500,13600,15900,18400,21300,24500]],
    ['Aletas','Agilidade',['Fixas','Delta','Duplas','Flecha','Vetoriais','Andorinha','Tesoura','Manta','Dardo','Fênix'],
      [0,1800,3700,6200,9900,11800,13900,16300,19000,22000]],
    ['Motor','Velocidade',['Brasa','Pulso','Vórtice','Íon','Supernova','Quasar','Aurora','Pulsar','Solar','Hipérion'],
      [0,3500,5900,8700,13500,15400,17600,20100,22900,26000]],
    ['Tanque','Autonomia',['Compacto','Estendido','Reserva','Longo','Expedição','Travessia','Oceano','Órbita','Horizonte','Infinito'],
      [0,3100,5400,8300,12800,14800,17000,19500,22300,25400]],
    ['Estrutura','Capacidade',['Leve','Reforçada','Modular','Titânio','Integral','Fibra','Carbono','Grafeno','Cristal','Diamante'],
      [0,3400,5800,8500,12000,14000,16200,18700,21500,24600]]
  ];
  const capacity=[2,5,9,12,16,20,24,28,32,36];
  const speed=[56,65,74,83,92,93,94,95,96,97];
  const turn=[13,24,42,69,105,112,120,129,139,150];
  const fuel=[31,58,103,175,296,316,338,362,388,416];
  const drag=[1,.85,.71,.56,.42,.36,.30,.24,.18,.12];
  const maps=['Serra da Aurora','Dunas de Cobre','Fiorde Azul','Ilhas de Cinza','Vale de Jade',
    'Mar de Quartzo','Passagem Polar','Monte Rubro','Cânion Esmeralda','Atol do Farol',
    'Picos de Vidro','Arco Vulcânico','Floresta Alta','Fenda do Sol','Costa dos Ventos',
    'Lago de Lava','Falésias do Norte','Oásis Dourado','Geleira Celeste','Última Caldeira'];
  const targets=['Reator','Torre de energia','Reservatório','Gerador orbital','Núcleo de plasma'];
  const fresh=()=>({cash:5000,owned:[0,0,0,0,0],fit:[0,0,0,0,0],level:0,unlocked:0,records:[],attempts:0,flight:null});
  const used=fit=>fit[0]+fit[1]+fit[2]+fit[3];
  function stats(fit){
    const [body,fins,motor,tank,frame]=fit;
    return {speed:speed[motor]+Math.min(body,4)*2,turn:turn[fins],fuel:fuel[tank],
      drag:drag[body],capacity:capacity[frame],used:used(fit)};
  }
  function offer(data,index,tier){
    const fit=data.fit.slice();fit[index]=tier;
    const price=tier>data.owned[index]?parts[index][3][tier]:0;
    const st=stats(fit);
    let reason='';
    if(data.flight)reason='Voo em andamento';
    else if(tier>data.owned[index]+1)reason='Compre o nível anterior';
    else if(st.used>st.capacity)reason=index===4?'Remova peças primeiro':'Melhore a estrutura';
    else if(price>data.cash)reason='Saldo insuficiente';
    return {price,fit,st,reason};
  }
  function equip(data,index,tier){
    if(!Number.isInteger(index)||!parts[index]||!Number.isInteger(tier)||tier<0||tier>=parts[index][2].length)return false;
    const o=offer(data,index,tier);
    if(o.reason)return false;
    data.cash-=o.price;data.owned[index]=Math.max(data.owned[index],tier);data.fit=o.fit;
    return true;
  }
  const nightMissions=new Set([3,6,9,12,15,18,20]);
  const isNightMission=level=>nightMissions.has(level+1);
  function world(level,optionalNight=false){
    const length=18100+level*315,theme=level%4,k=level*1.71+.3;
    const width=920+level%3*180;
    const mid=z=>Math.sin(z/(1170-level*12)+k)*(.55*width)*Math.min(1,Math.max(z,0)/1550)+
      Math.sin(z/510+k*2)*(65+level*5)*Math.min(1,Math.max(z,0)/850);
    function ground(x,z){
      const lateral=Math.abs(x-mid(z));
      const m=Math.max(0,lateral-310+60*Math.sin(.004*z+k));
      const hills=.61+.29*Math.sin(z*.003+k+x*.002)+.19*Math.cos(.008*x-.005*z)+.085*Math.sin(x*.027+z*.019);
      const h=Math.sin(z*.008+k)*13+Math.sin(.017*x+z*.013)*6+13;
      return Math.max(-32,(h+(m*.85)*hills+(theme===2?-15:0))*clamp((Math.abs(z)+Math.abs(x)-125)/260,0,1));
    }
    const rings=[],blocks=[];
    const count=15+Math.floor(level/3);
    for(let i=0;i<count;i++){
      const z=900+(length-1800)*i/(count-1);
      const y=150+Math.sin(i*1.21+k)*(36+level*2);
      rings.push({x:mid(z),y,z,r:58-level*.88});
      if(i>0){
        const at=z-420;
        const sign=(i+level)%2?1:-1;
        blocks.push({x:mid(at)+sign*(80+Math.sin(i*3)*72),z:at,y:135+(i*71+level*29)%172,r:34+level*.88});
        if(level>4)blocks.push({x:mid(at)-sign*210,z:at,y:205+(i*17)%135,r:38});
      }
    }
    const target={x:mid(length),y:148+Math.sin(k)*45,z:length,r:68-level*.92,type:level%5};
    return {level,length,theme,width,ground,mid,rings,blocks,target,night:isNightMission(level)||optionalNight};
  }
  const start=fit=>({x:0,y:5.3,z:0,v:0,yaw:0,pitch:Math.PI/2,roll:0,turn:0,tilt:0,elapsed:0,
    fuel:stats(fit).fuel,passed:[],progress:0,launched:false,burning:false});

  // A direção da velocidade é guardada em yaw/pitch e seu módulo em v.
  // A inclinação visual pode atrasar um pouco ao cruzar o topo de uma subida vertical.
  function move(f,st,powered,dt){
    if(!dt)return;
    const authority=powered?1:Math.min(1,f.v/45);
    const yawRate=powered?f.turn:clamp(f.turn*.3,-.44,.44)*authority;
    const pitchRate=powered?f.tilt:clamp(f.tilt*.18,-.075,.075)*authority;
    f.yaw+=dt*yawRate;
    const pitch=clamp(f.pitch+dt*pitchRate,powered?-1.48:-Math.PI/2,Math.PI/2);
    let horizontal,vertical;
    if(powered){
      const response=1-Math.exp(-dt*.55);
      if(Math.abs(f.nosePitch-f.pitch)>.001){
        // Ao religar no topo de uma subida quase vertical, o nariz pode
        // ainda estar para cima embora o foguete já tenha começado a cair.
        const nose=clamp(f.nosePitch+dt*pitchRate,-Math.PI/2,Math.PI/2);
        horizontal=approach(f.v*Math.cos(f.pitch),st.speed*Math.cos(nose),response);
        vertical=approach(f.v*Math.sin(f.pitch),st.speed*Math.sin(nose),response);
        f.v=Math.hypot(horizontal,vertical);
        f.pitch=Math.atan2(vertical,horizontal);
      }else{
        f.v=approach(f.v,st.speed,response);
        f.pitch=pitch;
        horizontal=f.v*Math.cos(pitch);
        vertical=f.v*Math.sin(pitch);
      }
    }else{
      // Conserva o embalo na saída do motor. O arrasto atua nos dois eixos
      // e a gravidade só altera a componente vertical.
      const h0=f.v*Math.cos(pitch),v0=f.v*Math.sin(pitch);
      const drag=.012+.022*st.drag;
      const loss=-Math.expm1(-drag*dt);
      const h1=h0*(1-loss),v1=v0*(1-loss)-9.81*loss/drag;
      horizontal=(h0+h1)*.5;
      vertical=(v0+v1)*.5;
      f.v=Math.hypot(h1,v1);
      f.pitch=Math.atan2(v1,h1);
    }
    f.x+=Math.sin(f.yaw)*horizontal*dt;
    f.z+=Math.cos(f.yaw)*horizontal*dt;
    f.y+=vertical*dt;
    const maxTilt=dt*(powered?3.2:2.1);
    f.nosePitch+=clamp(f.pitch-f.nosePitch,-maxTilt,maxTilt);
  }
  function step(w,f,st,input,dt){
    if(f.end)return;
    const burnTime=input.gas?Math.min(dt,f.fuel):0;
    if(!f.launched&&!burnTime)return;
    f.nosePitch??=f.pitch;
    // Converte uma única vez os voos salvos com o antigo deslocamento de queda.
    if(f.fall){
      const h=f.v*Math.cos(f.pitch),v=f.v*Math.sin(f.pitch)-f.fall;
      f.v=Math.hypot(h,v);f.pitch=Math.atan2(v,h);
      delete f.fall;
    }
    f.launched=true;f.elapsed+=dt;
    f.fuel-=burnTime;
    f.burning=burnTime>0&&f.fuel>0;
    if(f.fuel===0)f.emptyTime=(f.emptyTime||0)+dt-burnTime;
    const turn=st.turn*Math.PI/180;
    const curve=n=>n*(.36+.64*Math.abs(n));
    const response=1-Math.exp(-dt*(5+st.turn*.065));
    f.turn=approach(f.turn,curve(input.x)*turn,response);
    f.tilt=approach(f.tilt,curve(input.y)*turn,response);
    f.roll=approach(f.roll,-input.x*.72,response);
    const oldZ=f.z;
    move(f,st,true,burnTime);
    move(f,st,false,dt-burnTime);
    f.progress=clamp(Math.max(f.progress,f.z/w.length),0,1);
    for(let i=0;i<w.rings.length;i++){
      const ring=w.rings[i];
      if(oldZ<ring.z&&f.z>=ring.z&&Math.hypot(f.x-ring.x,f.y-ring.y)<ring.r&&!f.passed.includes(i))f.passed.push(i);
    }
    const goal=w.target;
    if(Math.hypot(f.x-goal.x,f.y-goal.y,f.z-goal.z)<=goal.r){
      f.progress=1;f.end='hit';
    }else if(f.y<Math.max(w.ground(f.x,f.z),-6)+1.6)f.end='ground';
    else if(f.z< -450||f.z>w.length+400||Math.abs(f.x-w.mid(f.z))>w.width)f.end='edge';
    else for(const b of w.blocks){
      if(f.y<b.y+2&&Math.hypot(f.x-b.x,f.z-b.z)<b.r+1.5){f.end='block';break}
    }
    if(f.end)f.burning=false;
  }
  function settle(data){
    const f=data.flight;
    if(!f?.end)return null;
    const won=f.end==='hit',base=Math.round(f.progress*1000)*10,bonus=won?f.passed.length*500:0;
    data.cash+=base+bonus;
    data.attempts++;
    const rec=data.records[data.level]||{best:0,done:false,rings:0};
    rec.best=Math.max(rec.best,f.progress);
    if(won){
      rec.done=true;rec.rings=Math.max(rec.rings,f.passed.length);
      data.unlocked=Math.max(data.unlocked,Math.min(maps.length-1,data.level+1));
    }
    data.records[data.level]=rec;data.flight=null;
    return {base,bonus,won,f};
  }
  return {parts,stats,offer,equip,world,isNightMission,start,step,settle,maps,targets,fresh,clamp};
})();
