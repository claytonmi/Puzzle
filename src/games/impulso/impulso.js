const Impulso=(()=>{
  const M=ImpulsoModel,$=id=>document.getElementById('ip'+id),key='clube_impulso_v1';
  const data=StorageBox.get(key)||M.fresh();
  let mode='off',active=false,world,renderer,current=1,tier=0,preview,angle=.6;
  let frame,last,checkpoint,burst=0,toast='',until=0,st;
  const money=n=>'US$ '+n.toLocaleString('pt-BR');
  const km=m=>(m/1000).toFixed(2).replace('.',',')+' km';
  const pad=n=>String(n).padStart(2,'0');
  const keys=new Set();
  const throttleKeys=new Set(['Space','ArrowUp']);
  const directionKeys=[...$('Keys').querySelectorAll('kbd')];
  const desktop=matchMedia('(hover: hover) and (pointer: fine)');
  let stick=null,gas=null,rotate=null,dx=0,dy=0;
  let audio,gain,rumble,filter;
  const save=()=>{StorageBox.set(key,data);checkpoint=performance.now()};
  function set(id,value){const el=$(id);if(el.textContent!==value)el.textContent=value}
  function summary(){
    document.getElementById('impulseInfo').textContent='Fase '+(data.level+1)+' · '+money(data.cash);
    document.getElementById('impulsePlay').textContent=data.flight?'Retomar':'Jogar';
  }
  function sound(){
    if(!window.AudioContext)return;
    if(!audio){
      audio=new AudioContext();
      const b=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate),a=b.getChannelData(0);
      for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
      rumble=audio.createBufferSource();rumble.buffer=b;rumble.loop=true;
      filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=640;
      gain=audio.createGain();gain.gain.value=0;
      rumble.connect(filter);filter.connect(gain);gain.connect(audio.destination);rumble.start();
    }
    audio.resume().catch(()=>{});
  }
  function playNoise(level){
    if(!audio)return;
    gain.gain.setTargetAtTime(level,audio.currentTime,.035);
  }
  function chime(){
    if(!audio)return;
    const osc=audio.createOscillator(),amp=audio.createGain(),t=audio.currentTime;
    osc.frequency.setValueAtTime(740,t);osc.frequency.setValueAtTime(1110,t+.09);
    amp.gain.value=.07;amp.gain.exponentialRampToValueAtTime(.001,t+.48);
    osc.connect(amp);amp.connect(audio.destination);osc.start();osc.stop(t+.5);
  }
  const icons=[
    'M7 21V9L12 2L17 9V21ZM7 11H17M7 18H17',
    'M10 4L3 18L10 15ZM14 4L21 18L14 15ZM12 2V22',
    'M8 3H16V9H8ZM8 9L5 17H19L16 9M9 19V22M15 19V22M12 19V23',
    'M6 8Q6 2 12 2T18 8V17Q18 22 12 22T6 17ZM6 8H18M6 16H18',
    'M4 7L12 2L20 7V17L12 22L4 17ZM4 7L12 12L20 7M12 12V22'];
  M.parts.forEach(([name],i)=>{
    const b=document.createElement('button');
    b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'+name;
    b.onclick=()=>{current=i;tier=Math.min(levels()-1,data.owned[i]+1);showPart()};$('Tabs').append(b);
  });
  const levels=()=>M.parts[current][2].length;
  const neighbor=offset=>(tier+offset+levels())%levels();
  const carousel=$('Tiers');
  const cards=[$('Before'),$('Selected'),$('After')];
  function slide(step){
    tier=neighbor(step);showPart();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      for(const card of cards)card.animate?.([
        {transform:'translateX('+(step*24)+'%)',opacity:.45},{transform:'none',opacity:1}
      ],{duration:160,easing:'ease-out'});
    }
  }
  let swipe=null,dragged=false;
  carousel.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary)return;
    dragged=false;swipe={id:e.pointerId,x:e.clientX,y:e.clientY};
    e.target.setPointerCapture(e.pointerId);
  };
  carousel.onpointercancel=()=>{swipe=null};
  carousel.onpointerup=e=>{
    if(!swipe||e.pointerId!==swipe.id)return;
    const delta=e.clientX-swipe.x;
    dragged=Math.abs(delta)>24&&Math.abs(delta)>Math.abs(e.clientY-swipe.y);
    swipe=null;
    if(dragged)slide(delta<0?1:-1);
  };
  carousel.onclick=e=>{
    if(dragged&&e.detail)return;
    if(e.target===$('Prev')||e.target===$('Before'))slide(-1);
    if(e.target===$('Next')||e.target===$('After'))slide(1);
  };
  carousel.onkeydown=$('Tabs').onkeydown=e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    e.preventDefault();slide(e.key==='ArrowLeft'?-1:1);
  };
  function rating(v,i){
    return [Math.round((1-v.drag)*100)+'% de redução',v.turn+'°/s',Math.round(v.speed*3.6)+' km/h',v.fuel+' s',v.capacity+' espaços'][i];
  }
  function showPart(){
    const offer=M.offer(data,current,tier),stats=M.stats(data.fit),part=M.parts[current];
    preview=offer.fit;
    set('Cash',money(data.cash));
    [...$('Tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
    cards.forEach((b,i)=>{
      const index=neighbor(i-1),equipped=index===data.fit[current];
      b.setAttribute('aria-label','Nível '+(index+1)+' · '+part[2][index]+(equipped?' · Equipado':''));
      b.textContent=(i===1?part[2][index]:pad(index+1))+(equipped?' ✓':'');
    });
    set('Part','Nível '+pad(tier+1)+' / '+levels());set('Status',tier===data.fit[current]?'Equipado':offer.price?'Prévia · '+money(offer.price):'Comprado');
    set('Compare',part[1]+' · '+rating(stats,current)+(tier===data.fit[current]?'':' → '+rating(offer.st,current)));
    set('Slots',offer.st.used+' / '+offer.st.capacity);
    $('Cap').style.width=Math.min(100,100*offer.st.used/offer.st.capacity)+'%';
    $('Cap').style.background=offer.st.used>offer.st.capacity?'#ff7758':'';
    $('Buy').disabled=!!offer.reason||tier===data.fit[current];
    set('Buy',offer.reason||($('Buy').disabled?'Equipado':offer.price?'Comprar e equipar · '+money(offer.price):'Equipar'));
  }
  $('Buy').onclick=()=>{if(M.equip(data,current,tier)){save();showPart();chime()}};
  $('Map').onchange=()=>{
    const id=Number($('Map').value);
    if(id<=data.unlocked&&!data.flight){data.level=id;save();shop()}
  };
  $('Eco').onchange=()=>{data.eco=$('Eco').checked;save()};
  function syncNight(){
    document.getElementById('impulse').classList.toggle('ipNight',world.night);
    const fixed=M.isNightMission(data.level);
    $('Night').disabled=fixed;
    $('Night').setAttribute('aria-pressed',String(world.night));
    set('NightLabel',fixed?'Missão noturna':'Noite IR');
    $('Night').title=fixed?'Missão noturna com câmera infravermelha':'Alternar entre dia e noite com câmera infravermelha';
  }
  $('Night').onclick=()=>{
    if(mode!=='shop'||M.isNightMission(data.level))return;
    world.night=!world.night;
    data.nightLevel=world.night?data.level:null;
    syncNight();save();
  };
  function loadWorld(){
    world=M.world(data.level,data.nightLevel===data.level);
    syncNight();
  }
  function reset(){
    gas=stick=rotate=null;keys.clear();dx=dy=0;
    for(const key of directionKeys)key.classList.remove('on');
    $('Stick').firstElementChild.style.transform='none';$('Gas').classList.remove('on');playNoise(0);
  }
  function enter(next){
    cancelAnimationFrame(frame);reset();mode=next;last=performance.now();
    $('Modal').hidden=next!=='modal';$('Shop').hidden=next!=='shop';
    $('HUD').hidden=next!=='fly';$('Pause').hidden=next!=='fly';
    if(next==='shop'||next==='fly')frame=requestAnimationFrame(loop);
  }
  function shop(){
    loadWorld();
    $('Map').replaceChildren();
    M.maps.forEach((name,id)=>{
      const o=document.createElement('option');o.value=id;o.disabled=id>data.unlocked;
      o.textContent=pad(id+1)+' · '+name+(M.isNightMission(id)?' ☾ Noite':'')+(data.records[id]?.done?' ✓':o.disabled?' · Bloqueado':'');
      $('Map').append(o);
    });
    $('Map').value=data.level;$('Eco').checked=!!data.eco;
    set('Meta',km(world.length)+' · '+M.targets[world.target.type]+' · Recorde '+Math.floor((data.records[data.level]?.best||0)*100)+'%');
    tier=data.fit[current];showPart();enter('shop');
  }
  function modal(tag,head,detail,actions){
    enter('modal');set('Tag',tag);set('Head',head);set('Detail',detail);
    $('Actions').replaceChildren();
    for(const [name,fn] of actions){
      const b=document.createElement('button');b.textContent=name;b.onclick=fn;
      if(!$('Actions').children.length)b.className='ipGold';
      $('Actions').append(b);
    }
  }
  function fly(){
    if(!data.flight)data.flight=M.start(data.fit);
    st=M.stats(data.fit);save();burst=0;until=0;
    enter('fly');$('Gas').disabled=false;
  }
  $('Play').onclick=()=>{
    if(tier!==data.fit[current]){
      modal('Oficina','Há uma peça em prévia','A prévia ainda não está equipada. Você pode lançar com as peças atuais ou voltar à oficina.',[['Usar equipadas',fly],['Voltar',()=>{enter('shop');showPart()}]]);
    }else fly();
  };
  function pause(){
    if(mode!=='fly')return;
    if(data.flight.end){finish();return}
    save();
    modal('Fase '+pad(data.level+1)+' · '+M.maps[data.level]+(world.night?' · Noite IR':''),'Voo em pausa',
      'Segure o botão esquerdo do mouse sobre o cenário, ↑ ou Espaço para acelerar. Solte para planar.\nW levanta o nariz e S abaixa. A e D viram para a esquerda e a direita. P pausa.\n\nNo celular, segure o acelerador e use o joystick. Cada anel vale US$ 500 se você atingir o alvo.',
      [['Retomar',fly],['Abandonar voo',()=>modal('Voo em pausa','Encerrar sem prêmio?','Você mantém as peças compradas e o saldo anterior.',[['Continuar voo',fly],['Abandonar',()=>{data.flight=null;save();shop()}]])],['Clube',()=>document.querySelector('#ipTop [data-home]').click()]]);
  }
  $('Pause').onclick=pause;
  function finish(){
    const result=M.settle(data);if(!result)return;
    save();
    const {f,won,base,bonus}=result,lastLevel=data.level===M.maps.length-1;
    const heading=won?(lastLevel?'Último alvo destruído':'Alvo destruído'):({edge:'Fora do mapa',block:'Impacto na torre',ground:'Fim do voo'})[f.end];
    const actions=[['Oficina',shop],['Tentar de novo',fly]];
    if(won&&!lastLevel)actions.unshift(['Próxima fase',()=>{data.level++;save();shop()}]);
    modal(pad(data.level+1)+' · '+M.maps[data.level]+(world.night?' · Noite IR':''),heading,
      'Distância '+(f.progress*100).toFixed(1).replace('.',',')+'% · +'+money(base)+'\n'+
      f.passed.length+' anéis · '+(won?'+'+money(bonus):'Bônus somente ao acertar o alvo')+'\nSaldo '+money(data.cash)+'\n\n'+
      (won?'Acerto em '+Math.floor(f.elapsed/60)+'min '+pad(Math.floor(f.elapsed%60))+'s':f.end==='edge'?'Siga o vale em direção ao alvo para ficar dentro do mapa.':f.fuel===0?'Sem combustível. Aumente a autonomia na oficina.':'Ajuste a direção e tente novamente.'),actions);
  }
  function steer(e){
    if(e.pointerId!==stick)return;
    const rect=$('Stick').getBoundingClientRect(),max=rect.width*.33;
    let x=(e.clientX-rect.left-rect.width/2)/max,y=(e.clientY-rect.top-rect.height/2)/max;
    const size=Math.max(1,Math.hypot(x,y));x/=size;y/=size;
    dx=Math.abs(x)<.065?0:x;dy=Math.abs(y)<.065?0:-y;
    $('Stick').firstElementChild.style.transform='translate('+x*max+'px,'+y*max+'px)';
  }
  $('Stick').onpointerdown=e=>{stick=e.pointerId;$('Stick').setPointerCapture(stick);steer(e)};
  $('Stick').onpointermove=steer;
  function accelerate(e){
    if(mode!=='fly'||e.button!==0||gas!==null||data.flight.end)return;
    e.currentTarget.setPointerCapture(e.pointerId);
    gas=e.pointerId;sound();
  }
  $('Gas').onpointerdown=accelerate;
  $('World').onpointerdown=e=>{
    if(mode==='shop'){rotate=e.clientX;$('World').setPointerCapture(e.pointerId)}
    else if(e.pointerType==='mouse')accelerate(e);
  };
  $('World').onpointermove=e=>{if(rotate!=null){angle+=(e.clientX-rotate)*.021;rotate=e.clientX}};
  for(const id of ['World','Gas','Stick']){
    $(id).onpointerup=$(id).onpointercancel=$(id).onlostpointercapture=e=>{
      if(id==='World')rotate=null;
      if(e.pointerId===gas)gas=null;
      if(e.pointerId===stick){stick=null;dx=dy=0;$('Stick').firstElementChild.style.transform='none'}
    };
  }
  window.addEventListener('keydown',e=>{
    if(!active||mode!=='fly'||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.code==='KeyP'){pause();return}
    if(!throttleKeys.has(e.code)&&!['ArrowDown','ArrowRight','ArrowLeft','KeyW','KeyA','KeyS','KeyD'].includes(e.code))return;
    e.preventDefault();
    if(e.repeat)return;
    keys.add(e.code);
    if(throttleKeys.has(e.code))sound();
    for(const key of directionKeys)if(key.dataset.code===e.code)key.classList.add('on');
  });
  window.addEventListener('keyup',e=>{
    if(!keys.delete(e.code))return;
    for(const key of directionKeys)if(key.dataset.code===e.code)key.classList.remove('on');
  });
  const held=(a,b)=>Number(keys.has(a)||keys.has(b));
  function hud(f,mark){
    const pct=f.progress*100;
    const target=world.target;
    const distance=Math.hypot(target.x-f.x,target.y-f.y,target.z-f.z);
    set('Distance',km(distance)+' até o alvo');
    set('Pct',pct.toFixed(1).replace('.',',')+'%');$('Progress').style.width=pct+'%';
    set('RouteInfo',pad(data.level+1)+' · '+M.maps[data.level]+'   ◯ '+f.passed.length+'/'+world.rings.length);
    set('Speed',Math.round(f.v*3.6)+' km/h');set('Alt','Alt. '+Math.round(f.y)+' m');
    set('Angle','Nariz '+Math.round((f.nosePitch??f.pitch)*180/Math.PI)+'°');
    set('Tank',Math.ceil(f.fuel)+' s');$('Gauge').style.width=f.fuel/st.fuel*100+'%';
    $('Gas').classList.toggle('on',f.burning);
    const label=$('Gas').lastElementChild,value=f.launched?'Acelerar':'Lançar';
    if(label.textContent!==value)label.textContent=value;
    $('Aim').hidden=!!f.end||f.elapsed<1.9||mark.aim>.53||mark.aim<-.62||Math.abs(mark.aimX)>.8;
    $('Aim').style.left=(50+mark.aimX*50)+'%';
    $('Aim').style.top=(50-mark.aim*50)+'%';
    const sign=mark.x<0?'←':'→';
    const x=M.clamp(50+mark.x*50,12,88),y=M.clamp(50-mark.y*50,27,68);
    $('Mark').style.left=x+'%';$('Mark').style.top=y+'%';
    $('Mark').hidden=!!f.end||f.pitch>.78||distance<780&&!mark.behind&&Math.abs(mark.x)<.7&&Math.abs(mark.y)<.6;
    const guide=mark.behind||Math.abs(mark.x)>.78?sign+' Alvo':mark.y>.5?'↑ Alvo':mark.y<-.45?'↓ Alvo':'Alvo';
    const title=$('Mark').lastElementChild;if(title.textContent!==guide)title.textContent=guide;
    set('Hint',f.end?'':!f.launched?(desktop.matches?'Segure o botão esquerdo do mouse, ↑ ou Espaço para decolar':'Segure Lançar para decolar'):
      performance.now()<until?toast:
      Math.abs(f.x-world.mid(f.z))>world.width*.8?'Volte para o vale':
      f.fuel<=0?'Sem combustível':
      f.pitch>.38?(f.elapsed>=12?'':desktop.matches?'Segure S para baixar o nariz':'Puxe o joystick para baixo ↓'):
      distance<1200?(world.night?'Acerte o núcleo branco':'Acerte o núcleo laranja'):
      f.elapsed<12?'Alinhe a mira com os anéis':f.elapsed<17?'Atravesse os anéis · bônus ao acertar o alvo':'');
  }
  function loop(t){
    if(!active||mode==='modal')return;
    const dt=M.clamp((t-last)/1000,0,.12);last=t;
    if(innerWidth<=innerHeight){
      if(mode==='fly')pause();else frame=requestAnimationFrame(loop);
      return;
    }
    const f=mode==='fly'?data.flight:null;
    if(f){
      const input={
        x:dx||held('ArrowRight','KeyD')-held('ArrowLeft','KeyA'),
        y:dy||Number(keys.has('KeyW'))-held('ArrowDown','KeyS'),
        gas:gas!==null||keys.has('Space')||keys.has('ArrowUp')
      };
      const n=f.passed.length,burn=f.burning;
      let left=dt;
      while(left>0){const step=Math.min(left,1/60);M.step(world,f,st,input,step);left-=step}
      if(f.passed.length!==n){chime();toast='Anel! +US$ 500 se acertar o alvo';until=t+1500}
      if(f.burning!==burn)playNoise(f.burning?.39:0);
      if(f.end){
        if(!burst){save();playNoise(1.05)}
        burst+=dt;if(burst>.32)playNoise(0);
        if(burst>1.48){finish();return}
      }else if(t-checkpoint>1900)save();
    }else if(rotate==null)angle+=dt*.18;
    const mark=renderer.render(world,f,f?data.fit:preview,angle,dt,!!data.eco);
    if(f)hud(f,mark);
    frame=requestAnimationFrame(loop);
  }
  function back(){document.querySelector('#ipTop [data-home]').click()}
  async function open(){
    active=true;mode='loading';
    if(navigator.maxTouchPoints&&innerWidth<innerHeight&&document.getElementById('impulse').requestFullscreen){
      const root=document.getElementById('impulse');
      root.requestFullscreen({navigationUI:'hide'}).then(()=>{if(active&&document.fullscreenElement===root)return screen.orientation?.lock?.('landscape')}).catch(()=>{});
    }
    try{
      await loadSuite3D();if(!active)return;
      renderer=createImpulsoScene($('World'));
      if(data.flight){
        loadWorld();
        if(data.flight.end){finish();return}
        st=M.stats(data.fit);
        renderer.render(world,data.flight,data.fit,angle,0,!!data.eco);
        mode='fly';pause();
      }else shop();
    }catch(error){
      console.error(error);modal('Impulso 3D','Falha ao iniciar','O jogo precisa de WebGL 2 e aceleração gráfica. '+error.message,[['Voltar ao clube',back]]);
    }
  }
  function close(){
    active=false;mode='off';save();cancelAnimationFrame(frame);reset();
    renderer?.dispose();renderer=null;
    if(document.fullscreenElement===document.getElementById('impulse'))document.exitFullscreen().catch(()=>{});
  }
  window.addEventListener('blur',pause);
  window.addEventListener('pagehide',()=>{if(active)save()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&active){pause();save()}});
  $('World').addEventListener('webglcontextlost',e=>{e.preventDefault();if(active)pause()});
  $('World').addEventListener('webglcontextrestored',()=>{if(active){renderer?.dispose();open()}});
  return {open,close,summary};
})();
