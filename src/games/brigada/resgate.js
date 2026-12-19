const Rescue=(()=>{
  const $=id=>document.getElementById(id);
  const fireKey='brigada_aerea_v1',hikeKey='brigada_trilheiro_v1',modeKey='brigada_missao',tau=Math.PI*2;
  const names=['Serra Verde','Lago Azul','Vale dos Cedros','Pedra Branca','Pico do Sol','Mata Alta','Três Rios','Serra Dourada','Rio Claro','Pinheiral','Monte Azul','Vale do Ipê'];
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
  const heading=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
  const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const offset=(p,yaw,d)=>({x:p.x+Math.sin(yaw)*d,z:p.z+Math.cos(yaw)*d});
  function map(level,rescue=false){
    let seed=(level*93187+73)>>>0;
    const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
    const origin={x:0,z:0},yaw=level*2.4;
    const lake=offset(origin,yaw+1.5,rand()*135);
    const base=offset(origin,yaw+Math.PI,375+rand()*75);
    const fires=[],count=rescue?0:Math.min(7,level+1);
    for(let i=0;i<count;i++){
      const side=(i%2?1:-1)*(Math.floor(i/2)*.48+.26);
      const fire=offset(origin,yaw+side+rand()*.07,294+rand()*114);
      // As fases com sete focos também precisam de uma travessia depois da coleta.
      fires.push(distance(fire,lake)<275?
        {...offset(lake,heading(lake,fire),275),original:fire}:fire);
    }
    const site=rescue?offset(origin,yaw+(rand()-.5)*1.9,339+rand()*99):null;
    const mountains=Array.from({length:36},(_,i)=>({
      ...offset(origin,i*tau/36+rand()*.07,843+rand()*225),
      h:86+rand()*239,r:153+rand()*129
    }));
    const runway=heading(base,lake);
    return {level,name:names[(level-1)%names.length],base,lake,fires,mountains,site,radius:636,lakeRadius:64,
      wind:{x:1.7*Math.cos(yaw),z:1.7*Math.sin(yaw)},runway,approach:offset(base,runway,67)};
  }
  const ground=1.2;
  function initial(m,heli=false){
    return {...m.base,y:ground,yaw:m.runway,heli:!!m.site||heli,phase:'ready',elapsed:0,manual:true,
      mapVersion:2,winch:false,hoist:0,
      engine:false,rpm:0,rotor:0,throttle:0,speed:0,side:0,vy:0,bank:0,pitch:0,
      wind:m.wind,tank:0,out:0,drop:null,intake:false,airborne:false,notice:'',until:0};
  }
  const complete=(m,s)=>m.site?s.hoist>=1:s.out===(1<<m.fires.length)-1;
  const speed=s=>Math.hypot(s.speed,s.side);
  const altitude=s=>Math.max(0,s.y-ground);
  function objective(m,s){
    if(complete(m,s)){
      // A baliza só orienta. É possível entrar na pista pelos dois lados.
      if((!s.heli||m.site)&&!s.finalApproach&&distance(s,m.base)>66)
        return {p:m.approach,name:'Alinhar'};
      return {p:m.base,name:'Base'};
    }
    if(m.site)return {p:m.site,name:'Trilheiro'};
    if(s.tank<1||s.intake)return {p:m.lake,name:'Lago'};
    let p;
    for(const [i,fire] of m.fires.entries()){
      if(!(s.out&(1<<i))&&(!p||distance(s,fire)<distance(s,p)))p=fire;
    }
    return {p,name:'Foco'};
  }
  function notify(s,text){s.notice=text;s.until=s.elapsed+2}
  function ignition(s){
    if(s.engine&&(s.airborne||speed(s)>1)){
      notify(s,'Pare na pista antes de desligar');return;
    }
    s.engine=!s.engine;
    s.throttle=0;
  }
  function velocity(s){
    return {x:s.speed*Math.sin(s.yaw)+s.side*Math.cos(s.yaw),
      z:s.speed*Math.cos(s.yaw)-s.side*Math.sin(s.yaw)};
  }
  // A água sai com a velocidade da aeronave. O alvo nunca corrige a trajetória.
  function trajectory(s){
    const v=velocity(s),y=s.y-.65,vy=s.vy-1;
    const duration=(vy+Math.sqrt(vy*vy+19.62*y))/9.81;
    const wx=(s.wind?.x||0)*.42,wz=(s.wind?.z||0)*.42;
    return {x:s.x,y,z:s.z,vy,vx:v.x,vz:v.z,wx,wz,duration,t:0,
      end:{x:s.x+(v.x+wx*duration)*duration,z:s.z+(v.z+wz*duration)*duration}};
  }
  function release(s){
    if(!s.airborne||s.drop||s.tank<1)return;
    s.intake=s.collecting=false;
    s.drop=trajectory(s);
    s.drop.amount=Math.min(s.tank,50);
    s.tank-=s.drop.amount;
  }
  function inBase(m,s){
    const dx=s.x-m.base.x,dz=s.z-m.base.z;
    return Math.abs(dx*Math.cos(m.runway)-dz*Math.sin(m.runway))<9&&
      Math.abs(dx*Math.sin(m.runway)+dz*Math.cos(m.runway))<42;
  }
  function fillStatus(m,s){
    if(!s.airborne||distance(m.lake,s)>m.lakeRadius-4)return 'Voe sobre o lago';
    if(altitude(s)>6)return 'Desça até 6 m';
    if(altitude(s)<1)return 'Suba até 1 m';
    if(!s.heli&&s.speed<11)return 'Acelere até 40 km/h';
    if(speed(s)>(s.heli?6:16))return s.heli?'Reduza para até 22 km/h':'Reduza para até 57 km/h';
    if(Math.abs(s.vy)>3)return 'Estabilize a altura';
    return '';
  }
  function hoistStatus(m,s){
    if(distance(s,m.site)>10)return 'Entre no círculo laranja';
    if(altitude(s)>12)return 'Desça até 12 m';
    if(altitude(s)<4)return 'Suba até 4 m';
    if(speed(s)>2.8)return 'Reduza para 10 km/h';
    if(Math.abs(s.vy)>2)return 'Estabilize a altura';
    return '';
  }
  function updateWinch(m,s,dt){
    if(!s.winch)return;
    if(hoistStatus(m,s)){
      // Fora da área de resgate, o trilheiro desce e o cabo recolhe se o piloto se afastar.
      s.hoist=Math.max(0,s.hoist-dt*.55);
      if(distance(s,m.site)>20||altitude(s)>19||!s.airborne){
        s.winch=false;s.hoist=0;
        notify(s,'Guincho recolhido. Volte ao círculo');
      }
      return;
    }
    s.hoist=Math.min(1,s.hoist+dt/4);
    if(s.hoist>=1-1e-9){
      s.hoist=1;
      s.winch=false;
      notify(s,'Trilheiro a bordo! Volte à base');
    }
  }
  function fail(s,message){s.phase='failed';s.reason=message;s.collecting=s.intake=false}
  const approach=(v,target,rate,dt)=>v+(target-v)*(1-Math.exp(-rate*dt));
  function step(m,s,dt,c){
    if(s.phase!=='fly')return;
    s.elapsed+=dt;
    if(s.splash&&s.elapsed-s.splash.time>.95)s.splash=null;
    s.rpm=approach(s.rpm,s.engine?1:0,s.heli?1.5:2.4,dt);
    s.rotor+=s.rpm*dt*(s.heli?1:.5+s.throttle*.8);
    const onGround=!s.airborne;
    const weight=1+s.tank*.0015+(m.site&&complete(m,s) ? .055 : 0);
    const power=s.rpm>.7?s.rpm:0;
    s.gear=approach(s.gear??1,s.airborne&&altitude(s)>6?0:1,2.3,dt);
    if(s.heli){
      // Ao girar, projete a inércia nos novos eixos do helicóptero.
      s.turnRate=approach(s.turnRate||0,power*c.yaw*1.6,5,dt);
      const delta=s.turnRate*dt;
      s.yaw+=delta;
      const forward=s.speed*Math.cos(delta)+s.side*Math.sin(delta);
      const sideways=s.side*Math.cos(delta)-s.speed*Math.sin(delta);
      const cyclic=onGround?0:power;
      s.bank=approach(s.bank,c.roll*cyclic*.43,4.1,dt);
      s.pitch=approach(s.pitch,-c.forward*cyclic*.32,4.1,dt);
      const drag=onGround?7:1.24;
      s.speed=approach(forward,-Math.sin(s.pitch)*(s.pitch>0?37:68)/weight,drag,dt);
      s.side=approach(sideways,Math.sin(s.bank)*33/weight,drag+.3,dt);
      // Coletivo centrado compensa o peso em voo pairado.
      const loss=(1-Math.cos(s.bank)*Math.cos(s.pitch))*6;
      const cushion=clamp(1-altitude(s)/3,0,1);
      s.vy=approach(s.vy,power*c.lift*(c.lift<0?6.5:8.2)/weight-loss,3+1.2*cushion,dt);
    }else{
      s.throttle=s.engine?clamp(s.throttle+c.gas*dt*.64,0,1):0;
      const thrust=onGround&&c.brake?0:s.throttle*power;
      const drag=(.011+.0018*s.bank*s.bank)*s.speed*s.speed;
      const brake=onGround?(c.brake?22:13*(1-thrust)):4.6*(1-thrust);
      s.speed=clamp(s.speed+(13*thrust/weight-drag-brake-s.vy*.38)*dt,0,35);
      const airspeed=s.speed/Math.sqrt(weight);
      const lift=clamp((airspeed*airspeed-81)/95,0,1);
      const stall=clamp((10-airspeed)/4,0,1);
      s.bank=approach(s.bank,onGround?0:c.roll*.74,3.65,dt);
      s.rudder=approach(s.rudder||0,c.yaw||0,5,dt);
      // Curva coordenada em escala de jogo. Perder sustentação aumenta a descida.
      const turn=onGround?clamp(c.roll+s.rudder,-1,1)*clamp(s.speed/7,0,1):
        21*Math.tan(s.bank)/Math.max(s.speed,12)+s.rudder*.34;
      s.yaw+=turn*dt;
      const sink=(1-Math.cos(s.bank))*5+stall*8;
      const climb=c.lift*lift*9-sink;
      s.vy=approach(s.vy,climb,3.45,dt);
      const pitch=Math.atan2(s.vy,Math.max(13,s.speed))*.73+c.lift*lift*.075;
      s.pitch=approach(s.pitch,onGround?Math.max(0,pitch):pitch,5,dt);
    }
    s.cameraYaw=s.yaw-angle(s.yaw-(s.cameraYaw??s.yaw))*Math.exp(-dt*6);
    const v=velocity(s);
    s.x+=v.x*dt;s.z+=v.z*dt;s.y+=s.vy*dt;
    if(s.y>101.2){s.y=101.2;s.vy=0}
    if(Math.hypot(s.x,s.z)>m.radius){fail(s,'Você saiu do vale. Vire antes de cruzar a borda do radar.');return}
    if(complete(m,s)&&(!s.heli||m.site)){
      if(distance(s,m.approach)<14||distance(s,m.base)<=66)s.finalApproach=true;
      if(distance(s,m.base)>117)s.finalApproach=false;
    }
    if(distance(s,m.base)<42){
      const dx=s.x-m.base.x,dz=s.z-m.base.z;
      const across=dx*Math.cos(m.runway)-dz*Math.sin(m.runway);
      const along=dx*Math.sin(m.runway)+dz*Math.cos(m.runway);
      const hangar=Math.abs(Math.abs(across)-17)<7&&Math.abs(along-12)<9&&s.y<7;
      const tower=Math.abs(across-15)<4&&Math.abs(along-28)<4&&s.y<15;
      if(hangar||tower){fail(s,'Colisão na base. Alinhe a aeronave à pista antes da descida.');return}
    }
    if(s.y>ground)s.airborne=true;
    else{
      if(!inBase(m,s)){fail(s,'Pouso fora da pista. No lago, mantenha de 1 a 6 m de altura.');return}
      if(s.airborne&&(s.vy< -5.5||speed(s)>(s.heli?7:17))){
        fail(s,'Pouso brusco. Reduza a velocidade e desça com suavidade.');return;
      }
      s.airborne=false;s.y=ground;s.vy=0;
      if(complete(m,s)&&speed(s)<1){s.phase='done';s.engine=false;return}
    }
    if(m.site){
      updateWinch(m,s,dt);
      const near=complete(m,s)?0:clamp(1-distance(s,m.site)/47,0,1);
      s.searchView=approach(s.searchView||0,near,5,dt);
      s.hoistView=approach(s.hoistView||0,s.winch&&!hoistStatus(m,s)?1:0,4,dt);
      return;
    }
    s.collecting=s.intake&&!fillStatus(m,s);
    if(s.collecting){
      s.tank=Math.min(100,s.tank+dt*40);
      if(s.tank===100){s.intake=s.collecting=false;notify(s,'Tanque cheio! Suba e siga o radar')}
    }
    if(s.drop){
      const d=s.drop;
      d.t+=dt;
      if(d.t>=d.duration){
        const before=s.out;
        m.fires.forEach((p,i)=>{
          if(distance(p,d.end)<=14*Math.sqrt(d.amount/50))s.out|=1<<i;
        });
        s.splash={...d.end,time:s.elapsed};
        s.drop=null;
        notify(s,before===s.out?'Fora do foco. Confira a mira no radar':complete(m,s)?'100% apagado! Volte à pista':'Foco apagado!');
      }
    }
  }
  let active=false,m,s,world,playing=false,last=0,frame,savedAt=0;
  const selected=()=>StorageBox.get(modeKey)==='hike'?hikeKey:fireKey;
  const read=()=>StorageBox.get(selected())||{level:1};
  function save(){
    if(!s)return;
    StorageBox.set(m.site?hikeKey:fireKey,{level:m.level,flight:s});savedAt=s.elapsed;
  }
  function summary(){
    const data=read();
    $('rescueInfo').textContent=(selected()===hikeKey?'Resgate ':'Incêndio ')+data.level+' · '+names[(data.level-1)%names.length];
    $('rescuePlay').textContent=data.flight&&data.flight.phase!=='ready'?'Continuar':'Jogar';
  }
  function radar(goal,aim){
    const g=$('rsRadar').getContext('2d');
    g.clearRect(0,0,240,240);g.save();g.translate(120,120);
    function dot(x,y,r,c){
      g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill();
    }
    dot(0,0,117,'#092739d9');g.strokeStyle='#ffffff88';g.lineWidth=3;g.stroke();
    // Transição contínua entre a visão do vale e a aproximação local.
    const zoom=clamp((190-distance(s,goal.p))/100,0,1);
    const scale=110/(m.radius*(1-zoom)+84*zoom);
    const loc=p=>[(p.x-s.x*zoom)*scale,(s.z*zoom-p.z)*scale];
    g.clip();
    g.save();g.strokeStyle='#b5f9f941';g.lineWidth=2;
    for(let i=0;i<36;i++){
      g.beginPath();g.moveTo(0,-115);g.lineTo(0,i%9===0?-103:-110);g.stroke();
      g.rotate(tau/36);
    }
    g.beginPath();g.arc(0,0,59,0,tau);g.stroke();g.restore();
    dot(...loc(m.lake),m.lakeRadius*scale,'#39baf0');
    if(m.site&&!complete(m,s)){
      const [x,y]=loc(m.site);
      dot(x,y,Math.max(10,10*scale),'#ff9f26');
      g.strokeStyle='#ffeec2';g.lineWidth=2;g.stroke();
      g.fillStyle='#59260d';g.fillRect(x-6,y-2,12,4);g.fillRect(x-2,y-6,4,12);
    }
    g.save();g.translate(...loc(m.base));g.rotate(m.runway);
    const half=Math.max(12,42*scale),width=Math.max(4,8*scale);
    g.fillStyle='#fff';g.fillRect(-width,-half,width*2,half*2);
    g.fillStyle='#183140';for(let y=-half+2;y<half-2;y+=7)g.fillRect(-1,y,2,4);
    g.restore();
    if((!s.heli||m.site)&&complete(m,s)){
      g.strokeStyle='#89ffd2';g.lineWidth=2;
      g.beginPath();g.moveTo(...loc(m.base));g.lineTo(...loc(m.approach));g.stroke();
      if(goal.p===m.approach){g.beginPath();g.arc(...loc(m.approach),6,0,tau);g.stroke()}
    }
    m.fires.forEach((p,i)=>{if(!(s.out&(1<<i)))dot(...loc(p),Math.max(7,14*scale),'#ff633b')});
    g.strokeStyle='#ffe477';g.lineWidth=4;g.setLineDash([6,6]);
    g.beginPath();g.moveTo(...loc(s));g.lineTo(...loc(goal.p));g.stroke();
    g.setLineDash([]);
    g.save();
    g.translate(...loc(s));g.rotate(s.yaw);g.fillStyle='#ffdc49';
    g.beginPath();g.moveTo(0,-14);g.lineTo(9,9);g.lineTo(0,5);g.lineTo(-9,9);g.closePath();g.fill();
    g.setLineDash([]);g.strokeStyle='#0c3548';g.lineWidth=2;g.stroke();g.restore();
    if(aim){
      const [x,y]=loc(aim);
      g.strokeStyle='#69f6ff';g.lineWidth=4;g.beginPath();
      g.moveTo(x-10,y);g.lineTo(x+10,y);g.moveTo(x,y-10);g.lineTo(x,y+10);g.stroke();
    }
    g.restore();
  }
  function hud(){
    const goal=objective(m,s),dist=distance(s,goal.p);
    const delta=angle(heading(s,goal.p)-s.yaw);
    const progress=m.site?Math.floor(s.hoist*100):Math.round(100*m.fires.filter((p,i)=>s.out&(1<<i)).length/m.fires.length);
    $('rsFire').textContent=(m.site?'Resgate · ':'Apagado · ')+progress+'%';
    $('rsProgress').style.width=progress+'%';
    if(m.site){
      $('rsTank').textContent=complete(m,s)?'Trilheiro a bordo':s.winch?'Guincho ativo':'Em busca';
      $('rsWater').style.width=(complete(m,s)?100:clamp(100-distance(s,m.site)/distance(m.base,m.site)*100,0,100))+'%';
    }else{
      $('rsTank').textContent='Água · '+Math.floor(s.tank)+'%';
      $('rsWater').style.width=s.tank+'%';
    }
    $('rsEngine').textContent=s.engine?(s.rpm<.95?'Motor '+Math.round(s.rpm*100)+'%':'Motor ligado'):'Ignição';
    $('rsEngine').setAttribute('aria-pressed',String(s.engine));
    if(m.site){
      $('rsAct').disabled=!s.airborne||complete(m,s)||distance(s,m.site)>20||altitude(s)>19;
      $('rsAct').textContent=complete(m,s)?'A bordo':s.winch?'Recolher':'Guincho';
      $('rsAct').setAttribute('aria-pressed',String(s.winch));
    }else $('rsAct').disabled=!s.airborne||s.tank<1||!!s.drop;
    $('rsFill').disabled=!!m.site||!s.engine||s.tank===100||!!s.drop;
    $('rsFill').setAttribute('aria-pressed',String(s.intake));
    $('rsFill').textContent=s.tank===100?'Cheio':s.intake?'Fechar coleta':'Coletar';
    $('rsHeight').textContent='ALT '+altitude(s).toFixed(1)+' m';
    $('rsSpeed').textContent=Math.round(speed(s)*3.6)+' km/h';
    const degrees=(Math.round(s.yaw*360/tau)%360+360)%360;
    $('rsHeading').textContent='RUMO '+String(degrees).padStart(3,'0')+'°';
    $('rsVario').textContent=(s.vy>.05?'↑ ':s.vy<-.05?'↓ ':'↔ ')+Math.abs(s.vy).toFixed(1)+' m/s';
    $('rsVario').classList.toggle('danger',s.vy< -5.5&&altitude(s)<10);
    const arrow=Math.abs(delta)<.15?'↑':delta>0?'↱':'↰';
    $('rsCourse').textContent=arrow+' '+goal.name+' · '+Math.round(dist)+' m';
    $('rsLeftLabel').textContent=s.heli?'Subir / descer':'Potência '+Math.round(100*s.throttle)+'%';
    if(!s.heli)$('rsLeft').firstElementChild.style.top=(86-72*s.throttle)+'%';
    const low=s.heli?'até 22 km/h':'de 40 a 57 km/h';
    const aim=s.tank>=1&&s.airborne&&trajectory(s).end;
    const hit=aim&&m.fires.some((p,i)=>!(s.out&(1<<i))&&distance(p,aim)<=14*Math.sqrt(Math.min(s.tank,50)/50));
    $('rsTip').hidden=!!(s.winch&&s.hoistView>.45&&!hoistStatus(m,s)&&s.elapsed>=s.until);
    $('rsTip').textContent=s.elapsed<s.until?s.notice:
      !s.engine?'Toque em Ignição para ligar o motor':
      s.rpm<.7?'Ligando motor…':
      !s.airborne?complete(m,s)?'Freie na pista até parar':s.heli?'Suba com o manche esquerdo':
        s.speed<12?'Acelere na manete esquerda':pullUp?'Puxe o manche direito para decolar':'Empurre o manche direito para decolar':
      Math.hypot(s.x,s.z)>m.radius-82?'Limite do vale! Vire para o centro':
      s.drop?'Água em queda':
      s.vy< -5.5&&altitude(s)<10?'Descida rápida! Suavize o pouso':
      goal.p===m.approach?(s.heli?'Voe a 18 m até o círculo verde':'Siga o círculo verde e alinhe com a pista'):
      s.heli&&complete(m,s)&&dist>19&&dist<80?'Passe a torre antes de descer na pista':
      complete(m,s)?(s.heli?(dist>90?'Volte à base pelo radar':'Pouse na pista abaixo de 25 km/h'):'Pouse abaixo de 60 km/h e freie'):
      m.site?(dist>70?'Siga o radar até a fumaça laranja':
        dist>10?'Pare no círculo laranja entre 4 e 12 m':
        hoistStatus(m,s)||(s.winch?'Mantenha o voo pairado por 4 s':'Toque em Guincho e mantenha a posição')):
      !s.heli&&s.speed<10?'Pouca sustentação! Acelere':
      s.intake?(fillStatus(m,s)||'Coletando água…'):
      s.tank<1?'Coletar no lago · 1 a 6 m · '+low:
      hit?'Na mira! Solte a água':'Mire a cruz azul do radar no fogo';
    radar(goal,aim);
  }
  let pullUp=StorageBox.get('brigada_pitch')!==false;
  const axesKey='brigada_toque',axes={},sliders=[];
  const previous=StorageBox.get(axesKey);
  for(const [id,name] of [['pitch','Subir e descer'],['roll','Curvas'],['yaw','Leme']]){
    const label=document.createElement('label'),bar=document.createElement('input'),value=document.createElement('output');
    label.textContent=name;
    bar.type='range';bar.min=50;bar.max=180;bar.step=5;
    bar.id='rsAxis_'+id;label.htmlFor=bar.id;
    function set(percent){
      bar.value=percent;axes[id]=Number(bar.value);
      value.textContent=bar.value+'%';
    }
    set(Number.isFinite(previous?.[id])?previous[id]:100);
    bar.oninput=()=>{set(bar.value);StorageBox.set(axesKey,axes)};
    label.append(value,bar);$('rsAxes').append(label);sliders.push(set);
  }
  function settings(show){
    $('rsBriefing').hidden=$('rsMode').hidden=show;
    $('rsSettings').hidden=!show;
    $('rsSettings').parentElement.scrollTop=0;
    $('rsPull').checked=pullUp;
  }
  $('rsTune').onclick=()=>settings(true);
  $('rsBack').onclick=()=>settings(false);
  $('rsDefault').onclick=()=>{
    sliders.forEach(set=>set(100));StorageBox.set(axesKey,axes);
    pullUp=true;StorageBox.set('brigada_pitch',true);
    $('rsPull').checked=true;
    updateBriefing();
  };
  $('rsPull').onchange=e=>{
    pullUp=e.target.checked;
    StorageBox.set('brigada_pitch',pullUp);
    updateBriefing();
  };
  function updateBriefing(){
    const ready=s.phase==='ready',done=s.phase==='done',failed=s.phase==='failed';
    $('rsFireMode').setAttribute('aria-pressed',String(!m.site));
    $('rsHikeMode').setAttribute('aria-pressed',String(!!m.site));
    $('rsFleet').hidden=!ready||!!m.site;
    $('rsReset').hidden=ready||done;
    $('rsPlane').setAttribute('aria-pressed',String(!s.heli));
    $('rsHeli').setAttribute('aria-pressed',String(s.heli));
    $('rsTitle').textContent=ready?(m.site?'Busca de helicóptero':'Escolha a aeronave'):done?'Missão cumprida!':failed?'Voo interrompido':'Missão em pausa';
    $('rsTune').hidden=done||s.heli;
    $('rsKeys').hidden=done||failed;
    $('rsKeys').textContent='I liga · P pausa · '+(s.heli?'W/S altura · A/D giro · Setas movimento':
      'W/S potência · Setas manche · A/D leme · B freio')+(m.site?' · Espaço guincho':' · C coleta · Espaço solta água');
    const help=s.heli?'Esquerda controla altura e giro. Direita move para frente, para trás e para os lados.':
      'Acelere à esquerda. Aos 43 km/h, '+(pullUp?'puxe':'empurre')+' o manche direito para subir.';
    $('rsHelp').textContent=done?(m.site?'O trilheiro chegou em segurança à base.':'Incêndio controlado e pouso concluído.'):failed?s.reason:
      m.site?(complete(m,s)?'Trilheiro a bordo. Volte à base e pouse na pista.':
        'Siga a fumaça laranja. No círculo, paire entre 4 e 12 m a até 10 km/h. Acione o guincho por 4 s e volte à base.') :
      help+' No lago, acione Coletar entre 1 e 6 m, '+(s.heli?'até 22 km/h.':'a 40–57 km/h (faixa azul).');
    $('rsGo').textContent=ready?'Ir à pista':done?'Próxima fase':failed?
      (complete(m,s)?'Tentar pouso novamente':'Voltar à pista'):'Retomar';
  }
  function panel(){
    playing=false;clearControls();cancelAnimationFrame(frame);
    $('rsHud').hidden=true;$('rsPanel').hidden=false;$('rsPause').hidden=true;
    settings(false);
    updateBriefing();
    draw();
  }
  const left={x:0,y:0},right={x:0,y:0},keys=new Set();
  function position(el,x,y){
    el.firstElementChild.style.left=(50+32*x)+'%';
    el.firstElementChild.style.top=(50-32*y)+'%';
  }
  function clearControls(){
    keys.clear();
    for(const [id,p] of [['rsLeft',left],['rsRight',right]]){
      p.pointer=null;p.x=p.y=0;position($(id),0,0);
    }
  }
  function bindPad(id,p){
    const el=$(id);
    function move(e){
      if(e.pointerId!==p.pointer||!playing)return;
      const r=el.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=.5-(e.clientY-r.top)/r.height;
      // Curva de resposta do toque. O centro e o curso máximo permanecem fixos.
      const axis=(a,id)=>Math.sign(a)*Math.pow(clamp((Math.abs(a)-.035)/.325,0,1),
        s.heli?1.35:135/axes[id]);
      if(p===left&&!s.heli){
        p.x=axis(x-p.origin,'yaw');
        const power=clamp(.5+y/.72,0,1);
        // Encaixe na potência de aproximação. A velocidade ainda depende da inércia.
        s.throttle=Math.abs(power-.38)<.068 ? .38 : power;
        return;
      }
      const ax=axis(x,'roll'),ay=axis(y,'pitch'),radius=Math.max(1,Math.hypot(ax,ay));
      p.x=ax/radius;p.y=ay/radius;
    }
    el.onpointerdown=e=>{
      if(p.pointer!=null||!playing||!s.engine)return;
      const r=el.getBoundingClientRect();
      p.origin=(e.clientX-r.left)/r.width-.5;
      el.setPointerCapture(e.pointerId);p.pointer=e.pointerId;move(e);
    };
    el.onpointermove=move;
    el.onlostpointercapture=el.onpointerup=el.onpointercancel=e=>{
      if(e.pointerId!==p.pointer)return;
      p.pointer=null;p.x=p.y=0;
    };
  }
  bindPad('rsLeft',left);bindPad('rsRight',right);
  function controls(){
    const axis=(p,plus,minus)=>clamp(p+Number(keys.has(plus))-Number(keys.has(minus)),-1,1);
    const forward=axis(right.y,'ArrowUp','ArrowDown'),roll=axis(right.x,'ArrowRight','ArrowLeft');
    const yaw=axis(left.x,'KeyD','KeyA'),gas=axis(left.y,'KeyW','KeyS');
    position($('rsRight'),roll,forward);
    if(s.heli)position($('rsLeft'),yaw,gas);
    else $('rsLeft').firstElementChild.style.left=(50+19*yaw)+'%';
    return {forward,roll,yaw,gas,lift:s.heli?gas:pullUp?-forward:forward,
      brake:keys.has('KeyB')||(left.pointer!=null&&s.throttle===0)};
  }
  function draw(){
    if(!active)return;
    world(m,s);
    if(playing)hud();
  }
  function loop(t){
    if(!playing||!active)return;
    let dt=Math.min(.1,(t-last)/1000);last=t;
    const input=controls();
    while(dt>0){const d=Math.min(1/60,dt);step(m,s,d,input);dt-=d}
    if(s.phase==='done'||s.phase==='failed'){save();panel();return}
    if(s.elapsed-savedAt>=1)save();
    draw();frame=requestAnimationFrame(loop);
  }
  function start(){
    if(s.phase==='done'){setup(m.level+1,null,s.heli);save();return}
    if(s.phase==='failed'){
      const out=s.out,onboard=m.site&&complete(m,s);
      s=initial(m,s.heli);s.out=out;
      if(onboard)s.hoist=1;
      // Após apagar o último foco, a nova tentativa ainda exige um pouso.
      if(complete(m,s)){
        Object.assign(s,offset(m.base,m.runway,91),{y:ground+12,yaw:m.runway+Math.PI,
          engine:true,rpm:1,airborne:true,gear:0,speed:s.heli?0:14,throttle:s.heli?0:.38});
      }
      savedAt=0;
    }
    s.phase='fly';
    settings(false);
    $('rsFill').hidden=$('rsFill').disabled=!!m.site;
    $('rsAct').textContent=m.site?'Guincho':'Soltar água';
    $('rsAct').removeAttribute('aria-pressed');
    $('rsRadar').setAttribute('aria-label',m.site?'Radar da base e do trilheiro':'Radar da base, lago e focos');
    $('rsLeft').classList.toggle('lever',!s.heli);
    $('rsLeftHint').textContent=s.heli?'← Girar →':'← Leme →';
    $('rsRightLabel').textContent=s.heli?'Frente / ré':pullUp?'↓ Subir · ↑ Descer':'↑ Subir · ↓ Descer';
    $('rsRightHint').textContent=s.heli?'← Lateral →':'← Virar →';
    $('rsPanel').hidden=true;$('rsPause').hidden=false;$('rsHud').hidden=false;
    playing=true;last=performance.now();save();frame=requestAnimationFrame(loop);
  }
  function setup(level,flight,heli){
    m=map(level,selected()===hikeKey);
    s=flight?.manual?flight:initial(m,flight?.heli??heli);
    if(flight&&!flight.manual){
      s.out=flight.out||0;
      if(flight.phase==='done')s.phase='done';
      else if(flight.phase!=='ready'){
        s.phase='fly';s.engine=true;s.rpm=1;s.tank=(flight.tank||0)*50;
        if(flight.drop)s.tank=Math.min(100,s.tank+50);
        if(flight.phase==='fly'){
          Object.assign(s,{x:flight.x,z:flight.z,y:flight.y,yaw:flight.yaw,airborne:true,
            throttle:s.heli?0:.62,speed:s.heli?0:19});
        }
      }
    }
    if(flight&&!flight.mapVersion){
      // Em voos antigos preserve a posição relativa junto da pista, do lago ou de um foco.
      let dx=s.x*2,dz=s.z*2,closest=46;
      for(const p of [m.base,m.lake,...m.fires]){
        const old=p.original||p;
        const d=Math.hypot(s.x-old.x/3,s.z-old.z/3);
        if(d<closest){
          closest=d;dx=p.x-old.x/3;dz=p.z-old.z/3;
        }
      }
      if(flight.manual||flight.phase==='fly'){
        for(const p of [s,s.drop,s.drop?.end,s.splash])if(p){p.x+=dx;p.z+=dz}
      }
      s.mapVersion=2;
    }
    s.wind=m.wind;
    savedAt=s.elapsed;
    $('rsMap').textContent=level+' · '+m.name;
    panel();
  }
  function open(){
    active=true;
    if(!world)world=createRescueScene($('rsView'));
    const data=read();setup(data.level,data.flight);
  }
  function close(){
    if(!active)return;
    save();active=playing=false;clearControls();cancelAnimationFrame(frame);
  }
  function pause(){if(playing){save();panel()}}
  function changeMode(mode){
    if(!!m.site===(mode==='hike'))return;
    save();
    StorageBox.set(modeKey,mode);
    const data=read();setup(data.level,data.flight);
  }
  $('rsFireMode').onclick=()=>changeMode('fire');
  $('rsHikeMode').onclick=()=>changeMode('hike');
  $('rsPause').onclick=pause;
  $('rsReset').onclick=()=>{setup(m.level,initial(m,s.heli));save()};
  $('rsGo').onclick=start;
  $('rsPlane').onclick=()=>{s.heli=false;panel()};
  $('rsHeli').onclick=()=>{s.heli=true;panel()};
  $('rsEngine').onclick=()=>{if(playing){ignition(s);save();hud()}};
  $('rsFill').onclick=()=>{if(playing&&!m.site){s.intake=!s.intake;s.until=0;save();hud()}};
  $('rsAct').onclick=()=>{
    if(!playing)return;
    if(m.site){
      if(complete(m,s)||!s.airborne)return;
      s.winch=!s.winch;
      if(!s.winch)s.hoist=0;
      s.until=0;
    }else release(s);
    save();hud();
  };
  window.addEventListener('keydown',e=>{
    if(!active||e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.code==='KeyP'&&s.phase==='fly'&&$('rsSettings').hidden){
      e.preventDefault();
      if(!e.repeat){if(playing)pause();else start()}
      return;
    }
    if(!playing)return;
    keys.add(e.code);
    const action={Space:'rsAct',KeyI:'rsEngine',KeyC:'rsFill'}[e.code];
    if(action||e.code.startsWith('Arrow'))e.preventDefault();
    if(action&&!e.repeat)$(action).click();
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('blur',pause);
  window.addEventListener('resize',()=>{if(active&&!playing)draw()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  return {open,close,summary};
})();
