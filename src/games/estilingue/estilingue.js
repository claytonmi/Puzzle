const Estilingue=(()=>{
  const $=name=>document.getElementById('es'+name),M=EstilingueModelo,key='clube_estilingue_v1';
  const data=M.restore(StorageBox.get(key)),pc=matchMedia('(hover:hover) and (pointer:fine)');
  const view={mode:'off',power:0,aim:0,angle:-.95,impact:0};
  let renderer,active=false,frame,last,checkpoint=0,token=0,flightStats,preview,model=0,tab=0;
  let pull=null,rotate=null,release=0,initialPower=0,noticeUntil=0,notice='';
  const keys=new Set(),stick=$('Stick'),knob=$('Knob');
  const pedals=[$('YawLeft'),$('YawRight')],pedalPointers=[null,null];
  let pointer=null,turn=0,rise=0;
  const money=v=>'US$ '+v.toLocaleString('pt-BR');
  const metersFormat=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:1});
  const markText=point=>metersFormat.format(Math.floor(point.z*10)/10)+' m';
  function set(id,s){const el=$(id);if(el.textContent!==s)el.textContent=s}
  function showMarks(f){
    const {last,best}=M.marks(data),suffix=f?'Mark':'Ready';
    const combined=last&&best&&last.z===best.z&&last.x===best.x;
    const label=point=>markText(point)+(f&&f.z>point.z?' ✓':'');
    if(f)$('Marks').hidden=!last&&!best;
    set('Last'+suffix,last&&!combined?'Último '+label(last):'');
    set('Best'+suffix,(combined?'Último e recorde ':'Recorde ')+(best?label(best):'0 m'));
  }
  function save(){StorageBox.set(key,data);checkpoint=performance.now()}
  function summary(){
    document.getElementById('slingInfo').textContent=data.best+' m · '+data.level+'/20 metas';
    document.getElementById('slingPlay').textContent=data.flight?'Retomar':'Jogar';
  }
  let audio;
  function sound(start,end,time,volume=.055,type='sine'){
    if(!window.AudioContext)return;
    audio??=new AudioContext();
    if(audio.state==='suspended')audio.resume().catch(()=>{});
    const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
    osc.type=type;osc.frequency.setValueAtTime(start,t);osc.frequency.exponentialRampToValueAtTime(end,t+time);
    gain.gain.setValueAtTime(volume,t);gain.gain.exponentialRampToValueAtTime(.0001,t+time);
    osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(t+time);
  }
  function enter(mode){
    cancelAnimationFrame(frame);
    if(mode!=='release'&&!(mode==='fly'&&view.mode==='release'))keys.clear();
    resetStick();pull=rotate=null;
    view.mode=mode;
    $('Bench').hidden=mode!=='shop';
    $('Ready').hidden=mode!=='ready';
    $('Fly').hidden=$('Pause').hidden=mode!=='fly';
    $('Dialog').hidden=mode!=='dialog';
    $('Goal').hidden=mode==='shop';
    set('Cash',money(data.cash));
    last=performance.now();
    if(active&&mode!=='dialog')frame=requestAnimationFrame(loop);
  }
  function goal(distance){
    let step=data.level;
    while(step<M.goals.length&&distance>=M.goals[step])step++;
    const target=M.goals[step]||Math.max(data.best,Math.floor(distance),1);
    set('Stage',step===20?'Voo livre':'Meta '+(step+1)+'/20');
    set('Target',target+' m');
    $('Progress').style.width=Math.min(100,100*distance/target)+'%';
  }
  function guide(){
    const drawing=!!pull;
    $('Ready').classList.toggle('drawing',drawing);
    set('Prompt',drawing?'Força '+Math.round(view.power*100)+'% · '+Math.round(view.aim*32)+'°':'Puxe para trás e solte');
    $('Scale').hidden=!drawing;
    set('Help',drawing?(view.power<.12?'Puxe mais para baixo':'Solte para lançar'):
      pc.matches?'Arraste com o mouse ou segure Espaço · A / D viram':'Arraste o avião para baixo e para os lados');
    $('Power').style.width=view.power*100+'%';
  }
  function ready(){
    Object.assign(view,{power:0,aim:0,impact:0});
    enter('ready');goal(data.best);
    showMarks();guide();
  }
  function dialog(tag,title,text,buttons){
    enter('dialog');set('Tag',tag);set('Title',title);set('Text',text);
    $('Actions').replaceChildren();
    for(const [label,action] of buttons){
      const b=document.createElement('button');b.textContent=label;b.onclick=action;
      if(!$('Actions').childElementCount)b.className='esGold';
      $('Actions').append(b);
    }
  }
  function home(){document.querySelector('#esBar [data-home]').click()}
  function resume(){
    flightStats=M.stats(data);view.impact=0;noticeUntil=0;
    stick.classList.toggle('noWings',!flightStats.wings);
    stick.setAttribute('aria-label',flightStats.wings?'Manche para virar, subir e descer':'Manche para virar. Instale uma asa para subir e descer.');
    enter('fly');hud();
  }
  function finish(){
    const result=M.settle(data);if(!result)return;
    save();sound(310,74,.4,.065,'triangle');
    const {record,meters,rings,medals,reward,prior}=result;
    const lines=['Distância +'+money(meters)];
    if(result.glideMeters!=null)lines.unshift(result.glideMeters+' m em planeio após o fim do combustível');
    if(prior.last)lines.unshift('Voo anterior '+markText(prior.last)+(data.lastLanding.z>prior.last.z?' · Superado!':''));
    if(rings)lines.push('Anéis +'+money(rings*30));
    if(medals)lines.push('Metas +'+money(medals*20));
    lines.push('Total +'+money(reward)+' · Saldo '+money(data.cash));
    if(!data.kit.left&&!data.kit.right&&M.offer(data,'left').ok)lines.push('Já dá para instalar a primeira asa!');
    dialog(record?'Novo recorde':'Fim do voo',markText(data.lastLanding),lines.join('\n'),[['Lançar de novo',ready],['Oficina',shop]]);
  }
  function pause(){
    if(view.mode!=='fly')return;
    if(data.flight.landed){finish();return}
    save();
    dialog('Voo de Estilingue','Voo em pausa','Use o manche, WASD ou as setas. Os pedais de guinada ou Q/E mudam o rumo sem inclinar as asas. Instale o leme para uma resposta mais rápida.\n\nCom asas, faça um mergulho curto e mova o manche para cima. Solte quando a seta em m/s indicar subida.\n\nA linha coral marca o último voo e a dourada, o recorde de todos os aviões.',[['Retomar',resume],['Clube',home]]);
  }
  $('Pause').onclick=pause;
  function launch(){
    if(view.mode!=='ready'||!pull)return;
    if(view.power<.12){ready();return}
    initialPower=view.power;release=0;
    sound(190,850,.28,.07,'triangle');enter('release');
  }
  function draw(e){
    if(!pull||e.pointerId!==pull.id)return;
    const delta=e.clientY-pull.y;
    view.power=M.clamp(delta/(innerHeight*.3),0,1);
    view.aim=M.clamp((pull.x-e.clientX)/(innerHeight*.36),-1,1);
    guide();
  }
  const canvas=$('Canvas');
  canvas.onpointerdown=e=>{
    if(!active||e.button!==0)return;
    if(view.mode==='ready'&&!pull){
      pull={id:e.pointerId,x:e.clientX,y:e.clientY};guide();
    }else if(view.mode==='shop'&&!rotate)rotate={id:e.pointerId,x:e.clientX};
    else return;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    draw(e);
    if(rotate?.id===e.pointerId){view.angle+=(e.clientX-rotate.x)*.015;rotate.x=e.clientX}
  };
  canvas.onpointerup=e=>{
    if(pull?.id===e.pointerId){draw(e);launch()}
    if(rotate?.id===e.pointerId)rotate=null;
  };
  canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(pull?.id===e.pointerId)ready();
    if(rotate?.id===e.pointerId)rotate=null;
  };
  function resetStick(){
    pedals.forEach((button,i)=>{
      const id=pedalPointers[i];
      pedalPointers[i]=null;
      if(id!==null&&button.hasPointerCapture(id))button.releasePointerCapture(id);
      button.classList.remove('active');
    });
    centerStick();
  }
  function centerStick(){
    const id=pointer;
    pointer=null;turn=rise=0;
    if(id!==null&&stick.hasPointerCapture(id))stick.releasePointerCapture(id);
    stick.classList.remove('moving');
    knob.style.transform='none';
  }
  // Uma pequena folga em cada eixo evita subir sem querer durante uma curva.
  function axis(value){
    return Math.sign(value)*Math.max(0,(Math.abs(value)-.1)/.9);
  }
  function moveStick(e){
    if(e.pointerId!==pointer)return;
    const rect=stick.getBoundingClientRect();
    const dx=e.clientX-rect.left-rect.width/2;
    const dy=flightStats.wings?rect.top+rect.height/2-e.clientY:0;
    const radius=Math.max(rect.width*.3,Math.hypot(dx,dy));
    turn=axis(dx/radius);rise=axis(dy/radius);
    knob.style.transform='translate('+(75*dx/radius)+'%,'+(-75*dy/radius)+'%)';
  }
  stick.onpointerdown=e=>{
    if(view.mode!=='fly'||e.button!==0||pointer!==null)return;
    pointer=e.pointerId;stick.setPointerCapture(pointer);
    stick.classList.add('moving');moveStick(e);
  };
  stick.onpointermove=moveStick;
  stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{
    if(e.pointerId===pointer)centerStick();
  };
  pedals.forEach((button,i)=>{
    button.onpointerdown=e=>{
      if(view.mode!=='fly'||e.button!==0||pedalPointers[i]!==null)return;
      button.setPointerCapture(e.pointerId);pedalPointers[i]=e.pointerId;
    };
    button.onpointerup=button.onpointercancel=button.onlostpointercapture=e=>{
      if(e.pointerId===pedalPointers[i])pedalPointers[i]=null;
    };
  });
  function rudder(){
    const left=pedalPointers[0]!==null||keys.has('KeyQ');
    const right=pedalPointers[1]!==null||keys.has('KeyE');
    pedals[0].classList.toggle('active',left);
    pedals[1].classList.toggle('active',right);
    return Number(right)-Number(left);
  }
  const held=(id,key)=>Number(keys.has(key)||keys.has('Arrow'+id));
  const steer=()=>held('Right','KeyD')-held('Left','KeyA');
  window.addEventListener('keydown',e=>{
    if(!active||!['ready','release','fly'].includes(view.mode)||e.altKey||e.ctrlKey||e.metaKey)return;
    if(!['Space','KeyA','KeyD','KeyW','KeyS','KeyQ','KeyE','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyP'].includes(e.code))return;
    e.preventDefault();if(e.repeat)return;
    if(e.code==='KeyP'){pause();return}
    if(view.mode==='ready'&&e.code==='Space'&&!pull)pull={id:'keyboard'};
    keys.add(e.code);
  });
  window.addEventListener('keyup',e=>{
    keys.delete(e.code);
    if(e.code==='Space'&&pull?.id==='keyboard')launch();
  });
  function shop(){
    if(data.flight)return;
    tab=0;model=data.body;view.angle=2.24;enter('shop');refresh();
  }
  $('Shop').onclick=shop;$('Back').onclick=ready;
  $('Prev').onclick=()=>{model=(model+M.planes.length-1)%M.planes.length;refresh()};
  $('Next').onclick=()=>{model=(model+1)%M.planes.length;refresh()};
  [...$('Tabs').children].forEach((b,i)=>b.onclick=()=>{tab=i;refresh()});
  function purchase(id){
    if(M.buy(data,id,model)){save();sound(480,1170,.24);refresh()}
  }
  $('Body').onclick=()=>purchase('body');
  function refresh(){
    preview=M.preview(data,model);
    const spec=M.stats(preview),offer=M.offer(data,'body',model);
    set('Cash',money(data.cash));set('Name',M.planes[model][0]);
    set('ModelNo',(model===data.body?'Em uso':'Prévia')+' · '+(model+1)+'/5');
    set('Stats',model>data.owned?'Só fuselagem · peças à parte':!Object.keys(preview.kit).length&&!preview.tank?'Só fuselagem':
      spec.wings+'/2 asas · '+(spec.tails+Number(spec.fin))+'/3 cauda'+(model?' · '+spec.engines+'/'+model+' motor'+(model>1?'es':''):''));
    $('Body').disabled=!offer.ok;
    set('Body',offer.reason||(offer.price?'Comprar · '+money(offer.price):'Usar avião'));
    [...$('Tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(tab===i)));
    $('List').replaceChildren();
    const tank=preview.tank,maxTank=M.seconds.length-1,eco=preview.kit.economy||0;
    const duration=(level,efficiency)=>metersFormat.format(M.endurance(level,efficiency))+' s';
    const rows=tab===0?M.parts.slice(0,5):!model?[]:tab===1?M.parts.slice(5,5+model):[
      ['tank',tank?'Tanque · '+tank+'/'+maxTank:'Instalar tanque'],
      ['economy','Eficiência do motor · '+eco+'/'+M.economyMax]
    ];
    for(const [id,label] of rows){
      const o=M.offer(preview,id),b=document.createElement('button'),title=document.createElement('span'),value=document.createElement('b');
      title.textContent=model===1&&id==='m1'?'Motor frontal':label;value.textContent=o.reason||money(o.price);
      b.disabled=!o.ok||model!==data.body;b.classList.toggle('bought',id==='economy'?eco===M.economyMax:!!preview.kit[id]);
      if(tab===2){
        const detail=document.createElement('small');
        detail.textContent=id==='tank'?duration(tank,eco)+(tank<maxTank?' → '+duration(tank+1,eco):''):
          tank?duration(tank,eco)+(eco<M.economyMax?' → '+duration(tank,eco+1):''):
          '+10% de autonomia por nível';
        title.append(detail);
      }
      b.append(title,value);b.onclick=()=>purchase(id);$('List').append(b);
    }
    if(tab){
      const p=document.createElement('p');
      p.textContent=model>data.owned?'A compra inclui só a fuselagem. Cada avião tem suas próprias peças.':
        model!==data.body?'Selecione este avião para alterar suas peças.':
        !model?'A dobradura é um planador sem motor nem tanque.':
        tab===1?'Instale a asa correspondente e um tanque para voar com motor.':
        !spec.engines?'Instale um motor para usar o combustível.':
        'Eficiência aumenta a autonomia sem adicionar peso. O tanque é reabastecido a cada lançamento.';
      $('List').append(p);
    }
  }
  function hud(){
    const f=data.flight;
    set('Distance',Math.floor(f.z)+' m');set('Altitude',metersFormat.format(f.y)+' m de altura');
    const vertical=f.landed?0:f.v,dir=vertical>.15?'up':vertical<-.15?'down':'level';
    if($('Vertical').dataset.dir!==dir)$('Vertical').dataset.dir=dir;
    set('Vertical',(dir==='up'?'↑ ':dir==='down'?'↓ ':'→ ')+metersFormat.format(Math.abs(vertical))+' m/s');
    set('Speed',Math.round(Math.hypot(f.h,f.v)*3.6)+' km/h');
    const heading=Math.round(f.yaw*180/Math.PI);
    set('Course',(heading<0?'← ':heading>0?'→ ':'')+Math.abs(heading)+'°');
    set('Fuel',!flightStats.engines?'Sem motor':!data.tank?'Sem tanque':f.fuel?'Tanque '+Math.ceil(f.fuel)+' s':'0 s · Planeio');
    showMarks(f);
    const hint=flightStats.wings?(pc.matches?'Use o manche, WASD ou as setas':'Arraste o manche para virar, subir e descer'):'Instale uma asa para subir e descer';
    set('Notice',f.stalled?'Estol · baixe o nariz':performance.now()<noticeUntil?notice:f.time<1.4?hint:'');
    goal(f.z);
  }
  function loop(now){
    if(!active||view.mode==='dialog')return;
    const dt=M.clamp((now-last)/1000,0,.12);last=now;
    if(innerWidth<=innerHeight){
      if(view.mode==='fly'){pause();return}
      frame=requestAnimationFrame(loop);return;
    }
    if(view.mode==='shop'&&!rotate)view.angle+=dt*.19;
    if(view.mode==='ready'&&pull?.id==='keyboard'){
      view.power=Math.min(1,view.power+dt*1.25);
      view.aim=M.clamp(view.aim+steer()*dt*1.42,-1,1);guide();
    }
    if(view.mode==='release'){
      release+=dt;
      view.power=initialPower*Math.cos(Math.min(1,release/.18)*Math.PI/2);
      if(release>=.18){
        data.flight=M.start(data,initialPower,view.aim);save();resume();return;
      }
    }
    if(view.mode==='fly'){
      const f=data.flight,input=pointer===null?steer():turn,rings=f.rings,z0=f.z;
      const hadFuel=f.fuel>0;
      const pitch=pointer!==null?rise:flightStats.wings?held('Up','KeyW')-held('Down','KeyS'):0;
      M.step(f,flightStats,input,dt,pitch,rudder());
      if(M.goals.some((g,i)=>i>=data.level&&z0<g&&f.z>=g)){
        notice='Meta atingida · +US$ 20';noticeUntil=now+960;sound(590,940,.3);
      }
      if(f.rings!==rings){notice=(f.fuel?'Impulso':'Menos arrasto')+' · +US$ 30';noticeUntil=now+1050;sound(740,1390,.22)}
      const {last:prior,best}=M.marks(data);
      const passed=mark=>mark&&z0<=mark.z&&f.z>mark.z;
      if(passed(prior)||passed(best)){
        notice=passed(best)?'Recorde superado!':'Último voo superado!';
        noticeUntil=now+1150;sound(680,1080,.29);
      }
      if(hadFuel&&!f.fuel&&!f.landed){
        notice='Tanque vazio · solte o manche para planar';noticeUntil=now+2000;
      }
      if(f.landed){
        if(!view.impact)save();
        view.impact+=dt;
        if(view.impact>.84){finish();return}
      }else if(now-checkpoint>1200)save();
      hud();
    }
    renderer.render(view.mode==='shop'?preview:data,view,dt);
    frame=requestAnimationFrame(loop);
  }
  async function open(){
    const request=++token;active=true;view.mode='loading';
    try{
      await loadSuite3D();if(!active||token!==request)return;
      renderer=criarCenaEstilingue(canvas);
      if(data.flight){
        if(data.flight.landed){finish();return}
        renderer.render(data,view,0);view.mode='fly';pause();
      }else ready();
    }catch(e){
      console.error(e);dialog('Voo de Estilingue','Falha ao abrir','Este jogo precisa de WebGL 2. '+e.message,[['Voltar',home]]);
    }
  }
  function close(){
    active=false;token++;save();cancelAnimationFrame(frame);view.mode='off';pull=rotate=null;
    resetStick();keys.clear();
    renderer?.dispose();renderer=null;
  }
  function interrupt(){
    if(!active)return;
    if(view.mode==='ready'&&pull)ready();
    else if(view.mode==='fly')pause();
  }
  window.addEventListener('blur',interrupt);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();interrupt()});
  canvas.addEventListener('webglcontextrestored',()=>{if(active){renderer?.dispose();open()}});
  window.addEventListener('pagehide',()=>{if(active)save()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt()});
  return {open,close,summary};
})();
