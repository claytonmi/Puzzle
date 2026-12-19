const StorageBox=(()=>{
  const memory=new Map();
  let temporary=false;
  function warn(){temporary=true;document.getElementById('storageWarning').hidden=false}
  function get(key){
    let raw=memory.get(key);
    if(!temporary)try{raw=localStorage.getItem(key)??raw}catch{warn()}
    try{return JSON.parse(raw??'null')}catch{return null}
  }
  function set(key,data){
    const raw=JSON.stringify(data);
    memory.set(key,raw);
    try{localStorage.setItem(key,raw)}catch{warn()}
  }
  return {get,set};
})();
// Mantém a preferência anterior do Céu de Fogo em toda a coletânea.
window.SuiteFPS=(()=>{
  const key='ceu-de-fogo-fps';
  let enabled=StorageBox.get(key)!==0,page='',request=0,start=null,frames=0;
  const el=id=>document.getElementById(id);
  function sample(t){
    if(start===null){start=t;return}
    frames++;
    if(t-start<1000)return;
    const fps=Math.round(frames*1000/(t-start));
    const label=el(page+'Fps');
    label.textContent=fps+' FPS';
    label.style.color=fps>=55?'#a4f68c':fps>=30?'#ffda72':'#ff9683';
    frames=0;start=t;
  }
  function loop(t){
    sample(t);
    request=requestAnimationFrame(loop);
  }
  function refresh(){
    cancelAnimationFrame(request);
    start=null;frames=0;
    el('fpsToggle').setAttribute('aria-pressed',String(enabled));
    for(const name of ['home','app','cats','jigsaw','bridges','rescue','train','impulse','sling','orbital']){
      const label=el(name+'Fps');
      label.hidden=name!=='home'&&!enabled;
      label.textContent=enabled?'— FPS':'Desligado';
      label.style.color='';
      label.title='Frequência dos quadros do navegador';
    }
    // O ônibus usa o próprio loop. O avião e o helicóptero mantêm o painel detalhado.
    if(enabled&&!document.hidden&&['home','cats','jigsaw','bridges','rescue','train','impulse','sling','orbital'].includes(page))request=requestAnimationFrame(loop);
  }
  function set(value){
    enabled=value;
    StorageBox.set(key,Number(enabled));
    refresh();
  }
  el('fpsToggle').onclick=()=>set(!enabled);
  document.addEventListener('visibilitychange',refresh);
  return {get enabled(){return enabled},set,show(name){page=name;refresh()},
    busFrame(t){if(enabled&&page==='app')sample(t)}};
})();
let suite3DReady;
function loadSuite3D(){
  if(window.ImpulsoTHREE)return Promise.resolve();
  if(!suite3DReady)suite3DReady=new Promise((ok,fail)=>{
    const script=document.createElement('script');script.src='assets/vendor/impulso-lib.js';
    script.onload=ok;
    script.onerror=()=>{suite3DReady=null;fail(Error('Não consegui abrir os recursos 3D.'))};
    document.head.appendChild(script);
  });
  return suite3DReady;
}
async function flightFullscreen(){
  const view=document.getElementById('flight');
  if(view.hidden||document.fullscreenElement||!view.requestFullscreen)return;
  try{
    await view.requestFullscreen({navigationUI:'hide'});
    if(document.fullscreenElement===view)await screen.orientation?.lock?.('landscape');
  }catch{/* Ainda é possível jogar girando o celular manualmente. */}
}
function initSuite(bus){
  const $=id=>document.getElementById(id);
  let active='home';
  let flightFrame;
  function syncFlight(){
    const game=flightFrame?.contentWindow;
    if(!game?.setFlightActive)return;
    const playing=active==='flight'&&!document.hidden;
    game.setFlightActive(playing);
    if(playing)game.focus();
  }
  function openFlight(){
    if(flightFrame){syncFlight();return}
    // srcdoc mantém os saves na origem da coletânea e isola os dois loops de jogo.
    flightFrame=document.createElement('iframe');
    flightFrame.title='Céu de Fogo';
    flightFrame.onload=()=>{
      if(!flightFrame.contentWindow?.setFlightActive||!flightFrame.contentWindow?.hLoad){
        flightFrame.remove();flightFrame=null;
        $('flightWait').textContent='Não foi possível carregar o jogo. Volte ao menu e tente de novo.';
        return;
      }
      $('flightWait').hidden=true;
      syncFlight();
    };
    flightFrame.srcdoc=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
      <style>html,body{margin:0;height:100%;overflow:hidden;background:#1c2419;touch-action:none;user-select:none;-webkit-touch-callout:none}
      canvas{position:absolute;display:block;touch-action:none}</style></head>
      <body><canvas id="game"></canvas>
      <script src="src/games/ceu-de-fogo/config.js"></script>
      <script src="src/games/ceu-de-fogo/game.js"></script>
      <script src="src/games/ceu-de-fogo/heli.js"></script></body></html>`;
    $('flightArea').append(flightFrame);
  }
  const expand=$('expandFlight');
  expand.hidden=!$('flight').requestFullscreen;
  expand.onclick=()=>document.fullscreenElement?document.exitFullscreen():flightFullscreen();
  document.addEventListener('fullscreenchange',()=>{
    expand.textContent=document.fullscreenElement?'Reduzir':'Tela cheia';
  });
  function navigate(page){
    if(active==='app')bus.pause();
    if(active==='jigsaw')Jigsaw.close();
    if(active==='bridges')Bridges.close();
    if(active==='rescue')Rescue.close();
    if(active==='train')Ferrovia.close();
    if(active==='impulse')Impulso.close();
    if(active==='sling')Estilingue.close();
    if(active==='orbital')Oficina.close();
    if(active==='flight'&&document.fullscreenElement===$('flight'))document.exitFullscreen().catch(()=>{});
    active=page;
    window.SuiteFPS.show(page);
    if(page!=='flight')syncFlight();
    for(const name of ['home','app','cats','flight','jigsaw','bridges','rescue','train','impulse','sling','orbital'])$(name).hidden=page!==name;
    document.title=page==='flight'?'Céu de Fogo':page==='app'?'Puzzle Jam Buss':page==='cats'?'Sudoku de Gatos':'Clube Puzzle';
    if(page==='flight')openFlight();
    if(page==='app')bus.open();
    if(page==='cats')Cats.open();
    if(page==='jigsaw'){document.title='Quebra-cabeça';Jigsaw.open()}
    if(page==='bridges'){document.title='Pontes do Vale';Bridges.open()}
    if(page==='rescue'){document.title='Brigada Aérea';Rescue.open()}
    if(page==='train'){document.title='Controle Ferroviário';Ferrovia.open()}
    if(page==='impulse'){document.title='Impulso 3D';Impulso.open()}
    if(page==='sling'){document.title='Voo de Estilingue';Estilingue.open()}
    if(page==='orbital'){document.title='Oficina Orbital';Oficina.open()}
    if(page==='home'){
      Estilingue.summary();
      Oficina.summary();
      Impulso.summary();
      Ferrovia.summary();
      Rescue.summary();
      Bridges.summary();
      Jigsaw.summary();
      const cat=Cats.status(),trip=StorageBox.get('ej_trip_v1');
      const level=trip?.level||StorageBox.get('ej_level')||1;
      $('busInfo').textContent='Fase '+level+(trip?' · '+trip.queue.length+' na fila':'');
      $('catsInfo').textContent='Fase '+(cat?.level||1);
      $('busPlay').textContent=trip?'Continuar':'Jogar';
      $('catsPlay').textContent='Jogar';
      const flight=StorageBox.get('ceu-de-fogo-save'),heli=StorageBox.get('ceu-de-fogo-heli');
      const scene=flightFrame?.contentWindow?.game?.scene;
      const paused=['play','pause','heli','hangar'].includes(scene);
      $('flightInfo').textContent=paused?'Voo em pausa':flight?'Região '+(flight.ri+1)+' · '+flight.score+' pts':
        heli?.done?.length?'Missões cumpridas: '+heli.done.length:'Avião e helicóptero';
      $('flightPlay').textContent=paused?'Retomar':'Jogar';
    }
  }
  $('openBus').onclick=()=>navigate('app');
  $('openCats').onclick=()=>navigate('cats');
  $('openFlight').onclick=()=>navigate('flight');
  $('openJigsaw').onclick=()=>navigate('jigsaw');
  $('openBridges').onclick=()=>navigate('bridges');
  $('openRescue').onclick=()=>navigate('rescue');
  $('openTrain').onclick=()=>navigate('train');
  $('openImpulse').onclick=()=>navigate('impulse');
  $('openSling').onclick=()=>navigate('sling');
  $('openOrbital').onclick=()=>navigate('orbital');
  document.querySelectorAll('[data-home]').forEach(b=>b.onclick=()=>navigate('home'));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')navigate('home');
    if(!e.repeat&&e.code==='KeyF'&&!e.ctrlKey&&!e.altKey&&!e.metaKey)window.SuiteFPS.set(!window.SuiteFPS.enabled);
  });
  window.addEventListener('pagehide',()=>{if(active==='app')bus.save()});
  document.addEventListener('visibilitychange',()=>{
    if(active==='flight')syncFlight();
    if(document.hidden&&active==='app')bus.save();
  });
  navigate('home');
}
