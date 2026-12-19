{
const COLORS=[
 {c:'#ff303d',d:'#ac0733',l:'#ff9a9a'},{c:'#237bff',d:'#123ab5',l:'#9cc3ff'},
 {c:'#38d92d',d:'#078845',l:'#94f0b4'},{c:'#ffda09',d:'#df8000',l:'#fff09a'},
 {c:'#a036ff',d:'#6d1fb8',l:'#dbb4ff'},{c:'#ff7910',d:'#b8480a',l:'#ffc195'},
 {c:'#ff369f',d:'#a8135c',l:'#ffb0d6'},{c:'#03d6de',d:'#0b7680',l:'#9ff0f5'}];
const LANES=6;
const CAP={2:LANES,3:2*LANES,4:3*LANES};
const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
const cv=document.getElementById('cv'),lotLayer=document.createElement('canvas');
let ctx=cv.getContext('2d'),lotDirty=true;
const $=id=>document.getElementById(id);
let W=0,H=0,DPR=1,LAY={},S=null,lastT=0;

function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const save=StorageBox.set,load=StorageBox.get;
let running=false,changed=false;
function checkpoint(){
  if(!S||!running)return;
  changed=false;
  if(S.over&&!S.queue.length){save('ej_trip_v1',null);return}
  // Movimentos em curso são retomados no destino, sem repetir o embarque.
  const vehicles=S.vehicles.map(({id,x,y,len,dir,cap,color,filled,slot,state})=>({
    id,x,y,len,dir,cap,color,filled,slot,
    state:state==='move'?'slot':state==='leave'?'gone':state
  }));
  const {level,cols,rows,grid,queue,total,nSlots,speed,mode,over}=S;
  save('ej_trip_v1',{level,cols,rows,grid,queue,total,nSlots,speed,mode,over,vehicles});
}
function resumeTrip(trip){
  S={...trip,parts:[],slots:Array(trip.nSlots).fill(null),rowOffset:0,boardT:0};
  for(const v of S.vehicles){
    Object.assign(v,{flash:0,pop:0,bump:null,tw:null,wait:.15});
    if(v.state==='slot'||v.state==='full')S.slots[v.slot]=v;
  }
  lastCnt=-1;setMode(S.mode);
  $('lvl').textContent='Fase '+S.level;
  $('spd').textContent='x'+S.speed;
  if(S.over)lose();
}

function params(L){
  const target=Math.min(60,36+Math.floor((L-1)*1.5));
  const cells=Math.round(target*2.7);
  const cols=Math.round(Math.sqrt(cells)),rows=Math.ceil(cells/cols);
  return {cols,rows,cells,target,nColors:Math.min(4+Math.floor((L-1)/3),8)};
}

// Verifica se o retângulo restante comporta n veículos em linhas ou colunas.
function fits(w,h,n){
  const strips=(length,count)=>count*Math.ceil(length/4)<=n && n<=count*Math.floor(length/2);
  return strips(w,h)||strips(h,w);
}

function newLevel(L){
  changed=true;
  const p=params(L),rnd=rng(L*7919+13),grid=new Array(p.cols*p.rows).fill(-1),vs=[];
  const pick=list=>list[Math.floor(rnd()*list.length)];
  let left=0,top=0,w=p.cols,h=p.rows;
  // Cada faixa externa pode sair pelas duas pontas antes de liberar a próxima.
  while(vs.length<p.target){
    const options=[];
    for(const vertical of [false,true]){
      const length=vertical?h:w;
      for(let n=Math.ceil(length/4);n<=Math.floor(length/2);n++){
        if(fits(w-Number(vertical),h-Number(!vertical),p.target-vs.length-n))
          options.push({vertical,length,n});
      }
    }
    const {vertical,length,n}=pick(options);
    const far=rnd()<.5;
    const fixed=vertical?left+(far?w-1:0):top+(far?h-1:0);
    let low=vertical?top:left,high=low+length-1;
    const sizes=Array(n).fill(2);
    for(let extra=length-2*n;extra>0;extra--){
      let i=Math.floor(rnd()*n);
      while(sizes[i]===4)i=(i+1)%n;
      sizes[i]++;
    }
    for(const len of sizes){
      const reverse=rnd()<.5,tail=reverse?high-len+1:low+len-1;
      const dir=vertical?(reverse?2:0):(reverse?1:3);
      vs.push({x:vertical?fixed:tail,y:vertical?tail:fixed,len,dir,filled:0,
        state:'lot',slot:-1,flash:0,pop:0,bump:null,tw:null});
      if(reverse)high-=len;else low+=len;
    }
    if(vertical){w--;if(!far)left++}
    else{h--;if(!far)top++}
  }
  // Mantém a ocupação proporcional à fase, inclusive quando a grade aumenta.
  for(let extra=grid.length-p.cells;extra>0;extra--)pick(vs.filter(v=>v.len>2)).len--;
  vs.reverse().forEach((v,id)=>{
    v.id=id;v.cap=CAP[v.len];
    const [dx,dy]=DIRS[v.dir];
    for(let k=0;k<v.len;k++)grid[(v.y+dy*k)*p.cols+v.x+dx*k]=id;
  });
  const cl=vs.map((v,i)=>i%p.nColors);
  for(let i=cl.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[cl[i],cl[j]]=[cl[j],cl[i]]}
  vs.forEach((v,i)=>v.color=cl[i]);
  // Agrupa apenas saídas próximas para caber nas sete vagas iniciais.
  const order=[...vs].reverse(),q=[];
  for(let i=0;i<order.length;i+=5){
    const groups=new Map();
    for(const v of order.slice(i,i+5)){
      groups.set(v.color,(groups.get(v.color)||0)+v.cap);
    }
    for(const [color,seats] of groups)q.push(...Array(seats).fill(color));
  }
  const nSlots=+(load('ej_slots')||0)||7;
  S={level:L,cols:p.cols,rows:p.rows,grid,vehicles:vs,queue:q,total:q.length,nSlots,slots:new Array(nSlots).fill(null),
     parts:[],rowOffset:0,boardT:0,mode:null,over:false,speed:S?S.speed:(load('ej_speed')===2?2:1)};
  lastCnt=-1;
  $('lvl').textContent='Fase '+L;
  setMode(null);layout();
}

let pixelLimit=2,slowTime=0,fastTime=0;
function resizeBuffer(){
  DPR=Math.min(window.devicePixelRatio||1,pixelLimit,Math.sqrt(1500000/Math.max(1,W*H)));
  cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  lotDirty=dirty=true;
}
function resize(){
  const r=cv.getBoundingClientRect();
  W=r.width;H=r.height;resizeBuffer();layout();
}
function adaptResolution(ms){
  if(ms<=0||ms>250)return;
  // Usa apenas quadros animados. A recuperação é mais lenta para evitar oscilações.
  slowTime=Math.max(0,slowTime+(ms>22?ms:-ms));
  fastTime=Math.max(0,fastTime+(ms<18?ms:-2*ms));
  if(slowTime>=1500&&DPR>1){
    pixelLimit=Math.max(1,DPR-.25);
  }else if(fastTime>=8000&&pixelLimit<2){
    pixelLimit=Math.min(2,pixelLimit+.25);
  }else return;
  slowTime=fastTime=0;resizeBuffer();
}
function layout(){
  if(!S||!W||H<60)return;
  lotDirty=dirty=true;
  const qTop=0,qH=Math.min(H*.235,W*.45),sp=Math.min(W/32,qH/12.8);
  const slotTop=qH,slotH=Math.min(H*.14,W*.24);
  const roadTop=slotTop+slotH,roadH=Math.min(H*.092,W*.15);
  const lotTop=roadTop+roadH+8,lotH=H-6-lotTop,lotW=W-16;
  const cell=Math.min(lotW/S.cols,lotH/S.rows);
  LAY={qTop,qH,sp,slotTop,slotH,roadTop,roadH,lotTop,lotH,cell,lx:(W-cell*S.cols)/2,ly:lotTop+(lotH-cell*S.rows)/2};
  buildPath();
  S.vehicles.forEach(v=>{if(v.state==='slot'||v.state==='full'){Object.assign(v,slotGeom(v))}});
}
function buildPath(){
  const {qH,sp}=LAY, x=W*.36,y=qH/2,r=qH*.26;
  const a=W*.52,b=Math.PI*r;
  // Seis faixas seguem a mesma curva, com raios diferentes.
  LAY.path=(d,lane)=>{
    const R=r+(lane-(LANES-1)/2)*sp*.9;
    if(d<a)return [x+a-d,y+R];
    if(d<a+b){
      const t=(d-a)/r;
      return [x-R*Math.sin(t),y+R*Math.cos(t)];
    }
    return [x+d-a-b,y-R];
  };
  LAY.end=a+b+W-x+sp;
  LAY.count=LANES*Math.ceil(LAY.end/sp);
}
function posAt(index){
  const boarded=S.total-S.queue.length;
  const seat=boarded+index;
  // A próxima fileira só avança quando a anterior termina de embarcar.
  const row=Math.floor(seat/LANES);
  const advance=Math.floor(boarded/LANES)-S.rowOffset;
  return LAY.path((row-advance+.65)*LAY.sp,seat%LANES);
}
function lotGeom(v){
  const c=LAY.cell,[dx,dy]=DIRS[v.dir],fx=v.x+dx*(v.len-1),fy=v.y+dy*(v.len-1);
  return{px:LAY.lx+((v.x+fx)/2+.5)*c,py:LAY.ly+((v.y+fy)/2+.5)*c,a:v.dir*Math.PI/2,L:v.len*c-c*.13,w:c*.82,al:1};
}
// As vagas apontam para a saída do seu lado da pista.
function exitSide(slot){return slot<S.nSlots/2?-1:1}
function slotGeom(v){
  const sw=W/S.nSlots,h=Math.min(LAY.slotH*.66,sw*1.35);
  return {px:sw*(v.slot+.5),py:LAY.slotTop+LAY.slotH*.415,a:exitSide(v.slot)*.18,
    L:h*(.58+.095*v.len),w:Math.min(sw*.51,h*.46),al:1};
}

// ---------- ações ----------
function freeSlot(){return S.slots.findIndex(s=>s===null)}
function tap(px,py){
  if(!S||S.over)return;
  const gx=Math.floor((px-LAY.lx)/LAY.cell),gy=Math.floor((py-LAY.ly)/LAY.cell);
  if(gx<0||gy<0||gx>=S.cols||gy>=S.rows)return;
  const id=S.grid[gy*S.cols+gx];if(id<0)return;
  const v=S.vehicles[id];if(v.state!=='lot'||v.bump)return;
  const slot=freeSlot();
  if(S.mode==='heli'){
    if(slot<0){toast('Todas as vagas estão ocupadas');return}
    setMode(null);send(v,slot,true);return;
  }
  const [dx,dy]=DIRS[v.dir];let k=0,blk=-1;
  for(let cx=v.x+dx*v.len,cy=v.y+dy*v.len;cx>=0&&cy>=0&&cx<S.cols&&cy<S.rows;cx+=dx,cy+=dy){k++;const o=S.grid[cy*S.cols+cx];if(o>=0){blk=o;break}}
  if(blk>=0){v.bump={t:0,dur:.18+.05*k,dist:(k-1)*LAY.cell+LAY.cell*.1,hit:blk};buzz();return}
  if(slot<0){v.bump={t:0,dur:.22,dist:LAY.cell*.18};toast('Todas as vagas estão ocupadas');buzz();return}
  send(v,slot,false);
}
function send(v,slot,heli){
  lotDirty=changed=true;
  S.slots[slot]=v;v.slot=slot;
  for(let i=0;i<S.grid.length;i++)if(S.grid[i]===v.id)S.grid[i]=-1;
  const g=lotGeom(v);Object.assign(v,g);v.state='move';
  const fly=()=>{v.tw={t:0,dur:heli?.65:.42,from:snap(v),to:slotGeom(v),ease:eio,lift:heli?.45:0,done:()=>{v.state='slot';Object.assign(v,slotGeom(v))}}};
  if(heli){fly();return}
  const [dx,dy]=DIRS[v.dir],c=LAY.cell,R=LAY.lx+S.cols*c,B=LAY.ly+S.rows*c;
  const dist=(dx>0?R-g.px:dx<0?g.px-LAY.lx:dy>0?B-g.py:g.py-LAY.ly)+g.L*.3;
  v.tw={t:0,dur:Math.max(.12,dist/(c*16)),from:g,to:{...g,px:g.px+dx*dist,py:g.py+dy*dist},ease:k=>k*k*(2-k)*.5+k*.5,done:fly};
}
const snap=v=>({px:v.px,py:v.py,a:v.a,L:v.L,w:v.w,al:v.al});
const eio=k=>k<.5?2*k*k:1-((-2*k+2)**2)/2;

function boardOne(){
  if(!S.queue.length)return false;
  const col=S.queue[0];let best=null;
  for(const v of S.slots)if(v&&v.state==='slot'&&v.color===col&&v.filled<v.cap&&(!best||v.filled>best.filled))best=v;
  if(!best)return false;
  const p=posAt(0);
  S.queue.shift();changed=true;
  if((S.total-S.queue.length)%LANES===0)S.rowOffset++;
  best.filled++;best.pop=.12;
  S.parts.push({x:p[0],y:p[1],v:best,t:0,col});
  if(best.filled>=best.cap){best.state='full';best.wait=.38}
  return true;
}

// ---------- bônus (todos grátis) ----------
function setMode(m){dirty=true;S&&(S.mode=m);document.querySelectorAll('.bo').forEach(b=>b.classList.toggle('on',b.dataset.b==='heli'&&m==='heli'))}
// Distribui por tamanho e coloca as cores mais próximas do embarque nas saídas.
function arrangeLot(lot){
  const priority=new Map();
  S.queue.forEach((color,i)=>{if(!priority.has(color))priority.set(color,i)});
  const bySize=lot.slice().sort((a,b)=>b.len-a.len);
  let best=[],score=-1;
  function consider(plan){
    const moved=plan.filter(({v,x,y,dir})=>{
      const [dx,dy]=DIRS[dir], [ox,oy]=DIRS[v.dir];
      return dir%2!==v.dir%2 || 2*x+dx*(v.len-1)!==2*v.x+ox*(v.len-1)
        || 2*y+dy*(v.len-1)!==2*v.y+oy*(v.len-1);
    }).length;
    if(moved>score){best=plan;score=moved}
  }
  for(const vertical of [true,false]){
    const count=vertical?S.cols:S.rows,depth=vertical?S.rows:S.cols;
    const lanes=Array.from({length:count},()=>({space:depth,cars:[]}));
    for(const v of bySize){
      const lane=lanes.find(l=>l.space>=v.len);
      if(!lane)break;
      lane.space-=v.len;lane.cars.push(v);
    }
    if(lanes.reduce((n,l)=>n+l.cars.length,0)!==lot.length)continue;
    for(let attempt=0;attempt<4;attempt++){
      const plan=[];
      lanes.forEach(({space,cars},i)=>{
        cars.sort((a,b)=>priority.get(a.color)-priority.get(b.color));
        const line=(i+attempt)%count,reverse=(i+attempt)%2===1;
        let offset=Math.floor(space/2);
        for(const v of cars){
          offset+=v.len;
          const tail=reverse?depth-offset:offset-1;
          plan.push({v,x:vertical?line:tail,y:vertical?tail:line,dir:vertical?(reverse?2:0):(reverse?1:3)});
        }
      });
      consider(plan);
    }
  }
  // Em pátios muito cheios, espelhar preserva os caminhos de saída originais.
  if(!best.length){
    consider(lot.map(v=>({v,x:S.cols-1-v.x,y:S.rows-1-v.y,dir:(v.dir+2)%4})));
  }
  S.grid.fill(-1);
  for(const {v,x,y,dir} of best){
    Object.assign(v,{x,y,dir,bump:null,flash:0,pop:.2});
    const [dx,dy]=DIRS[dir];
    for(let k=0;k<v.len;k++)S.grid[(y+dy*k)*S.cols+x+dx*k]=v.id;
  }
}
const BOOST={
  shuffle(){
    const lot=S.vehicles.filter(v=>v.state==='lot');if(lot.length<2){toast('Nada para misturar');return}
    let changed=false;
    for(const len of [2,3,4]){
      const group=lot.filter(v=>v.len===len);
      const colors=group.map(v=>v.color);
      if(new Set(colors).size<2)continue;
      for(let i=colors.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [colors[i],colors[j]]=[colors[j],colors[i]];
      }
      if(group.every((v,i)=>v.color===colors[i]))colors.push(colors.shift());
      group.forEach((v,i)=>{v.color=colors[i];v.pop=.3});
      changed=true;
    }
    toast(changed?'Cores misturadas!':'Sem cores para trocar entre veículos do mesmo tamanho');
  },
  heli(){if(S.mode==='heli'){setMode(null);return}if(freeSlot()<0){toast('Libere uma vaga primeiro');return}setMode('heli');toast('Toque em qualquer veículo para buscá-lo')},
  sort(){
    const lot=S.vehicles.filter(v=>v.state==='lot');
    if(!lot.length){toast('Pátio vazio');return}
    arrangeLot(lot);
    toast('Veículos reorganizados!');
  },
  slot(){if(S.nSlots>=10){toast('Máximo de 10 vagas');return}S.nSlots++;S.slots.push(null);save('ej_slots',S.nSlots);layout();toast('Vaga extra liberada!')},
  speed(){S.speed=S.speed===1?2:1;save('ej_speed',S.speed);$('spd').textContent='x'+S.speed}
};
document.querySelectorAll('.bo').forEach(b=>b.addEventListener('click',()=>{if(S&&!S.over){dirty=true;changed=true;BOOST[b.dataset.b]()}}));
$('rst').addEventListener('click',()=>{hide();newLevel(S.level)});
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();tap(e.clientX-r.left,e.clientY-r.top)});

