const Jigsaw=(()=>{
  const $=id=>document.getElementById(id);
  const sizes=[10,20,30,50,100],columns=[5,5,6,10,10];
  const labels=['Cabana no lago','Serra entre nuvens','Praia ao amanhecer','Trilha na floresta','Vale verde',
    'Picos nevados','Horizonte dourado','Prado dos cervos','Passeio de barco','Deserto vermelho'];
  const photos=labels.map((name,i)=>({name,id:String(i+1).padStart(2,'0'),src:'assets/paisagens/'+String(i+1).padStart(2,'0')+'.jpg'}));
  const board=$('jgBoard');
  const last='jigsaw_last',personal='jigsaw_photo';
  let mode='classic';
  const key=(id,n,type=mode)=>(type==='classic'?'jigsaw_v1_':'sliding_v1_')+id+'_'+n;
  function progress(id,n,type=mode){
    const data=StorageBox.get(key(id,n,type));
    // As primeiras partidas de encaixe guardavam só a lista de peças colocadas.
    if(Array.isArray(data))return {placed:data,done:data.length===n};
    return data;
  }
  function savedMode(p){
    return p?.mode||(p?.id?'sliding':'classic');
  }
  let count=20,photo,img,cols,rows,tiles,moves,hint,drag,version=0,animation=0,numbers=false;
  function summary(){
    const p=StorageBox.get(last),type=savedMode(p),game=p?.id?progress(p.id,p.count,type):null;
    const resume=game&&!game.done;
    $('jigsawInfo').textContent=resume?(type==='classic'?'Encaixe · '+game.placed.length+'/'+p.count:'Deslizante · '+p.count+' peças'):'Encaixe ou deslizante';
    $('jigsawPlay').textContent=resume?'Continuar':'Jogar';
  }
  function gallery(){
    close();
    $('jgGame').hidden=true;$('jgGallery').hidden=false;
    $('jgError').textContent='';
    $('jigsaw').scrollTop=0;
    StorageBox.set(last,{count,mode});
    $('jgClassic').setAttribute('aria-pressed',String(mode==='classic'));
    $('jgSliding').setAttribute('aria-pressed',String(mode==='sliding'));
    $('jgModeTip').textContent=mode==='classic'?'Escolha peças no carrossel e encaixe sobre a foto.':'Deslize as peças usando o espaço vazio.';
    $('jgSizes').replaceChildren();
    for(const n of sizes){
      const btn=document.createElement('button');
      btn.textContent=n;btn.setAttribute('aria-label',n+' peças');
      btn.setAttribute('aria-pressed',String(n===count));
      btn.onclick=()=>{count=n;gallery()};
      $('jgSizes').append(btn);
    }
    const own=StorageBox.get(personal);
    $('jgPhotos').replaceChildren();
    for(const item of own?[own,...photos]:photos){
      const btn=document.createElement('button'),thumb=new Image(),caption=document.createElement('span');
      thumb.loading='lazy';thumb.alt='';thumb.src=item.src;
      const game=progress(item.id,count);
      caption.textContent=item.name;
      const status=document.createElement('b');
      status.textContent=game?.done?'✓ Completo':!game?count+' peças':mode==='classic'?
        game.placed.length+' / '+count+' peças':'Retomar · '+game.moves+' mov.';
      btn.append(thumb,caption,status);btn.onclick=()=>start(item);
      $('jgPhotos').append(btn);
    }
  }
  function load(src){
    return new Promise((resolve,reject)=>{
      const image=new Image();
      image.onload=()=>resolve(image);image.onerror=reject;image.src=src;
    });
  }
  async function importPhoto(){
    const file=$('jgFile').files[0];if(!file)return;
    $('jgFile').value='';
    const url=URL.createObjectURL(file),token=++version;
    try{
      const image=await load(url);
      if(token!==version)return;
      const c=document.createElement('canvas'),scale=Math.min(1,1440/Math.max(image.width,image.height));
      c.width=Math.max(1,Math.round(image.width*scale));c.height=Math.max(1,Math.round(image.height*scale));
      const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
      g.drawImage(image,0,0,c.width,c.height);
      const src=c.toDataURL('image/jpeg',.84);
      if(!src.startsWith('data:image/jpeg'))throw Error();
      const old=StorageBox.get(personal);
      const own={name:'Minha foto',id:old?.src===src?old.id:'local'+Date.now(),src};
      StorageBox.set(personal,own);
      if(old&&old.id!==own.id)for(const n of sizes)for(const type of ['classic','sliding'])StorageBox.set(key(old.id,n,type),null);
      await start(own);
    }catch{if(token===version)$('jgError').textContent='Não foi possível ler a foto. Tente uma imagem JPG ou PNG.'}
    finally{URL.revokeObjectURL(url)}
  }
  async function start(item){
    const token=++version;
    $('jgError').textContent='Carregando imagem…';
    let decoded;
    try{decoded=await load(item.src)}
    catch{
      if(token===version){gallery();$('jgError').textContent='Não foi possível abrir esta imagem.'}
      return;
    }
    if(token!==version)return;
    img=decoded;photo=item;
    cols=columns[sizes.indexOf(count)];rows=count/cols;
    if(img.width<img.height)[rows,cols]=[cols,rows];
    const game=progress(photo.id,count);
    if(mode==='classic')prepareClassic(game);
    else if(game){tiles=game.tiles.slice();moves=game.moves}
    else{shuffle();save()}
    hint=false;numbers=false;
    StorageBox.set(last,{id:photo.id,count,mode});
    $('jgGallery').hidden=true;$('jgPhotos').replaceChildren();$('jgGame').hidden=false;
    $('jgError').textContent='';$('jigsaw').scrollTop=0;
    const classic=mode==='classic';
    board.classList.toggle('classic',classic);
    board.setAttribute('aria-label',classic?'Escolha uma peça e toque no tabuleiro para encaixar.':'Quebra-cabeça deslizante. Use as setas para mover as peças.');
    $('jgControls').hidden=classic;
    $('jgRack').hidden=!classic;
    if(classic){
      const scale=Math.min(1,1440/Math.max(img.width,img.height));
      board.width=Math.max(1,Math.round(img.width*scale));board.height=Math.max(1,Math.round(img.height*scale));
      board.style.setProperty('--ratio',board.width/board.height);
    }else board.width=board.height=1000;
    render();
  }
  // Encaixe: cada borda é percorrida ao contrário pela peça vizinha.
  const ghost=$('jgDrag'),choices=$('jgChoices');
  let placed,remaining,page,selected,clue,pieceDrag;
  function prepareClassic(game){
    placed=new Set(game?.placed);
    remaining=game?.remaining?.slice()||Array.from({length:count},(_,i)=>i).filter(i=>!placed.has(i));
    if(!game?.remaining){
      for(let i=remaining.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [remaining[i],remaining[j]]=[remaining[j],remaining[i]];
      }
    }
    page=game?.page||0;selected=null;clue=false;
    saveClassic();
  }
  function saveClassic(){
    StorageBox.set(key(photo.id,count),{placed:[...placed],remaining:[...remaining],page,done:placed.size===count});
  }
  function outline(g,i,w,h){
    const x=i%cols,y=Math.floor(i/cols),tab=Math.min(w,h)*.19;
    const sign=k=>((k*17+Math.floor(k/3))%5<2?1:-1);
    g.moveTo(0,0);
    function edge(x,y,dx,dy,side){
      const d=Math.hypot(dx,dy),k=side*tab;
      const p=(a,b)=>[x+a*dx+b*k*dy/d,y+a*dy-b*k*dx/d];
      if(side){
        g.lineTo(...p(.38,0));
        g.bezierCurveTo(...p(.48,0),...p(.30,1),...p(.5,1));
        g.bezierCurveTo(...p(.70,1),...p(.52,0),...p(.62,0));
      }
      g.lineTo(x+dx,y+dy);
    }
    edge(0,0,w,0,y?-sign(i-cols):0);
    edge(w,0,0,h,x<cols-1?sign(i+31):0);
    edge(w,h,-w,0,y<rows-1?sign(i):0);
    edge(0,h,0,-h,x?-sign(i-1+31):0);
    g.closePath();
  }
  function drawClassic(){
    const g=board.getContext('2d'),w=board.width/cols,h=board.height/rows;
    const full=hint||placed.size===count;
    g.fillStyle='#fff7ea';g.fillRect(0,0,board.width,board.height);
    function image(){g.drawImage(img,0,0,board.width,board.height)}
    g.globalAlpha=full?1:.32;image();g.globalAlpha=1;
    if(full)return;
    function path(i){
      g.save();g.translate(i%cols*w,Math.floor(i/cols)*h);
      outline(g,i,w,h);g.restore();
    }
    // Todas as peças montadas compartilham um único recorte da fotografia.
    if(placed.size){
      g.save();g.beginPath();placed.forEach(path);g.clip();image();g.restore();
    }
    g.lineWidth=Math.max(1,Math.min(w,h)*.013);
    g.strokeStyle='#3225437a';g.beginPath();remaining.forEach(path);g.stroke();
    if(clue&&selected!==null){
      g.beginPath();path(selected);
      g.fillStyle='#ffda5288';g.fill();g.strokeStyle='#5b2abe';g.lineWidth*=3;g.stroke();
    }
  }
  function piece(canvas,i){
    const scale=150/Math.max(board.width/cols,board.height/rows);
    const w=board.width/cols*scale,h=board.height/rows*scale;
    canvas.width=canvas.height=220;
    const g=canvas.getContext('2d');
    g.translate(110-w/2,110-h/2);g.beginPath();outline(g,i,w,h);
    g.save();g.clip();g.drawImage(img,-(i%cols)*w,-Math.floor(i/cols)*h,w*cols,h*rows);g.restore();
    g.strokeStyle='white';g.lineWidth=3;g.stroke();
  }
  function cancelPiece(){pieceDrag=null;ghost.hidden=true}
  function selectPiece(i){
    selected=i;clue=false;
    for(const b of choices.children)b.setAttribute('aria-pressed',String(+b.dataset.piece===i));
    $('jgTip').textContent='Toque no lugar da peça ou use a dica.';
    drawClassic();
  }
  function dropPiece(x,y){
    if(mode!=='classic'||!img||hint||selected===null)return;
    const rect=board.getBoundingClientRect();
    const dx=(x-rect.left)*cols/rect.width-selected%cols-.5;
    const dy=(y-rect.top)*rows/rect.height-Math.floor(selected/cols)-.5;
    if(Math.abs(dx)>.62||Math.abs(dy)>.62){
      $('jgTip').textContent='Tente outro lugar ou toque em Dica.';return;
    }
    placed.add(selected);remaining.splice(remaining.indexOf(selected),1);
    selected=null;clue=false;page=Math.max(0,Math.min(page,Math.ceil(remaining.length/4)-1));
    saveClassic();renderClassic();
  }
  function turnPage(delta){
    if(pieceDrag||page+delta<0||(page+delta)*4>=remaining.length)return;
    page+=delta;selected=null;clue=false;saveClassic();renderClassic();
  }
  function bindPiece(b,i){
    b.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0||pieceDrag||hint)return;
      b.setPointerCapture(e.pointerId);
      pieceDrag={id:e.pointerId,x:e.clientX,y:e.clientY};
    };
    b.onpointermove=e=>{
      if(pieceDrag?.id!==e.pointerId)return;
      const dx=e.clientX-pieceDrag.x,dy=e.clientY-pieceDrag.y;
      if(pieceDrag.action!=='place'&&Math.hypot(dx,dy)>9){
        // Uma peça pode começar de lado e depois subir em direção à foto.
        pieceDrag.action=dy< -32||Math.abs(dx)<=Math.abs(dy)*1.6?'place':'swipe';
        if(pieceDrag.action==='place'){selectPiece(i);piece(ghost,i);ghost.hidden=false}
      }
      if(!ghost.hidden){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}
    };
    b.onpointerup=e=>{
      if(pieceDrag?.id!==e.pointerId)return;
      const {action,x}=pieceDrag;cancelPiece();
      if(action==='swipe'&&Math.abs(e.clientX-x)>25)turnPage(e.clientX<x?1:-1);
      else if(action==='place')dropPiece(e.clientX,e.clientY);
      else selectPiece(i);
    };
    b.onpointercancel=b.onlostpointercapture=cancelPiece;
    b.onclick=e=>{if(e.detail===0)selectPiece(i)};
  }
  function renderClassic(){
    const done=placed.size===count;
    $('jgCount').textContent=placed.size+' / '+count+' peças';
    $('jgHint').hidden=done;$('jgHint').textContent=hint?'Voltar':'Ver foto';
    $('jgHint').setAttribute('aria-pressed',String(hint));
    $('jgFinish').hidden=!done;$('jgRack').hidden=hint||done;
    $('jgTip').textContent=done?'':hint?'Foto de referência':'Deslize o carrossel para procurar peças. Arraste para a foto ou toque na peça e depois no lugar certo.';
    drawClassic();choices.replaceChildren();
    if(hint||done)return;
    for(const i of remaining.slice(page*4,page*4+4)){
      const b=document.createElement('button'),canvas=document.createElement('canvas');
      b.dataset.piece=i;b.setAttribute('aria-label','Peça '+(i+1));
      b.setAttribute('aria-pressed',String(i===selected));
      piece(canvas,i);b.append(canvas);bindPiece(b,i);choices.append(b);
    }
    $('jgPrev').disabled=page===0;$('jgNext').disabled=(page+1)*4>=remaining.length;
    $('jgPage').textContent='Grupo '+(page+1)+' de '+Math.ceil(remaining.length/4);
  }
  $('jgPrev').onclick=()=>turnPage(-1);
  $('jgNext').onclick=()=>turnPage(1);
  $('jgClue').onclick=()=>{
    if(selected===null)selectPiece(remaining[page*4]);
    clue=!clue;drawClassic();
  };
  board.onclick=e=>dropPiece(e.clientX,e.clientY);

  // O último índice representa a peça reservada para o final.
  const blank=()=>count-1;
  const solved=()=>tiles.every((id,i)=>id===i);
  function neighbours(i){
    const cells=[];
    if(i%cols>0)cells.push(i-1);
    if(i%cols<cols-1)cells.push(i+1);
    if(i>=cols)cells.push(i-cols);
    if(i+cols<count)cells.push(i+cols);
    return cells;
  }
  function shuffle(){
    tiles=Array.from({length:count},(_,i)=>i);
    let gap=blank(),prev=-1;
    // Partir da imagem pronta e usar apenas movimentos válidos garante solução.
    for(let k=0;k<count*6;k++){
      const options=neighbours(gap).filter(i=>i!==prev);
      const next=options[Math.floor(Math.random()*options.length)];
      tiles[gap]=tiles[next];tiles[next]=blank();
      prev=gap;gap=next;
    }
    if(solved()){
      const next=neighbours(gap)[0];
      tiles[gap]=tiles[next];tiles[next]=blank();
    }
    moves=0;
  }
  function save(){
    StorageBox.set(key(photo.id,count),{tiles:[...tiles],moves,done:solved()});
  }
  function draw(slide=null,amount=0,reveal=0,order=tiles){
    const g=board.getContext('2d'),size=board.width,w=size/cols,h=size/rows;
    const crop=Math.min(img.width,img.height),left=(img.width-crop)/2,top=(img.height-crop)/2;
    const sw=crop/cols,sh=crop/rows;
    if(hint||reveal===1){
      g.drawImage(img,left,top,crop,crop,0,0,size,size);return;
    }
    g.fillStyle='#262341';g.fillRect(0,0,size,size);
    const inset=size*.002;
    for(let i=0;i<count;i++){
      const id=order[i];
      if(id===blank()&&!reveal)continue;
      const shift=slide&&slide.cells.includes(i)?amount:0;
      const x=(i%cols+shift*(slide?.dx||0))*w,y=(Math.floor(i/cols)+shift*(slide?.dy||0))*h;
      if(id===blank())g.globalAlpha=reveal;
      g.drawImage(img,left+id%cols*sw,top+Math.floor(id/cols)*sh,sw,sh,x+inset,y+inset,w-2*inset,h-2*inset);
      g.globalAlpha=1;
      g.strokeStyle='#ffffff66';g.lineWidth=inset;
      g.strokeRect(x+inset*1.5,y+inset*1.5,w-3*inset,h-3*inset);
      if(numbers&&!reveal){
        const f=Math.min(w*.36,h*.36,size*.041);
        g.fillStyle='#171632c9';g.fillRect(x+inset,y+inset,f*1.65,f*1.3);
        g.fillStyle='#fff';g.font='bold '+f+'px system-ui';g.textAlign='center';g.textBaseline='middle';
        g.fillText(id+1,x+inset+f*.825,y+inset+f*.62);
      }
    }
  }
  function render(){
    if(mode==='classic'){renderClassic();return}
    const done=solved();
    $('jgCount').textContent=count+' peças';
    $('jgMoves').textContent=moves+(moves===1?' movimento':' movimentos');
    $('jgHint').hidden=done;$('jgHint').textContent=hint?'Voltar':'Ver foto';
    $('jgHint').setAttribute('aria-pressed',String(hint));
    $('jgNumbers').setAttribute('aria-pressed',String(numbers));
    $('jgNumbers').hidden=done||hint;
    $('jgFinish').hidden=!done;
    $('jgTip').textContent=done?'':hint?'Foto de referência':'Arraste ou toque numa peça na mesma linha ou coluna do espaço vazio.';
    draw(null,0,done?1:0);
  }
  function line(i){
    const gap=tiles.indexOf(blank());
    if(i<0||i>=count||i===gap)return null;
    const sameRow=Math.floor(i/cols)===Math.floor(gap/cols);
    if(!sameRow&&i%cols!==gap%cols)return null;
    const dir=Math.sign(gap-i),step=dir*(sameRow?1:cols),cells=[];
    for(let k=i;k!==gap;k+=step)cells.push(k);
    return {cells,dx:sameRow?dir:0,dy:sameRow?0:dir,step};
  }
  function animate(duration,paint,finish){
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){finish();return}
    const start=performance.now();
    function frame(t){
      const k=Math.min(1,Math.max(0,(t-start)/duration));
      if(k===1){animation=0;finish();return}
      paint(1-(1-k)**3);
      animation=requestAnimationFrame(frame);
    }
    animation=requestAnimationFrame(frame);
  }
  function move(slide,amount=0){
    if(!slide)return;
    // Salva antes da animação para não perder a jogada se a tela for fechada.
    const old=tiles;
    tiles=tiles.slice();
    for(const i of slide.cells)tiles[i+slide.step]=old[i];
    tiles[slide.cells[0]]=blank();
    moves++;save();
    animate(125,k=>draw(slide,amount+(1-amount)*k,0,old),()=>{
      if(!solved()){render();return}
      $('jgTip').textContent='Última peça!';
      animate(500,k=>draw(null,0,k),render);
    });
  }
  function blocked(){return mode!=='sliding'||!img||hint||animation||solved()}
  board.onpointerdown=e=>{
    if(blocked()||drag||!e.isPrimary||e.button!==0)return;
    const rect=board.getBoundingClientRect(),w=rect.width/cols,h=rect.height/rows;
    const x=Math.floor((e.clientX-rect.left)/w),y=Math.floor((e.clientY-rect.top)/h);
    if(x<0||x>=cols||y<0||y>=rows)return;
    const slide=line(y*cols+x);
    if(!slide)return;
    board.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,w,h,slide};
  };
  function offset(e){
    const {dx,dy}=drag.slide;
    return Math.max(0,Math.min(1,dx*(e.clientX-drag.x)/drag.w+dy*(e.clientY-drag.y)/drag.h));
  }
  board.onpointermove=e=>{
    if(drag?.id===e.pointerId)draw(drag.slide,offset(e));
  };
  board.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;
    const {x,y,slide}=drag,amount=offset(e);
    drag=null;
    if(Math.hypot(e.clientX-x,e.clientY-y)<6||amount>=.24)move(slide,amount);
    else draw();
  };
  board.onpointercancel=board.onlostpointercapture=e=>{
    if(e.pointerId===drag?.id){drag=null;draw()}
  };
  board.onkeydown=e=>{
    const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key];
    if(!step)return;
    e.preventDefault();
    if(blocked()||drag)return;
    const gap=tiles.indexOf(blank());
    if(neighbours(gap).includes(gap-step))move(line(gap-step));
  };
  function close(){
    version++;cancelAnimationFrame(animation);animation=0;drag=null;img=null;photo=null;
    cancelPiece();$('jgChoices').replaceChildren();
    board.width=board.height=1;
    $('jgPhotos').replaceChildren();$('jgGame').hidden=true;
  }
  function open(){
    const p=StorageBox.get(last);
    mode=savedMode(p);
    count=sizes.includes(p?.count)?p.count:20;
    const item=photos.find(x=>x.id===p?.id)||StorageBox.get(personal);
    if(item&&item.id===p?.id&&!progress(item.id,count)?.done)return start(item);
    gallery();
  }
  $('jgFile').onchange=importPhoto;
  $('jgClassic').onclick=()=>{mode='classic';gallery()};
  $('jgSliding').onclick=()=>{mode='sliding';gallery()};
  $('jgBack').onclick=$('jgMore').onclick=gallery;
  $('jgAgain').onclick=()=>{
    if(mode==='classic')prepareClassic(null);
    else{shuffle();save()}
    render();
  };
  $('jgHint').onclick=()=>{if(!animation&&!drag&&!pieceDrag){hint=!hint;render()}};
  $('jgNumbers').onclick=()=>{if(!animation&&!drag){numbers=!numbers;render()}};
  return {open,close,summary};
})();
