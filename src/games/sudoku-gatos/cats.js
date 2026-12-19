// Cada solução escolhe uma coluna por linha, sem vizinhos diagonais.
const Cats=(()=>{
  const colors=['#ed839e','#ffbf46','#72bcec','#8d78bf','#66c8aa','#f49868','#a4b551','#8a94ab',
    '#ba4969','#468568','#47569c','#bc7b3c'];
  const sizeFor=level=>Math.min(15,level+4);
  // Emparelha regiões distantes sem alterar as restrições do tabuleiro.
  function palette(n,zones){
    const ids=Array.from({length:n},(_,i)=>i);
    const paint=ids.map(i=>({color:colors[i],striped:false}));
    if(n<=colors.length)return paint;
    const neighbors=ids.map(()=>new Set());
    zones.forEach((z,i)=>{
      const x=i%n,y=Math.floor(i/n);
      for(let r=Math.max(0,y-1);r<=Math.min(n-1,y+1);r++)
        for(let c=Math.max(0,x-1);c<=Math.min(n-1,x+1);c++)
          neighbors[z].add(zones[r*n+c]);
    });
    const available=ids.slice(0,colors.length);
    for(const z of ids.slice(colors.length)){
      const index=available.findIndex(other=>!neighbors[z].has(other));
      const [partner]=available.splice(index<0?0:index,1);
      paint[z]={color:colors[partner],striped:true};
    }
    return paint;
  }
  const key='cats_v1';
  const $=id=>document.getElementById(id);
  let state;
  // Busca pela região com menos casas disponíveis. Para ao encontrar outra solução.
  function unique(n,zones,answer){
    const groups=answer.map(()=>[]);
    zones.forEach((z,i)=>groups[z].push(i));
    const placed=Array(n).fill(-2);
    let budget=2500;
    function different(remaining,cols,changed){
      if(!remaining)return changed;
      if(--budget<0)return true; // descarta tabuleiros muito caros de verificar
      let best,region;
      for(let z=0;z<n;z++){
        if(!(remaining&(1<<z)))continue;
        const choices=[];
        for(const i of groups[z]){
          const r=Math.floor(i/n),c=i%n;
          if(placed[r]>=0||cols&(1<<c))continue;
          if(Math.abs(placed[r-1]-c)===1||Math.abs(placed[r+1]-c)===1)continue;
          choices.push(i);
        }
        if(!choices.length)return false;
        if(!best||choices.length<best.length){best=choices;region=z}
        if(best.length===1)break;
      }
      for(const i of best){
        const r=Math.floor(i/n),c=i%n;
        placed[r]=c;
        if(different(remaining^(1<<region),cols|(1<<c),changed||i!==answer[region]))return true;
        placed[r]=-2;
      }
      return false;
    }
    return !different((1<<n)-1,0,false);
  }
  function generate(level){
    const n=sizeFor(level);
    let seed=level*78317+19;
    function random(size){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return Math.floor(seed/4294967296*size);
    }
    const cols=Array.from({length:n},(_,i)=>i);
    let answer;
    for(let attempt=0;attempt<350;attempt++){
      do{
        for(let i=n-1;i>0;i--){
          const j=random(i+1);
          [cols[i],cols[j]]=[cols[j],cols[i]];
        }
      }while(cols.some((c,r)=>Math.abs(c-cols[r-1])===1));
      answer=cols.map((c,r)=>r*n+c);
      const zones=Array(n*n).fill(-1),edges=[];
      function paint(i,color){
        zones[i]=color;
        for(const j of [i-n,i+n,i-1,i+1]){
          if(zones[j]===-1&&Math.abs(i%n-j%n)<=1)edges.push([j,color]);
        }
      }
      answer.forEach(paint);
      // Variar a expansão cria regiões pequenas que servem como pistas.
      const slow=Math.max(0,n-6+attempt%4),offset=random(n);
      while(edges.length){
        let k=random(edges.length);
        for(let t=0;t<(attempt<20?9:22)&&(edges[k][1]+offset)%n<slow;t++)k=random(edges.length);
        const [i,color]=edges[k];
        edges[k]=edges[edges.length-1];edges.pop();
        if(zones[i]===-1)paint(i,color);
      }
      if(unique(n,zones,answer))return {level,n,zones,answer};
    }
    const zones=Array(n*n).fill(n-1);
    answer.slice(0,-1).forEach((i,k)=>zones[i]=k);
    return {level,n,zones,answer};
  }
  function reset(board){
    state={...board,paint:palette(board.n,board.zones),lives:3,marks:[],cats:[]};
    $('board').replaceChildren();
    save();render();
    $('catZoom').hidden=board.n<8;
    $('catZoom').onclick=()=>setZoom(!state.zoom);
    setZoom(board.n>=8&&StorageBox.get('cats_zoom')===true);
  }
  function setZoom(enabled){
    const view=$('catWindow');
    state.zoom=enabled;
    if(state.n>=8)StorageBox.set('cats_zoom',enabled);
    $('catZoom').textContent=enabled?'Ver tudo':'Ampliar';
    $('catZoom').setAttribute('aria-pressed',String(enabled));
    $('catPan').hidden=!enabled;
    view.classList.toggle('expanded',enabled);
    view.scrollLeft=enabled?(view.scrollWidth-view.clientWidth)/2:0;
    view.scrollTop=enabled?(view.scrollHeight-view.clientHeight)/2:0;
  }
  // Salva o desafio desbloqueado. Cada entrada começa uma nova tentativa.
  function save(){
    const {level,n,zones,answer}=state;
    StorageBox.set(key,{level,n,zones,answer});
  }
  function status(){
    const saved=StorageBox.get(key);
    // Compatibilidade com partidas antigas salvas na tela de vitória.
    if(saved?.cats && saved.cats.length===saved.n)return {level:saved.level+1};
    return saved;
  }
  function open(){
    const saved=status();
    const level=saved?.level||1;
    reset(saved?.zones&&saved.n===sizeFor(level)?saved:generate(level));
  }
  function play(i,mark=false){
    const s=state;
    if(!s.lives||s.cats.length===s.n||s.cats.includes(i))return;
    if(s.marks.includes(i))s.marks=s.marks.filter(j=>j!==i);
    else if(mark)s.marks.push(i);
    if(!mark){
      if(s.answer.includes(i))s.cats.push(i);
      else{s.lives--;s.marks.push(i)}
    }
    if(s.cats.length===s.n)StorageBox.set(key,{level:s.level+1});
    render(i);
  }
  function bindCell(cell,i){
    let press;
    const board=state;
    const active=()=>state===board&&cell.isConnected&&!$('cats').hidden;
    function cancel(){
      if(!press)return;
      clearTimeout(press.timer);
      cell.classList.remove('holding');
      press=null;
    }
    function moved(e){
      return Math.hypot(e.clientX-press.x,e.clientY-press.y)>9;
    }
    cell.oncontextmenu=e=>e.preventDefault();
    cell.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0||press)return;
      const pending=board.pending;
      const doubleTap=pending?.index===i;
      if(pending){
        clearTimeout(pending.timer);
        board.pending=null;
        if(!doubleTap)play(pending.index,true);
      }
      cell.setPointerCapture(e.pointerId);
      cell.classList.add('holding');
      press={doubleTap,id:e.pointerId,x:e.clientX,y:e.clientY,timer:setTimeout(()=>{
        cancel();
        if(active())play(i,true);
      },450)};
    };
    cell.onpointermove=e=>{
      if(press?.id===e.pointerId&&moved(e))cancel();
    };
    cell.onpointercancel=cell.onlostpointercapture=cancel;
    cell.onpointerup=e=>{
      if(press?.id!==e.pointerId)return;
      const tap=!moved(e);
      const doubleTap=press.doubleTap;
      cancel();
      if(!tap||!active())return;
      if(doubleTap){play(i);return}
      // Só alterna o X se não houver outro toque na mesma casa.
      board.pending={index:i,timer:setTimeout(()=>{
        board.pending=null;
        if(active())play(i,true);
      },300)};
    };
    // Ativação pelo teclado ou leitor de tela, sem repetir o toque físico.
    cell.onclick=e=>{if(e.detail===0)play(i)};
    cell.onkeydown=e=>{
      if(e.key.toLowerCase()==='x'){e.preventDefault();play(i,true)}
    };
  }
  function render(changedIndex){
    const {level,n,cats,lives,marks,zones}=state;
    $('catLevel').textContent='Fase '+level+' · '+n+'×'+n;
    $('catRegions').textContent=n>colors.length?'Regiões listradas e lisas da mesma cor contam separadamente.':'';
    $('catRegions').hidden=n<=colors.length;
    $('catCount').textContent=cats.length+' / '+n;
    $('hearts').textContent='♥'.repeat(lives)+'♡'.repeat(3-lives);
    $('hearts').setAttribute('aria-label',lives+' vidas');
    const grid=$('board');
    grid.style.setProperty('--n',n);
    grid.classList.toggle('dense',n>=10);
    // Preserva os gestos pendentes nas outras casas durante uma jogada.
    const start=changedIndex??0,end=changedIndex===undefined?zones.length:start+1;
    for(let i=start;i<end;i++){
      const z=zones[i];
      let cell=grid.children[i];
      if(!cell){
        cell=document.createElement('button');
        grid.append(cell);
      }
      const cat=cats.includes(i),mark=marks.includes(i);
      cell.style.backgroundColor=state.paint[z].color;
      cell.classList.toggle('striped',state.paint[z].striped);
      cell.setAttribute('aria-label','Linha '+(1+Math.floor(i/n))+', coluna '+(1+i%n)+', região '+(z+1)+(cat?', gato':mark?', marcada':''));
      cell.innerHTML=cat?'<svg viewBox="0 0 100 100"><use href="#kitty"/></svg>':mark?'×':'';
      cell.disabled=cat;
      if(!cell.onpointerdown)bindCell(cell,i);
    }
    const won=cats.length===n;
    $('catEnd').hidden=!won&&lives>0;
    $('catResult').textContent=won?'Todos os gatos encontrados!':'Acabaram as vidas';
    $('catNext').textContent=won?'Próxima fase':'Tentar de novo';
    $('catNext').onclick=()=>reset(won?generate(level+1):{level,n,zones,answer:state.answer});
  }
  return {open,status,generate};
})();