let toastT=0;
function toast(t){const el=$('toast');el.textContent=t;el.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>el.style.opacity=0,1300)}
function buzz(){try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}}
function show(html,btns){
  $('card').innerHTML=html+btns.map((b,i)=>`<button class="btn ${b[2]||''}" id="ob${i}">${b[0]}</button>`).join('');
  btns.forEach((b,i)=>$('ob'+i).addEventListener('click',b[1]));$('ov').style.display='flex';
}
function hide(){$('ov').style.display='none'}
function win(){
  S.over=true;changed=true;save('ej_level',S.level+1);
  show(`<h2>Fase ${S.level} completa!</h2><p>Todos os ${S.total} passageiros embarcaram.</p>`,[['Próxima fase',()=>{hide();newLevel(S.level+1)}]]);
}
function lose(){
  S.over=true;changed=true;
  show(`<h2>Sem vagas!</h2><p>Nenhum veículo estacionado tem a cor do próximo passageiro.</p>`,[
    ...(S.nSlots<10?[['Vaga extra grátis e continuar',()=>{hide();S.over=false;changed=true;BOOST.slot()}]]:[]),
    ['Reiniciar fase',()=>{hide();newLevel(S.level)},'b2']]);
}

// A manobra é calculada em coordenadas da tela atual, inclusive após redimensionar.
function depart(v,dt){
  const {slotTop,slotH,roadTop,roadH}=LAY;
  const side=v.side, angle=.18, lane=roadTop+roadH/2;
  const startY=slotTop+slotH*.415;
  const radius=Math.min(slotH*.30,roadH*.48);
  const straight=lane-startY-radius*(1-Math.sin(angle));
  const cornerX=W*v.origin-side*straight*Math.tan(angle);
  const endX=cornerX-side*radius*Math.cos(angle);
  const size=slotGeom(v);
  v.L=size.L;v.w=size.w;
  v.elapsed+=dt;
  const turnTime=.62;
  if(v.elapsed<turnTime){
    // Ré em linha reta seguida de um arco tangente à estrada.
    const k=eio(v.elapsed/turnTime);
    const length=straight/Math.cos(angle),arc=radius*(Math.PI/2-angle);
    const distance=(length+arc)*k;
    if(distance<=length){
      v.px=W*v.origin-side*distance*Math.sin(angle);
      v.py=startY+distance*Math.cos(angle);
      v.a=side*angle;
    }else{
      const theta=angle+(distance-length)/radius;
      v.px=endX+side*radius*Math.cos(theta);
      v.py=lane-radius*(1-Math.sin(theta));
      v.a=side*theta;
    }
    return;
  }
  if(S.slots[v.slot]===v)S.slots[v.slot]=null;
  v.a=side*Math.PI/2;v.py=lane;
  const t=Math.max(0,v.elapsed-turnTime-.06);
  // Acelera para a frente e mantém velocidade até a traseira sair do quadro.
  v.px=endX+side*W*1.22*(t<.2?2.5*t*t:t-.1);
  if(side*(v.px-W/2)>W/2+v.L/2+v.w*.2)v.state='gone';
}

