const Ferrovia=(()=>{
  const M=SerraModel,$=id=>document.getElementById('tr'+id),key='clube_serra_1';
  const data=StorageBox.get(key)||{id:0,engine:0,paint:0,completed:[],runs:{}};
  let r,s,world,active=false,mode='closed',frame,last,checkpoint=0,opening=0,roll=0;
  let audio,motor,gain,horn,notice='',noticeUntil=0;
  const keys=new Set(),slot=()=>data.id+(data.reverse?'R':'F');
  // Na primeira abertura após a atualização, preserve todos os salvamentos antigos.
  // Priorize a viagem selecionada se houver várias em andamento.
  if(data.trip===undefined){
    const unfinished=Object.keys(data.runs).filter(k=>!data.runs[k].won&&!data.runs[k].failed);
    data.trip=unfinished.includes(slot())?slot():unfinished.at(-1)||null;
  }
  function restoreTrip(){
    if(!data.trip)return;
    const trip=data.runs[data.trip];
    if(!trip||trip.won){data.trip=null;return}
    data.id=trip.id;data.reverse=trip.reverse;
  }
  restoreTrip();
  const map=$('Map'),g=map.getContext('2d');
  const points=[
    [[35,195],[150,91],[271,103],[402,43]],
    [[46,48],[150,91],[205,183],[362,237]],
    [[44,241],[205,183],[301,193],[396,129]],
    [[206,38],[271,103],[301,193],[235,248]]
  ];
  function path(i){
    g.beginPath();points[i].forEach(([x,y],j)=>{
      if(!j){g.moveTo(x,y);return}
      const [a,b]=points[i][j-1];g.bezierCurveTo((a+x)/2,b,(a+x)/2,y,x,y);
    });
  }
  function atlas(){
    g.setTransform(2,0,0,2,0,0);
    g.fillStyle='#10252b';g.fillRect(0,0,430,270);
    const rand=M.rand(42);
    for(let j=0;j<65;j++){
      const x=rand()*430,y=rand()*270;
      g.fillStyle='#89c9940b';g.beginPath();g.arc(x,y,12+rand()*44,0,7);g.fill();
    }
    for(let j=0;j<27;j++){
      g.beginPath();
      for(let x=0;x<=432;x+=4)g.lineTo(x,j*13+16*Math.sin(x*.025+j*.21)+6*Math.cos(x*.07+j*.04));
      g.strokeStyle='#88bca531';g.lineWidth=.7;g.stroke();
    }
    g.beginPath();g.moveTo(0,122);g.bezierCurveTo(210,202,252,30,430,176);
    g.strokeStyle='#316477';g.lineWidth=11;g.stroke();
    g.lineCap='round';
    for(const i of [0,1,2,3,r.l]){
      const hot=i===r.l;
      path(i);g.strokeStyle='#102228';g.lineWidth=hot?10:6;g.stroke();
      g.strokeStyle=M.lines[i][1]+(hot?'':'80');g.lineWidth=hot?5:3;g.stroke();
      for(const [x,y] of points[i]){
        g.beginPath();g.arc(x,y,hot?6:4,0,7);g.fillStyle=hot?'#fff8ce':'#88a9aa';g.fill();
      }
    }
    g.font='bold 14px system-ui';g.textBaseline='middle';
    points[r.l].forEach(([x,y],i)=>{
      const name=r.line[i+2],w=g.measureText(name).width+12;
      const left=M.clamp(x-w/2,2,428-w),top=y>216?y-32:y+10;
      g.fillStyle='#0a1b22f2';g.fillRect(left,top,w,22);g.fillStyle='#fff';g.fillText(name,left+6,top+11);
    });
  }
  function text(el,v){if(el.textContent!==v)el.textContent=v}
  function option(select,value,label){const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);return o}
  function save(){
    if(s&&r)data.runs[slot()]=s;
    StorageBox.set(key,data);checkpoint=performance.now();
  }
  function summary(){
    text(document.getElementById('trainInfo'),data.completed.length+' / 20 viagens · '+M.lines[Math.floor(data.id/5)][0]);
    text(document.getElementById('trainPlay'),data.trip?'Continuar':'Jogar');
  }
  function silence(){
    if(gain)gain.gain.value=0;
    if(horn&&!horn.paused)horn.pause();
  }
  function sound(){
    if(!window.AudioContext)return;
    if(!audio){
      audio=new AudioContext();gain=audio.createGain();gain.gain.value=0;gain.connect(audio.destination);
      motor=audio.createOscillator();motor.type='triangle';motor.frequency.value=45;
      motor.connect(gain);motor.start();
    }
    if(audio.state==='suspended')audio.resume().catch(()=>{});
  }
  function prepareHorn(){
    const file=s.engine?'assets/ferrovia/ferrovia-buzina.wav':'assets/ferrovia/ferrovia-apito.wav';
    if(horn?.getAttribute('src')===file)return;
    horn=new Audio(file);
    horn.preload='auto';
    horn.volume=s.engine?.68:.91;
  }
  function whistle(){
    if(!horn.paused&&!horn.ended&&horn.currentTime<.25)return;
    horn.currentTime=0;
    horn.play().catch(error=>{
      if(error.name!=='AbortError'&&mode==='drive')notify('Não foi possível tocar a buzina');
    });
  }
  function stopLoop(){cancelAnimationFrame(frame);keys.clear();silence()}
  function planner(){
    stopLoop();mode='plan';s=null;restoreTrip();
    r=M.route(data.id,!!data.reverse);
    const current=data.runs[slot()];
    for(const id of ['Pause','Overlay','Skip','Cab','Hud','Scene'])$(id).hidden=true;
    $('Planner').hidden=false;text($('Title'),'Controle Ferroviário');
    const locked=!!data.trip;
    map.setAttribute('aria-disabled',String(locked));
    $('Job').disabled=$('Reverse').disabled=locked;
    [...$('Lines').children].forEach((b,i)=>{
      b.disabled=locked;
      b.setAttribute('aria-pressed',String(i===r.l));
    });
    $('Job').replaceChildren();
    M.jobs.forEach((title,i)=>{
      const id=r.l*5+i,run=data.runs[id+(data.reverse?'R':'F')];
      const flag=data.completed.includes(id)?'✓ ':run&&!run.failed?'▶ ':'';
      option($('Job'),id,flag+(id+1)+' · '+title);
    });
    $('Job').value=data.id;
    $('Engine').replaceChildren();
    M.locos.forEach((name,i)=>{
      const n=[0,2,6][i],locked=data.completed.length<n;
      option($('Engine'),i,name+(locked?' · '+n+' viagens':'')).disabled=locked;
    });
    $('Engine').value=data.engine;
    $('Eco').checked=!!data.eco;
    [...$('Colors').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===data.paint)));
    text($('Number'),locked?'Conclua a viagem para trocar de linha ou missão':'LINHA 0'+(r.l+1)+'   /   '+data.completed.length+' DE 20 CONCLUÍDAS');
    text($('Route'),r.line[0]);
    text($('From'),r.stops[0].name+' → '+r.stops.at(-1).name);
    text($('Meta'),M.fmt(r.length)+' · '+(r.people?'4 estações':'Direto')+' · '+r.cars+' vagões · '+(r.night?'Noite':'Dia')+' · ~20 min');
    text($('Start'),current&&!current.failed&&!current.won?'Retomar · '+(current.metres<0?'Pátio':M.fmt(current.metres)):locked?'Tentar novamente':'Iniciar viagem');
    atlas();save();
  }
  function selectLine(i){if(data.trip)return;data.id=i*5+r.job;planner()}
  map.onclick=e=>{
    if(data.trip)return;
    const b=map.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*860,y=(e.clientY-b.top)/b.height*540;
    g.lineWidth=28;
    for(let i=0;i<4;i++){path(i);if(g.isPointInStroke(x,y)){selectLine(i);break}}
  };
  M.lines.forEach(([name,color],i)=>{
    const b=document.createElement('button');b.style.setProperty('--route',color);b.textContent=name;
    b.onclick=()=>selectLine(i);$('Lines').append(b);
  });
  M.paints.forEach((color,i)=>{
    const b=document.createElement('button');
    b.style.backgroundColor='#'+color.toString(16).padStart(6,'0');
    b.setAttribute('aria-label',['Verde','Vermelho','Azul','Grafite'][i]);
    b.onclick=()=>{data.paint=i;planner()};$('Colors').append(b);
  });
  $('Eco').onchange=()=>{data.eco=$('Eco').checked;save()};
  $('Reverse').onclick=()=>{if(data.trip)return;data.reverse=!data.reverse;planner()};
  $('Job').onchange=()=>{if(data.trip){$('Job').value=data.id;return}data.id=Number($('Job').value);planner()};
  $('Engine').onchange=()=>{data.engine=Number($('Engine').value);planner()};
  function modal(title,message,actions){
    stopLoop();mode='modal';$('Overlay').hidden=false;
    text($('Label'),r.line[0].toUpperCase()+' · '+M.jobs[r.job]);
    text($('Head'),title);text($('Message'),message);
    $('Actions').replaceChildren();
    for(const [name,fn] of actions){
      const b=document.createElement('button');b.textContent=name;b.onclick=fn;$('Actions').append(b);
      if($('Actions').children.length===1)b.className='trGo';
    }
  }
  function pause(){
    if(!active||mode!=='drive'&&mode!=='intro')return;
    save();modal('Viagem em pausa',
      'Ligue a energia, atenda a plataforma, apite e libere o freio. Regule a tração nas subidas e reduza antes das curvas. Pare entre 20 m antes e 36 m depois da placa listrada. A câmera traseira vem após a cabine. Arraste para mudar de lado e toque no cenário para voltar.\n\nR troca a marcha com o trem parado e freado · W/S tração · ↑/↓ freio · E energia · Enter atendimento · C câmera · L farol · I luz interna · Espaço buzina · P pausa',
      [['Retomar',resume],['Mapa de linhas',planner],['Reiniciar',()=>modal('Reiniciar viagem?','O trecho atual será perdido.',[['Reiniciar',()=>depart(true)],['Cancelar',resume]])]]);
  }
  function finish(){
    const first=s.won&&!data.completed.includes(data.id);
    if(first)data.completed.push(data.id);
    if(s.won)data.trip=null;
    save();
    const time=Math.floor(s.elapsed/60)+' min '+Math.floor(s.elapsed%60)+' s';
    const reverse=()=>{data.reverse=!data.reverse;planner()};
    modal(s.won?'Destino alcançado':s.danger>=1?'Trem descarrilado':'Viagem interrompida',
      (s.failed||r.stops.at(-1).name+' · '+M.fmt(s.metres)+' · '+time+'\n'+(r.people?'Passageiros desembarcados':'Carga entregue')+' · '+s.fines+' infrações')+
      (first&&[2,6].includes(data.completed.length)?'\nNova locomotiva disponível.':''),
      s.won?[['Viagem de volta',reverse],['Escolher viagem',planner]]:[['Tentar novamente',()=>depart(true)],['Mapa de linhas',planner]]);
  }
  function notify(msg){notice=msg;noticeUntil=performance.now()+2200}
  function sync(){
    const h=M.guide(r,s),speed=Math.round(s.v*3.6),at=h.aligned&&s.v<=.06;
    const ready=s.master&&(s.awaitHorn||at&&s.brake>=.25);
    const scene=s.doors?M.platform(r,s):null;
    $('Hud').classList.toggle('atPlatform',!!scene);
    $('Hud').classList.toggle('rearView',s.cam===3);
    $('Hud').classList.toggle('backing',!!s.backing);
    $('Gear').setAttribute('aria-pressed',String(!!s.backing));
    const msg=s.danger>.02?'Risco de tombamento! Freie':
      !s.master?'Ligue a energia para começar':
      s.awaitHorn?'Apite para avisar a saída':
      at?(s.brake<.25?'Aplique pelo menos 25% de freio':'Atenda a plataforma'):
      s.backing&&s.metres<=M.yardStart?'Fim da via · toque em Ré para voltar à frente':
      h.past&&!s.backing?(s.v>.06?'Freie e pare para engatar a ré':'Engate a ré para voltar à plataforma'):
      s.backing&&h.left>20&&s.v<=.06&&s.metres>h.next.d-100?'Toque em Ré para voltar à frente':
      s.v*3.6>h.safe+1?'Freie para '+h.safe+' km/h':
      !s.backing&&h.left<60?'Pare junto à placa listrada':
      s.brake>.04&&s.v<.2?'Solte o freio e aumente a tração':
      h.here.grade>.008&&speed<24?'Subida · aumente a tração':
      speed<2&&!s.power?'Suba a manete de tração':
      !s.lamps&&(h.here.feature==='tunnel'||r.night)?'Acenda o farol':'';
    const penalty=s.elapsed<s.penalty&&!s.backing;
    text($('Notice'),performance.now()<noticeUntil?notice:penalty?s.warning:msg);
    $('Notice').classList.toggle('alert',s.danger>0||speed>h.safe+1);
    text($('Station'),h.next?.name||'Fim de linha');
    text($('Dist'),h.aligned?'Plataforma':h.past?M.fmt(-h.left)+' atrás':M.fmt(h.left));
    const journey=s.metres<0?'Pátio · '+M.fmt(-s.metres)+' antes da origem':M.fmt(Math.min(r.length,s.metres))+' de '+M.fmt(r.length);
    const info=h.past?'Manobra disponível por mais '+M.fmt(Math.max(0,M.overrunLimit+h.left)):
      h.signal?h.signal.text+' em '+M.fmt(h.signal.d):journey;
    text($('Next'),s.backing?'Ré · máx. '+M.reverseLimit+' km/h · '+(h.past?'Plataforma atrás':info):info);
    $('Progress').style.width=100*M.clamp(s.metres/r.length,0,1)+'%';
    text($('Load'),r.people?s.load+' / 220 pessoas':s.load+' t de carga');
    if(scene){
      text($('Next'),scene.label);
      text($('Dist'),$('Load').textContent);
      $('Progress').style.width=100*scene.t/scene.total+'%';
    }
    text($('Fines'),s.fines+' / 5 multas');
    text($('Kph'),String(speed));$('Kph').classList.toggle('alert',speed>h.here.limit);
    $('Dial').firstElementChild.style.transform='rotate('+(-130+speed*2.35)+'deg)';
    text($('Limit'),String(h.here.limit));text($('Grade'),(h.here.grade>0?'+':'')+(h.here.grade*100).toFixed(1)+'%');
    for(const [id,val] of [['Power',s.power],['Brake',s.brake]]){
      const n=$(id),v=Math.round(val*100);text(n.lastElementChild,v+'%');
      n.children[1].setAttribute('aria-valuenow',v);n.children[1].firstElementChild.style.top=(90-.8*v)+'%';
    }
    for(const [id,val] of [['Master',s.master],['Lamp',s.lamps],['Light',s.cabin]])$(id).setAttribute('aria-pressed',String(val));
    $('Cab').classList.toggle('lit',s.cabin);
    $('Service').disabled=!ready||s.waiting>0;
    text($('Service'),s.awaitHorn?'Apitar para sair':r.people?'Abrir portas':s.stop?'Descarregar':'Carregar');
    if(gain){
      motor.frequency.value=36+s.v*2.8;
      gain.gain.value=s.master?.016+s.power*.017+(s.engine?0:.018*Math.max(0,Math.sin(s.metres*3.1))):0;
    }
  }

  function toggle(id){
    if(mode!=='drive'||s.doors)return;
    if(id==='master'&&s.master&&(s.v>.06||s.doors)){notify('Pare e feche as portas para desligar');return}
    if(id!=='master'&&!s.master){notify('Ligue a energia');return}
    s[id]=!s[id];
    if(!s.master){s.lamps=s.cabin=false;s.power=0;s.brake=1}
    else sound();
    save();
  }
  function control(id,field){
    const el=$(id).children[1];let pointer;
    function set(v){
      if(mode!=='drive'||!s.master||s.doors)return;
      if(s.awaitHorn){notify('Apite para avisar a saída');return}
      if(!s.stop&&field==='power'){notify('Atenda a plataforma antes de partir');return}
      s[field]=M.clamp(v,0,1);
    }
    function move(e){
      if(e.pointerId!==pointer)return;
      const b=el.getBoundingClientRect();
      set((.9-(e.clientY-b.top)/b.height)/.8);
    }
    el.onpointerdown=e=>{pointer=e.pointerId;el.setPointerCapture(pointer);move(e)};
    el.onpointermove=move;
    el.onlostpointercapture=el.onpointercancel=el.onpointerup=e=>{if(e.pointerId===pointer)pointer=null};
    el.onkeydown=e=>{
      if(e.code==='ArrowUp'||e.code==='ArrowDown'){
        e.preventDefault();e.stopPropagation();set(s[field]+(e.code==='ArrowUp'?.05:-.05));
      }
    };
  }
  control('Power','power');control('Brake','brake');
  $('Master').onclick=()=>toggle('master');$('Lamp').onclick=()=>toggle('lamps');$('Light').onclick=()=>toggle('cabin');
  $('Gear').onclick=()=>{
    if(mode!=='drive'||s.doors)return;
    const reason=M.shift(s);
    if(reason){notify(reason);return}
    keys.clear();save();
    notify(s.backing?'Ré engatada · solte o freio e aplique tração':'Marcha à frente · solte o freio e aplique tração');
    sync();
  };
  $('Horn').onclick=()=>{
    if(mode!=='drive'||s.doors)return;
    whistle();
    if(M.signalDeparture(s)){noticeUntil=0;save();sync()}
  };
  let orbit=0,drag=null;
  const sceneCanvas=$('Scene');
  sceneCanvas.onpointerdown=e=>{
    if(mode!=='drive'||s.cam===2||s.doors||drag||!$('Cab').hidden)return;
    drag={id:e.pointerId,x:e.clientX,from:orbit};
    sceneCanvas.setPointerCapture(e.pointerId);
  };
  sceneCanvas.onpointermove=e=>{
    if(e.pointerId!==drag?.id||mode!=='drive')return;
    const amount=(e.clientX-drag.x)/(sceneCanvas.clientWidth*.58);
    orbit=M.clamp(drag.from+(s.cam===0?amount:-amount),0,1);
  };
  sceneCanvas.onpointerup=e=>{
    if(e.pointerId===drag?.id&&Math.abs(e.clientX-drag.x)<5)orbit=0;
  };
  sceneCanvas.onlostpointercapture=sceneCanvas.onpointercancel=e=>{if(e.pointerId===drag?.id)drag=null};
  $('Cam').onclick=()=>{
    if(s.doors||mode!=='drive')return;
    orbit=0;drag=null;s.cam=(s.cam+1)%M.cameras.length;
    notify(s.cam===3?'Traseira · '+r.cars+' vagões':M.cameras[s.cam]);
    save();
  };
  $('Service').onclick=()=>{
    if(mode!=='drive')return;
    if(s.awaitHorn){$('Horn').click();return}
    if(M.service(r,s)){keys.clear();noticeUntil=0;save();sync()}
  };
  const shortcuts={KeyE:'Master',KeyL:'Lamp',KeyI:'Light',KeyC:'Cam',KeyR:'Gear',Space:'Horn',Enter:'Service'};
  window.addEventListener('keydown',e=>{
    if(!active||mode!=='drive'||e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.code==='KeyP'){pause();return}
    const button=shortcuts[e.code];
    if(button||['KeyW','KeyS','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();
    if(button&&!e.repeat)$(button).click();
    keys.add(e.code);
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  function tick(t){
    if(!active||mode==='modal'||mode==='plan')return;
    let dt=M.clamp((t-last)/1000,0,.15);last=t;
    if(mode==='intro'){
      opening=Math.max(0,opening-dt/7);
      if(!opening){resume();return}
    }else if(mode==='crash'){
      roll+=dt*1.36;
      if(roll>=1.37){finish();return}
    }else{
      const serving=s.doors;
      if(s.master&&!s.doors&&!s.awaitHorn){
        if(s.stop)s.power=M.clamp(s.power+dt*(Number(keys.has('KeyW'))-Number(keys.has('KeyS')))*.55,0,1);
        s.brake=M.clamp(s.brake+dt*(Number(keys.has('ArrowUp'))-Number(keys.has('ArrowDown')))*.73,0,1);
      }
      while(dt>0){const h=Math.min(dt,.025);M.step(r,s,h);dt-=h}
      if(s.failed||s.won){
        if(s.danger<1){finish();return}
        mode='crash';silence();save();
      }
      if(serving!==s.doors||t-checkpoint>1800)save();
      sync();
      if(mode==='crash')text($('Notice'),s.derailSide>0?'Tombamento à direita':'Tombamento à esquerda');
    }
    const cab=world.render(r,s,opening*opening*(3-2*opening),roll,!!data.eco,orbit);
    $('Cab').hidden=!cab;
    frame=requestAnimationFrame(tick);
  }
  function resume(){
    stopLoop();mode='drive';opening=0;
    $('Skip').hidden=$('Overlay').hidden=true;
    $('Pause').hidden=$('Hud').hidden=false;
    last=performance.now();sync();frame=requestAnimationFrame(tick);
  }
  function depart(reset=false){
    if(data.trip&&data.trip!==slot()){planner();return}
    try{world=world||createSerraWorld($('Scene'))}catch(e){
      modal('Falha ao iniciar o cenário',e.message,[['Voltar',planner]]);return;
    }
    sound();stopLoop();roll=0;orbit=0;drag=null;noticeUntil=0;
    const old=data.runs[slot()],continuing=!reset&&old&&!old.won&&!old.failed;
    s=continuing?old:M.initial(r,data.engine,data.paint);
    s.backing=!!s.backing;
    s.paint=data.paint;s.engine=data.engine;
    data.trip=slot();prepareHorn();
    if(!continuing){$('Pause').hidden=true;$('Cab').hidden=true}
    $('Planner').hidden=$('Overlay').hidden=$('Hud').hidden=true;
    $('Scene').hidden=false;text($('Title'),r.line[0]);
    if(continuing){save();resume();return}
    save();opening=1;mode='intro';last=performance.now();$('Skip').hidden=false;
    frame=requestAnimationFrame(tick);
  }
  $('Start').onclick=()=>depart();$('Skip').onclick=resume;$('Pause').onclick=pause;
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  window.addEventListener('pagehide',()=>{if(active)save()});
  $('Scene').addEventListener('webglcontextrestored',()=>{world=null;if(active){save();planner()}});
  function open(){active=true;planner()}
  function close(){save();stopLoop();active=false;mode='closed';world?.clearChunks();s=null}
  return {open,close,summary};
})();
