const Oficina=(()=>{
  const M=OficinaModelo,$=name=>document.getElementById('ob'+name);
  const key='oficina_orbital_v1',d=StorageBox.get(key)||M.fresh();
  const save=()=>StorageBox.set(key,d);
  const set=(name,text)=>{if($(name).textContent!==text)$(name).textContent=text};
  const distance=n=>!Number.isFinite(n)?'—':Math.abs(n)<1000?Math.round(n)+' m':(n/1000).toFixed(1).replace('.',',')+' km';
  const names=['Teste livre','Órbita','Lua','Estação'];
  let scene,active=false,request=0,frame,last,checkpoint,selected=-1,rotation=.34,drag,spin,paused=false;
  let warp=1,stick=null,carry=0,chart=false,viewStation=false,tab=false;
  const history=[],input={x:0,y:0},keys=new Set();
  // Alguns navegadores descartam o primeiro clique sintético após arrastar.
  // Confirma o toque no mesmo botão sem repetir a ação no clique de compatibilidade.
  const root=document.getElementById('orbital'),touches=new Map();
  root.addEventListener('pointerdown',e=>{
    const button=e.target.closest('button:not([data-part])');
    if(button&&e.pointerType==='touch')touches.set(e.pointerId,button);
  });
  root.addEventListener('pointercancel',e=>touches.delete(e.pointerId));
  root.addEventListener('pointerup',e=>{
    const button=touches.get(e.pointerId);
    touches.delete(e.pointerId);
    if(button&&button.contains(document.elementFromPoint(e.clientX,e.clientY)))button.click();
  });
  root.addEventListener('click',e=>{
    if(e.pointerType==='touch'&&e.target.closest('button:not([data-part])'))e.stopPropagation();
  },true);
  function summary(){
    document.getElementById('orbitalInfo').textContent=d.flight?'Voo em pausa':d.tests?d.goals.length+'/20 metas · '+d.station.length+'/4 módulos':'Construa e teste foguetes';
    document.getElementById('orbitalPlay').textContent=d.flight?'Retomar':'Jogar';
  }
  function reset(){
    keys.clear();touches.clear();input.x=input.y=0;stick=spin=drag=null;
    $('Stick').firstElementChild.style.transform='none';
    $('Ghost').hidden=$('Snap').hidden=true;
  }
  function dialog(title,text,buttons){
    reset();paused=true;save();$('Dialog').hidden=false;
    $('Dialog').querySelector('h2').textContent=title;set('Body',text);$('Body').scrollTop=0;
    $('Actions').replaceChildren();
    for(const [label,action] of buttons){
      const b=document.createElement('button');b.textContent=label;
      if(!$('Actions').children.length)b.className='obHot';
      b.onclick=()=>{paused=false;last=performance.now();$('Dialog').hidden=true;action?.()};
      $('Actions').append(b);
    }
  }
  function pause(){
    if(active&&d.flight&&!paused)dialog('Teste em pausa','Altitude '+distance(M.norm(d.flight.p)-M.R)+' · '+Math.floor(d.flight.time)+' s',[['Retomar'],['Encerrar',end]]);
  }
  $('Pause').onclick=pause;
  $('Help').onclick=()=>dialog('Como testar',
    'Escolha uma missão e toque em Usar modelo para experimentar um projeto pronto.\n\nMonte de cima para baixo. Comece com uma sonda ou carga, adicione tanque e motor. Para dois estágios, adicione o separador abaixo do motor, depois outro tanque e outro motor. Se preferir, toque em Completar estágio. Arraste as peças ou toque para encaixar. Toque no tanque e depois nas aletas ou nos propulsores para instalar ou retirar o conjunto.\n\nArraste o cenário para girar. Toque na peça para selecionar e use Remover. Empuxo/peso acima de 1 permite sair da base com potência máxima.\n\nToque em Testar e depois em Lançar. Após decolar, toque em Câmera traseira ou aperte C para mudar a visão. No modo manual, arraste o manche ou use A/D para inclinar e W/S para sair do plano. Ajuste a potência e use Separar quando o estágio inferior esvaziar. Separar antes descarta o combustível restante.\n\nNas missões, a assistência controla a direção, potência e separação. O mapa mostra a posição no plano orbital. Use 8× ou 32× em trajetos longos. Na estação envie primeiro o núcleo e depois uma carga diferente por voo.',[['Entendi']]);
  $('Log').onclick=()=>dialog('Programa espacial · '+d.goals.length+'/20',
    d.tests+' testes  ·  Melhor altitude '+distance(d.best)+'\nEstação '+d.station.length+'/4  ·  '+d.station.map(id=>M.parts[id].name).join(', ')+'\n\n'+
    M.goals.map(([name],i)=>(d.goals.includes(i)?'✓  ':'○  ')+name).join('\n'),[['Voltar']]);
  function catalog(cargo){
    tab=cargo;$('Parts').classList.toggle('active',!cargo);$('Cargo').classList.toggle('active',cargo);
    $('List').replaceChildren();
    const icons={
      probe:'M11 23L13 13 20 2 27 13 29 23Z',mini:'M12 6H28V21H12Z',tank:'M12 2H28V24H12Z',
      large:'M10 1H30V25H10Z',motor:'M11 3H29V8H24L29 23H11L16 8H11Z',
      heavy:'M6 2H34V9H30L35 23H21L24 9H16L19 23H5L10 9H6Z',
      sep:'M5 8H35V17H5Z',shell:'M10 4H30V22H10ZM14 8V18H26V8Z',fin:'M3 23L16 3V19ZM37 23L24 3V19Z',
      boost:'M5 9L10 2 15 9V24H5ZM25 9L30 2 35 9V24H25Z',
      hub:'M13 2H27V8H34V18H27V24H13V18H6V8H13Z',lab:'M11 2H29V24H11Z',
      dock:'M14 2H26V8H32V22H8V8H14Z',solar:'M2 5H15V21H2ZM25 5H38V21H25ZM17 3H23V23H17Z'
    };
    const ids=cargo?['probe','hub','lab','solar','dock']:['probe','mini','tank','large','motor','heavy','fin','boost','sep','shell'];
    for(const id of ids){
      const p=M.parts[id],b=document.createElement('button');
      const color=['large','boost','sep','dock'].includes(id)?'#ff9c60':'#d2f1fd';
      b.dataset.part=id;b.title=p.name+' · '+p.mass+' kg'+(p.fuel?' + '+p.fuel+' kg de combustível':'')+(p.thrust?' · '+p.thrust/1000+' kN':'');
      b.innerHTML='<svg viewBox="0 0 40 26" aria-hidden="true"><path fill="'+color+'" d="'+icons[id]+'"/><path stroke="#2786a8" stroke-width="3" d="M13 15H27"/></svg>'+p.name;
      b.onpointerdown=e=>{
        if(drag||e.button!==0)return;
        drag={id,pid:e.pointerId,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId);
      };
      b.onpointermove=e=>{
        if(drag?.pid!==e.pointerId)return;
        if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7)drag.moved=true;
        if(!drag.moved)return;
        set('Ghost',p.name);$('Ghost').hidden=false;
        Object.assign($('Ghost').style,{left:e.clientX+'px',top:e.clientY+'px'});
        const pos=slot(id,e.clientY);
        $('Snap').hidden=!inside(e.clientX);$('Snap').style.top=pos.y+'px';
      };
      b.onpointerup=e=>{
        if(drag?.pid!==e.pointerId)return;
        const moved=drag.moved;reset();
        if(!moved||inside(e.clientX))insert(id,moved?e.clientY:null);
      };
      b.onpointercancel=reset;
      b.onclick=e=>{if(e.detail===0&&!e.pointerType)insert(id,null)};
      $('List').append(b);
    }
  }
  const inside=x=>x>innerWidth*.27&&x<innerWidth*.73;
  function slot(id,y){
    const zones=scene.zones,p=M.parts[id],items=d.design;
    let idx=zones.findIndex(([top,bottom])=>y<(top+bottom)/2);
    if(idx<0)idx=items.length;
    if(p.kind==='top')idx=0;
    else if(p.kind==='side'){
      idx=-1;let min=Infinity;
      items.forEach((o,i)=>{
        if(!M.parts[o.id].fuel)return;
        const zone=zones[i]||[0,0],delta=y==null?(selected===i?-1:items.length-i):Math.abs((zone[0]+zone[1])/2-y);
        if(delta<min){min=delta;idx=i}
      });
    }else{
      if(y==null){
        idx=items.length;
        if((p.fuel||id==='shell')&&M.parts[items.at(-1)?.id]?.thrust)idx--;
      }
      if(M.parts[items[0]?.id]?.kind==='top')idx=Math.max(1,idx);
      if(id==='sep')idx=M.separatorSlot(items,idx);
    }
    const z=zones[idx];
    return {idx,y:z?(p.kind==='side'?(z[0]+z[1])/2:z[0]):zones.at(-1)?.[1]||innerHeight/2};
  }
  function remember(){history.push(JSON.stringify(d.design));if(history.length>35)history.shift()}
  function insert(id,y){
    const {idx}=slot(id,y),p=M.parts[id];
    if(idx<0){set('Pick',id==='sep'?'Instale um motor antes do separador':'Adicione um tanque primeiro');return}
    if(d.design.length>=24&&!p.kind){set('Pick','Máximo de 24 peças centrais');return}
    remember();
    if(p.kind==='side')d.design[idx][id]=!d.design[idx][id];
    else d.design.splice(idx,p.kind==='top'&&M.parts[d.design[0]?.id]?.kind==='top'?1:0,{id});
    selected=idx;inspect();save();
  }
  function inspect(){
    const obj=d.design[selected],p=M.parts[obj?.id],spec=M.assemble(d.design);
    $('Mission').selectedIndex=d.mission;
    $('Delete').disabled=!p;$('Undo').disabled=!history.length;$('Clear').disabled=!d.design.length;
    set('Pick',p?p.name+' · '+p.mass+' kg'+(obj.fin?' · Aletas':'')+(obj.boost?' · Propulsores':''):'Arraste peças ou toque para encaixar');
    const payload=d.design[0]?.id;
    let issue=spec.issue;
    if(!issue&&d.mission===3){
      if(!d.station.length&&payload!=='hub')issue='Envie o núcleo primeiro';
      else if(payload==='probe')issue='Escolha um módulo em Cargas';
      else if(d.station.includes(payload))issue='Módulo já instalado';
    }
    set('Specs','Massa  '+(spec.mass/1000).toFixed(2).replace('.',',')+' t\nEmpuxo/peso  '+spec.twr.toFixed(2).replace('.',',')+'\nEstágios  '+spec.stages.length+'\n'+(d.mission===3?'Estação  '+d.station.length+'/4':'Combustível  '+spec.stages.reduce((s,g)=>s+g.fuel+g.boost,0)+' kg'));
    set('Issue',issue||(spec.twr<=1?'Empuxo baixo para decolar':d.mission?'Assistência disponível':'Pronto para o teste'));
    const suggestion=M.completeStages(d.design);
    $('Complete').hidden=!suggestion;
    $('Test').hidden=!!suggestion;$('Test').disabled=!!issue;
  }
  $('Complete').onclick=()=>{
    const next=M.completeStages(d.design);
    if(!next)return;
    const added=next.filter(item=>!d.design.includes(item)).map(o=>M.parts[o.id].name);
    remember();d.design=next;selected=-1;inspect();save();
    set('Pick',added.join(' + '));
  };
  $('Mission').onchange=()=>{d.mission=$('Mission').selectedIndex;inspect();save()};
  $('Template').onclick=()=>{
    remember();d.design=M.kit(d.mission);selected=-1;
    if(d.mission===3)d.design[0].id=['hub','lab','solar','dock'].find(id=>!d.station.includes(id))||'hub';
    inspect();save();
  };
  $('Parts').onclick=()=>catalog(false);$('Cargo').onclick=()=>catalog(true);
  $('Undo').onclick=()=>{if(history.length){d.design=JSON.parse(history.pop());selected=-1;inspect();save()}};
  $('Delete').onclick=()=>{if(selected>=0){remember();d.design.splice(selected,1);selected=-1;inspect();save()}};
  $('Clear').onclick=()=>{remember();d.design=[];selected=-1;inspect();save()};
  $('Scene').onpointerdown=e=>{
    if(spin)return;
    spin={pid:e.pointerId,x:e.clientX,a:rotation};$('Scene').setPointerCapture(e.pointerId);
  };
  $('Scene').onpointermove=e=>{
    if(spin?.pid===e.pointerId)rotation=spin.a+(e.clientX-spin.x)*.012;
  };
  $('Scene').onpointerup=e=>{
    if(spin?.pid!==e.pointerId)return;
    if(!d.flight&&!viewStation&&Math.abs(e.clientX-spin.x)<6){
      selected=scene.zones.findIndex(([a,b])=>e.clientY>=a&&e.clientY<=b);
      inspect();
    }
    spin=null;
  };
  $('Scene').onpointercancel=()=>spin=null;
  function screen(station=false){
    reset();chart=false;warp=1;carry=0;viewStation=station;
    $('Station').hidden=!!d.flight||!d.station.length;
    $('Camera').hidden=true;
    set('Station',station?'Oficina':'Estação');
    $('Modules').hidden=!station;
    if(station)set('Modules','Estação orbital  ·  '+d.station.length+'/4 módulos\n'+d.station.map(id=>M.parts[id].name).join('  ·  '));
    $('Map').hidden=true;$('Flight').hidden=!d.flight;$('Build').hidden=!!d.flight||station;
    rotation=d.flight?.launched ? .14 : .34;
    if(d.flight)hud();else{catalog(tab);inspect()}
  }
  $('Station').onclick=()=>screen(!viewStation);
  $('Test').onclick=()=>{d.flight=M.start(d.design,d.mission);screen();save()};
  $('Launch').onclick=()=>{d.flight.launched=true;save();hud()};
  function end(){
    const f=d.flight;if(!f)return;
    f.end||='Teste encerrado';
    const before=d.goals.length;
    M.finish(d);screen();
    dialog(f.end,'Altitude máxima  '+distance(f.peak)+'\nVelocidade máxima  '+Math.round(f.fast)+' m/s\nTempo  '+Math.round(f.time)+' s · '+f.drops+(f.drops===1?' separação':' separações')+
      (f.touch!=null?'\nContato lunar  '+f.touch.toFixed(1)+' m/s':'')+
      (f.mission===3?'\nEstação  '+d.station.length+'/4 módulos':'')+'\nNovas metas  '+(d.goals.length-before)+'  ·  Total '+d.goals.length+'/20',
      [['Oficina'],f.mission===3&&d.station.length?['Ver estação',()=>screen(true)]:['Metas',()=>$('Log').click()]]);
  }
  $('End').onclick=()=>dialog('Encerrar teste?','O projeto e as metas atingidas serão salvos.',[['Continuar'],['Encerrar',end]]);
  $('Warp').onclick=()=>{warp=warp===1?4:warp===4?8:warp===8?32:1;set('Warp',warp+'×')};
  $('Chart').onclick=()=>{chart=!chart;$('Map').hidden=!chart;hud()};
  $('Camera').onclick=()=>{
    const f=d.flight;
    if(!f?.lifted||chart||paused)return;
    f.rear=!f.rear;hud();save();
  };
  $('Auto').onclick=()=>{const f=d.flight;f.auto=!f.auto;if(!f.auto)f.throttle=f.burn||0;hud()};
  $('Drop').onclick=()=>{M.separate(d.flight);save();hud()};
  $('Throttle').oninput=()=>{if(!d.flight.auto)d.flight.throttle=Number($('Throttle').value)/100};
  $('Cut').onclick=()=>{const f=d.flight;f.auto=false;f.throttle=f.throttle?0:1;hud()};
  function steer(e){
    if(e.pointerId!==stick)return;
    const b=$('Stick').getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2;
    const r=b.width*.29,l=Math.max(r,Math.hypot(x,y));
    input.x=x/l;input.y=-y/l;
    $('Stick').firstElementChild.style.transform='translate('+input.x*r+'px,'+(-input.y*r)+'px)';
  }
  $('Stick').onpointerdown=e=>{
    if(d.flight.auto||stick!==null)return;
    stick=e.pointerId;$('Stick').setPointerCapture(stick);steer(e);
  };
  $('Stick').onpointermove=steer;
  $('Stick').onpointerup=$('Stick').onpointercancel=$('Stick').onlostpointercapture=e=>{if(stick===e.pointerId)reset()};
  window.addEventListener('keydown',e=>{
    if(!active||paused||!d.flight||e.repeat||e.ctrlKey||e.altKey)return;
    if(e.code==='KeyP')pause();
    if(e.code==='KeyM')$('Chart').click();
    if(e.code==='KeyC')$('Camera').click();
    if(e.code==='Space'){e.preventDefault();if(!d.flight.launched)$('Launch').click();else $('Cut').click()}
    keys.add(e.code);
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  function hud(){
    const f=d.flight,s=f.stages.at(-1),a=M.orbitInfo(f.p,f.v);
    const close=f.mission===2&&f.moon<100000;
    set('Telemetry',(close?'Lua  '+distance(Math.max(0,f.moon)):'Altitude  '+distance(M.norm(f.p)-M.R))+
      '\nVel.  '+Math.round(M.norm(f.v))+' m/s\nVertical  '+Math.round(M.dot(f.v,M.unit(f.p)))+' m/s\nComb.  '+Math.ceil(s.fuel+s.boost)+' kg\nEstágios  '+f.stages.length+' · '+Math.floor(f.time)+' s');
    const extra=f.mission===3?'Alvo  '+distance(f.stationGap)+'\nRelativa  '+(f.relative?.toFixed(1)??'—')+' m/s':
      f.mission===2?'Até a Lua  '+distance(f.moon??M.D-M.R-M.moonR):
      'Apogeu  '+distance(a.high)+'\nPerigeu  '+distance(a.low);
    set('Status',names[f.mission]+'\n'+extra);
    set('Warp',warp+'×');set('Chart',chart?'Câmera 3D':'Mapa orbital');
    $('Camera').hidden=!f.lifted||chart;
    set('Camera',f.rear?'Câmera lateral':'Câmera traseira');
    $('Launch').hidden=f.launched;$('Auto').hidden=f.mission===0;
    $('Drop').hidden=!f.launched||s===f.stages[0];$('Drop').disabled=f.auto;
    const spent=!s.fuel&&!s.boost&&!f.auto;
    $('Drop').classList.toggle('obHot',spent);
    set('Drop',spent?'Separar estágio vazio':'Separar');
    $('Stick').hidden=f.auto;$('Power').hidden=f.auto;
    $('Throttle').value=Math.round(100*f.throttle);
    set('ThrottleLabel','Potência  '+$('Throttle').value+'%');
    set('Auto',f.auto?'Assumir controle':'Ativar assistência');
    set('Cut',f.throttle?'Cortar':'Motor 100%');
  }
  function map(){
    const c=$('Map'),ctx=c.getContext('2d'),w=c.clientWidth,h=c.clientHeight;
    if(!w||!h)return;
    if(c.width!==w*2||c.height!==h*2){c.width=w*2;c.height=h*2}
    ctx.setTransform(2,0,0,2,0,0);ctx.fillStyle='#061326';ctx.fillRect(0,0,w,h);
    const f=d.flight,wide=f.mission===2||M.norm(f.p)>M.orbit*1.5;
    const k=Math.min(w*.205,h*.32)/Math.max(wide?M.D+M.moonR:M.orbit*1.18,M.norm(f.p)*1.12);
    const x=p=>w*.5+p[1]*k,y=p=>h*.5-p[0]*k;
    function circle(p,r,color,label,outline=false){
      ctx.beginPath();ctx.arc(x(p),y(p),r,0,Math.PI*2);ctx.strokeStyle=ctx.fillStyle=color;
      if(outline)ctx.stroke();else ctx.fill();
      if(label){ctx.font='bold 12px system-ui';ctx.fillStyle='white';ctx.fillText(label,x(p)+7,y(p)+15)}
    }
    const origin=[0,0];
    circle(origin,k*M.R,'#235787','Base');
    circle(origin,k*M.orbit,'#42809b','',true);
    if(wide){
      circle(origin,k*M.D,'#294669','',true);
      circle(M.target(f.time,true).p,k*M.moonR,'#bbc5d7','Lua');
    }
    if(d.station.length||f.mission===3)circle(M.target(f.time,false).p,4,'#ffb75b','Estação');
    ctx.beginPath();ctx.moveTo(x(f.p),y(f.p));ctx.strokeStyle='#5be7d7';ctx.setLineDash([4,4]);
    let pos=f.p,v=f.v;
    for(let i=1;i<=250;i++){
      const dt=wide?5:2;
      v=M.add(v,M.gravity(pos,f.time+(i-1)*dt),dt);pos=M.add(pos,v,dt);
      if(M.norm(pos)<M.R||M.norm(M.add(pos,M.target(f.time+i*dt,true).p,-1))<M.moonR)break;
      ctx.lineTo(x(pos),y(pos));
    }
    ctx.stroke();ctx.setLineDash([]);circle(f.p,5,'#72fff1','Nave');
    ctx.fillStyle='#89cfcf';ctx.fillText('Projeção sem motor nem arrasto',w*.5-94,h-57);
  }
  function loop(now){
    if(!active)return;
    frame=requestAnimationFrame(loop);
    const dt=M.clamp((now-last)*.001,0,.12);last=now;
    if(innerHeight>=innerWidth){pause();return}
    if(paused)return;
    const f=d.flight;
    if(f?.launched){
      carry+=dt*warp;
      const controls={x:input.x||Number(keys.has('KeyD'))-Number(keys.has('KeyA')),y:input.y||Number(keys.has('KeyW'))-Number(keys.has('KeyS'))};
      while(carry>=1/30&&!f.end){M.step(f,1/30,controls);carry-=1/30}
      if(f.end){end();return}
      if(now-checkpoint>1800){checkpoint=now;save()}
    }
    if(f)hud();
    if(chart)map();else scene.render(d,selected,rotation,viewStation);
  }
  async function open(){
    active=true;paused=false;const n=++request;
    $('Dialog').hidden=true;
    try{
      await loadSuite3D();if(!active||n!==request)return;
      scene=oficinaCena($('Scene'));screen();
      last=checkpoint=performance.now();
      scene.render(d,selected,rotation);
      if(d.flight?.launched)pause();
      frame=requestAnimationFrame(loop);
    }catch(e){console.error(e);dialog('Falha na cena 3D',e.message,[['Clube',()=>document.querySelector('#orbital [data-home]').click()]])}
  }
  function close(){
    active=false;request++;cancelAnimationFrame(frame);reset();save();
    scene?.dispose();scene=null;
  }
  window.addEventListener('blur',pause);
  window.addEventListener('pagehide',()=>{if(active)save()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&active){pause();save()}});
  return {open,close,summary};
})();