// ---------- loop ----------
function update(dt){
  dt*=S.speed;
  S.vehicles.forEach(v=>{
    if(v.flash>0)v.flash-=dt;if(v.pop>0)v.pop-=dt;
    if(v.bump){v.bump.t+=dt;if(v.bump.hit!=null&&v.bump.t>=v.bump.dur/2&&!v.bump.hf){v.bump.hf=1;S.vehicles[v.bump.hit].flash=.35}if(v.bump.t>=v.bump.dur)v.bump=null}
    if(v.tw){const w=v.tw;w.t+=dt;const k=Math.min(1,w.t/w.dur),e=w.ease?w.ease(k):k;
      ['px','py','L','w','al'].forEach(p=>v[p]=w.from[p]+(w.to[p]-w.from[p])*e);
      let da=w.to.a-w.from.a;da=Math.atan2(Math.sin(da),Math.cos(da));v.a=w.from.a+da*e;v.lift=w.lift?Math.sin(k*Math.PI)*w.lift:0;
      if(k>=1){v.tw=null;v.lift=0;w.done&&w.done()}}
    if(v.state==='full')v.wait-=dt;
    if(v.state==='leave')depart(v,dt);
  });
  // Uma saída por vez, priorizando quem terminou de embarcar primeiro.
  if(!S.vehicles.some(v=>v.state==='leave')){
    const next=S.slots.filter(v=>v&&v.state==='full'&&v.wait<=0).sort((a,b)=>a.wait-b.wait)[0];
    if(next){
      next.state='leave';next.elapsed=0;next.side=exitSide(next.slot);
      next.origin=next.px/W;
    }
  }
  S.boardT+=dt;
  while(S.boardT>=.045){S.boardT-=.045;if(!boardOne()){S.boardT=0;break}}
  S.rowOffset=Math.max(0,S.rowOffset-Math.max(4,S.rowOffset*6)*dt);
  S.parts=S.parts.filter(p=>(p.t+=dt/.3)<1);
  if(S.over)return;
  if(!S.queue.length&&S.vehicles.every(v=>v.state==='gone')){win();return}
  if(S.queue.length&&!S.parts.length){
    const busy=S.vehicles.some(v=>v.state==='move'||v.state==='full'||v.state==='leave');
    if(!busy&&S.slots.every(s=>s)&&!S.slots.some(v=>v.color===S.queue[0]&&v.filled<v.cap))lose();
  }
}

function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function dot(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function box(x,y,w,h,r,color){
  ctx.fillStyle=color;rr(x,y,w,h,r);ctx.fill();
}
function gloss(x,y,u,v,...colors){
  const g=ctx.createLinearGradient(x,y,u,v);
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
  return g;
}
// Uma textura por cor evita recriar centenas de gradientes a cada quadro.
const passengers=COLORS.map(c=>{
  const sprite=document.createElement('canvas');
  sprite.width=sprite.height=64;
  const pen=sprite.getContext('2d');
  const circle=(x,y,r,fill)=>{
    pen.fillStyle=fill;pen.beginPath();pen.arc(x,y,r,0,Math.PI*2);pen.fill();
  };
  circle(35,43,19,'#11275666');
  for(const side of [-1,1]){
    circle(32+side*8,47,7,c.d);
    circle(32+side*16,37,8,c.d);
    circle(32+side*16,35,7,c.c);
  }
  circle(32,37,14,c.c);
  const head=pen.createRadialGradient(25,16,1,32,26,21);
  head.addColorStop(0,c.l);head.addColorStop(.58,c.c);head.addColorStop(1,c.d);
  circle(32,26,21,head);
  circle(24,16,4,'#ffffffaa');circle(31,13,2,'#ffffff88');
  return sprite;
});
function person(x,y,r,ci){
  const size=r*2.56;
  ctx.drawImage(passengers[ci],x-size/2,y-size/2,size,size);
}
function car(v){
  const c=COLORS[v.color],L=v.L,w=v.w,s=1+(v.lift||0)+Math.max(0,v.pop)*.6;
  let x=v.px,y=v.py;
  if(v.bump){const b=v.bump,k=b.t/b.dur,o=b.dist*(k<.5?Math.sin(k*Math.PI):Math.sin(k*Math.PI)**2),[dx,dy]=DIRS[v.dir];x+=dx*o;y+=dy*o}
  ctx.save();ctx.translate(x,y);ctx.rotate(v.a);ctx.scale(s,s);ctx.globalAlpha=Math.max(0,v.al);
  const h=L/2;
  ctx.save();ctx.rotate(-v.a);ctx.translate(w*.07,w*(.14+(v.lift||0)));ctx.rotate(v.a);
  box(-w*.52,-h,w*1.04,L,w*.28,'#172d5b66');ctx.restore();
  for(const side of [-1,1]){
    for(const end of [-1,1])box(side*w*.46-w*.08,end*(h-w*.46)-w*.16,w*.16,w*.34,w*.07,'#162439');
  }
  box(-w/2,-h,w,L,w*.24,c.d);
  box(-w*.48,-h,w*.96,L-w*.1,w*.21,gloss(-w/2,0,w/2,0,c.d,c.l,c.c,c.c,c.c,c.d));
  const glass=gloss(-w*.4,-h,w*.35,h,'#166197','#142e5c','#061c44','#225791','#0b1c43');
  box(-w*.426,-h+w*.18,w*.852,L-w*.48,w*.13,glass);
  for(const side of [-1,1]){
    box(side*w*.31-w*.1,-h+w*.025,w*.2,w*.089,w*.04,'#fffad0');
    box(side*w*.31-w*.09,h-w*.16,w*.18,w*.084,w*.03,v.state==='leave'&&v.elapsed<.62?'#fff':'#ff5741');
    box(side*w*.49-w*.08,-h+w*.42,w*.16,w*.13,w*.05,c.d);
  }
  // Reflexos no para-brisa e no vidro traseiro.
  for(const end of [-1,1]){
    const y=end*(h-w*.34);
    box(-w*.34,y-w*.058,w*.68,w*.085,w*.04,'#80e7ff88');
    ctx.beginPath();ctx.moveTo(-w*.25,y-w*.1);ctx.lineTo(-w*.08,y-w*.1);
    ctx.lineTo(-w*.2,y+w*.1);ctx.lineTo(-w*.37,y+w*.1);ctx.fillStyle='#ffffff66';ctx.fill();
  }
  for(let j=1;j<v.len;j++)box(-w*.45,-h+L*j/v.len,w*.9,w*.07,w*.02,c.d);
  box(-w*.37,-h+w*.45,w*.74,L-w*.91,w*.12,gloss(-w*.37,0,w*.37,0,c.l,c.c,c.c,c.c,c.d));
  const roof=h-w*.45;
  box(-w*.36,-roof,w*.72,roof*2,w*.12,gloss(0,-roof,0,roof,'#ffffff99','#ffffff14','#ffffff00','#14004724'));
  box(-w*.31,-roof+w*.06,w*.055,roof*1.52,w*.026,'#ffffff68');
  box(-w*.27,-roof+w*.035,w*.49,w*.041,w*.02,'#ffffffbd');
  ctx.beginPath();ctx.moveTo(-w*.35,-roof*.44);ctx.lineTo(w*.35,-roof*.91);
  ctx.lineTo(w*.35,-roof*.47);ctx.lineTo(-w*.35,roof*.01);ctx.fillStyle='#ffffff26';ctx.fill();
  if(v.flash>0){ctx.fillStyle=`rgba(255,40,40,${Math.min(.55,v.flash*2)})`;rr(-w/2,-L/2,w,L,w*.3);ctx.fill()}
  if(v.state==='lot'){
    const a=w*.27,b=Math.min((h-w*.48)*.92,w*.72);
    ctx.beginPath();ctx.moveTo(0,-b);ctx.lineTo(a,-b+a*1.2);
    ctx.lineTo(a*.37,-b+a*1.2);ctx.lineTo(a*.37,b);ctx.lineTo(-a*.37,b);
    ctx.lineTo(-a*.37,-b+a*1.2);ctx.lineTo(-a,-b+a*1.2);ctx.closePath();
    ctx.lineJoin='round';ctx.strokeStyle=c.d;ctx.lineWidth=w*.099;ctx.stroke();
    ctx.fillStyle='white';ctx.fill();
  }
  ctx.restore();
}
function drawRoad(){
  const {roadTop:y,roadH:h}=LAY;
  const mid=y+h/2;
  box(0,y,W,h,0,gloss(0,y,0,y+h,'#23324c','#485d79','#506681','#354965'));
  box(0,y+h,W,4,0,'#7699bc');
  box(0,y+h-2,W,2,0,'#f6fbff');
  for(let x=3;x<W;x+=22)box(x,y+h-7,13,2,1,'#ffe182');
  for(const side of [-1,1]){
    ctx.save();ctx.translate(W/2,mid);ctx.scale(side,1);
    ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=h*.075;
    ctx.strokeStyle='#e8f6ff9c';
    for(let i=0;i<3;i++){
      const x=W*(.07+i*.17);
      ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+h*.39,0);
      ctx.moveTo(x+h*.24,-h*.13);ctx.lineTo(x+h*.39,0);
      ctx.lineTo(x+h*.24,h*.13);ctx.stroke();
    }
    ctx.restore();
  }
}
function drawLot(){
  const moving=S.vehicles.some(v=>v.state==='lot'&&(v.bump||v.flash>0||v.pop>0));
  function paint(){
    for(const v of S.vehicles)if(v.state==='lot'){Object.assign(v,lotGeom(v));car(v)}
  }
  if(moving){lotDirty=true;paint();return}
  const top=Math.floor((LAY.lotTop-6)*DPR);
  if(lotDirty){
    const main=ctx;
    lotLayer.width=cv.width;lotLayer.height=cv.height-top;
    try{
      ctx=lotLayer.getContext('2d');
      ctx.setTransform(DPR,0,0,DPR,0,-top);
      paint();
      lotDirty=false;
    }finally{ctx=main}
  }
  ctx.drawImage(lotLayer,0,top/DPR,lotLayer.width/DPR,lotLayer.height/DPR);
}
function draw(){
  ctx.clearRect(0,0,W,H);
  const {qTop,qH,sp,slotTop,slotH,lx,ly,cell}=LAY;
  ctx.fillStyle=gloss(0,0,0,H,'#81c9ef','#d4f2ff','#a2c4e6');ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#849bb32b';
  for(let x=0;x<W;x+=sp*1.55)ctx.fillRect(x,0,1,qH);
  for(let y=0;y<qH;y+=sp*1.55)ctx.fillRect(0,y,W,1);
  ctx.lineJoin=ctx.lineCap='round';ctx.beginPath();
  for(let d=0;d<=LAY.end;d+=sp*.3)ctx.lineTo(...LAY.path(d,(LANES-1)/2));
  for(const [width,color] of [[5.96,'#8796ac'],[5.78,'#fff'],[5.46,'#67718b']]){
    ctx.strokeStyle=color;ctx.lineWidth=sp*width;ctx.stroke();
  }
  for(const x of [W*.075,W*.925]){
    const y=qH-sp*1.12;
    ctx.fillStyle='#52648255';dot(x+2,y+3,sp);
    ctx.fillStyle='#fff';dot(x,y,sp);
    ctx.fillStyle='#518426';dot(x,y,sp*.84);
    ctx.fillStyle='#86c937';dot(x,y-sp*.25,sp*.77);
    ctx.fillStyle='#beec54';dot(x-sp*.17,y-sp*.5,sp*.45);
  }
  const n=Math.min(S.queue.length,LAY.count);
  for(let i=n-1;i>=0;i--){
    const [x,y]=posAt(i);person(x,y,sp*.52,S.queue[i]);
  }
  box(0,slotTop,W,slotH+4,0,'#92a3b8');
  box(0,slotTop,W,slotH,0,gloss(0,slotTop,0,slotTop+slotH,'#334e85','#638bc4','#4d74aa','#293e76'));
  ctx.fillStyle='#f8fcff';ctx.fillRect(0,slotTop,W,2);ctx.fillRect(0,slotTop+slotH-2,W,2);
  const sw=W/S.nSlots,h=Math.min(slotH*.66,sw*1.35);
  for(let i=0;i<S.nSlots;i++){
    ctx.save();ctx.translate(sw*(i+.5),slotTop+slotH*.415);ctx.rotate(exitSide(i)*.18);
    box(-sw*.35,-h/2,sw*.7,h,sw*.13,gloss(0,-h/2,0,h/2,'#142a57','#395b91','#233c6a'));
    ctx.strokeStyle='#badfff';ctx.lineWidth=1.6;ctx.stroke();
    if(!S.slots[i]){
      box(-sw*.19,-h*.42,sw*.38,h*.055,h*.025,'#98c2ed');
      ctx.fillStyle='#b1dfff77';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='bold '+Math.min(h*.38,sw*.42)+'px sans-serif';ctx.fillText('P',0,1);
    }
    ctx.restore();
  }
  drawRoad();
  for(const x of [5,W-8])for(let y=LAY.lotTop+3;y<H-10;y+=26)
    box(x,y,3,14,1.5,'#ffffff99');
  drawLot();
  S.vehicles.forEach(v=>{if(v.state==='slot'||v.state==='full'||v.state==='leave'){car(v);
    if(v.state!=='leave'){const r=Math.min(slotH*.136,sw*.24),bx=v.px,by=slotTop+slotH*.86;ctx.fillStyle=COLORS[v.color].d;rr(bx-r*1.2,by-r*.75,r*2.4,r*1.5,r*.7);ctx.fill();
      ctx.fillStyle='#fff';ctx.font=`700 ${Math.round(r*1.05)}px Fredoka,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(v.cap-v.filled,bx,by+1)}}});
  S.vehicles.forEach(v=>{if(v.state==='move')car(v)});
  S.parts.forEach(p=>{const k=p.t,x=p.x+(p.v.px-p.x)*k,y=p.y+(p.v.py-p.y)*k-Math.sin(k*Math.PI)*sp*2.2;person(x,y,sp*.47*(1-k*.4),p.col)});
  if(S.mode==='heli'){ctx.strokeStyle='#ffc93c';ctx.lineWidth=4;ctx.setLineDash([10,8]);rr(lx-6,ly-6,cell*S.cols+12,cell*S.rows+12,18);ctx.stroke();ctx.setLineDash([])}
}
let lastCnt=-1,dirty=true,lastSave=0;
function frame(t){
  if(!running)return;
  if(document.hidden){animation=0;return}
  window.SuiteFPS.busFrame(t);
  const elapsed=t-lastT;
  const dt=Math.min(.05,(t-lastT)/1000||0);lastT=t;
  if(S&&W&&H>=60){
    const active=S.parts.length>0||S.rowOffset>0||S.vehicles.some(v=>v.tw||v.bump||v.pop>0||v.flash>0||v.state==='full'||v.state==='leave');
    if(active)adaptResolution(elapsed);
    if(active||dirty||S.slots.some(v=>v?.state==='slot'&&v.color===S.queue[0]))update(dt);
    if(changed&&(S.over||!active||t-lastSave>=350)){checkpoint();lastSave=t}
    if(active||dirty||S.queue.length!==lastCnt){draw();dirty=false}
    if(S.queue.length!==lastCnt){lastCnt=S.queue.length;$('progress').style.width=(100*(1-lastCnt/S.total))+'%';$('cnt').textContent=lastCnt+' na fila'}}
  animation=requestAnimationFrame(frame);
}
const ro=new ResizeObserver(resize);ro.observe(cv);
function openBus(){
  running=true;
  const trip=load('ej_trip_v1');
  if(trip)resumeTrip(trip);
  else{
    newLevel(Math.max(1,Number(load('ej_level'))||1));
    $('spd').textContent='x'+S.speed;
  }
  resize();
  if(!trip&&S.level===1)show(`
<svg class="bus" viewBox="0 0 168 104"><use href="#coach"/></svg>
<h2>Puzzle Jam Buss</h2><p>Toque nos veículos com o caminho livre na direção da seta.</p><p>Escolha a mesma cor do primeiro grupo da fila. Cuidado para não lotar as vagas!</p>`,[['Jogar',hide]]);
  lastT=performance.now();
  animation=requestAnimationFrame(frame);
}
let animation;
document.addEventListener('visibilitychange',()=>{
  if(!running)return;
  if(document.hidden){cancelAnimationFrame(animation);animation=0}
  else if(!animation){lastT=performance.now();animation=requestAnimationFrame(frame)}
});
function pauseBus(){
  checkpoint();running=false;cancelAnimationFrame(animation);
  lotLayer.width=lotLayer.height=0;lotDirty=true;
  hide();$('toast').style.opacity=0;
}
initSuite({open:openBus,pause:pauseBus,save:checkpoint});
}
