const assert=require('node:assert/strict');
const M=Function(require('node:fs').readFileSync(require('node:path').join(__dirname,'..','src/games/impulso/impulso-modelo.js'),'utf8')+';return ImpulsoModel')();
const data=M.fresh();
const nightLevels=[3,6,9,12,15,18,20];
assert.deepEqual(M.maps.map((_,i)=>i+1).filter(level=>M.world(level-1).night),nightLevels);
for(let i=0;i<M.maps.length;i++){
 const normal=M.world(i),ir=M.world(i,true);
 assert.equal(ir.night,true);
 assert.equal(normal.night,M.isNightMission(i));
 assert.deepEqual(ir.target,normal.target);
 assert.deepEqual(ir.rings,normal.rings);
 assert.deepEqual(ir.blocks,normal.blocks);
}
console.log('Missões noturnas e rotas opcionais em IR OK');
assert.equal(data.cash,5000);
assert.ok(M.equip(data,1,1));
assert.ok(M.equip(data,3,1));
assert.equal(data.cash,100);
assert.ok(M.equip(data,1,0)&&M.equip(data,1,1));
assert.equal(data.cash,100);
data.cash=1e6;
assert.equal(M.equip(data,2,1),false);
assert.equal(M.equip(data,4,2),false);
assert.ok(M.equip(data,4,1)&&M.equip(data,2,1));
assert.equal(M.equip(data,4,0),false);
const workshop=M.fresh();
workshop.cash=1e6;
assert.ok(M.parts.every(part=>part[2].length===10&&part[3].length===10));
for(let tier=1;tier<=9;tier++){
 for(const i of [4,0,1,2,3]){
   const before=workshop.cash,prices=M.parts[i][3];
   assert.ok(prices[tier]>prices[tier-1]);
   assert.equal(M.equip(workshop,i,tier+1),false);
   assert.ok(M.equip(workshop,i,tier));
   assert.equal(workshop.cash,before-prices[tier]);
   assert.ok(Object.values(M.stats(workshop.fit)).every(Number.isFinite));
 }
}
assert.equal(M.stats(workshop.fit).used,36);
assert.equal(M.stats(workshop.fit).capacity,36);
assert.equal(M.equip(workshop,4,8),false);
const savedShop=JSON.parse(JSON.stringify(workshop));
for(const i of [0,1,2,3]){
 assert.ok(M.equip(savedShop,i,0)&&M.equip(savedShop,i,9));
}
assert.equal(savedShop.cash,workshop.cash);
console.log('50 modelos, limites, capacidade e compras permanentes OK');
function run(id,fit){
 const w=M.world(id),f=M.start(fit),st=M.stats(fit),goal=w.target;
 const dt=1/30;
 M.step(w,f,st,{x:0,y:0,gas:false},dt);
 assert.equal(f.launched,false);
 for(let j=0;j<310*30&&!f.end;j++){
   // Controle de teste com as mesmas entradas do jogador. Voa acima dos obstáculos.
   const near=goal.z-f.z<1050;
   const tx=near?goal.x:w.mid(f.z+240),ty=near?goal.y:365;
   const a=Math.atan2(tx-f.x,near?goal.z-f.z:240);
   const p=Math.atan2(ty-f.y,near?goal.z-f.z:240);
   const input=v=>M.clamp(v*5/(st.turn*Math.PI/180),-1,1);
   M.step(w,f,st,{x:input(a-f.yaw),y:input(p-f.pitch),gas:true},dt);
 }
 return f;
}
const stats=[];
for(let i=0;i<20;i++){
 const f=run(i,[4,4,4,4,4]);stats.push(Math.round(f.elapsed));
 assert.equal(f.end,'hit','Fase '+(i+1)+' '+f.end+' '+Math.round(f.z));
}
console.log('20 fases em segundos',stats);
const fastest=[];
for(let i=0;i<20;i++){
 const f=run(i,savedShop.fit);
 assert.equal(f.end,'hit','Fase '+(i+1)+' no nível 10');
 assert.ok(f.elapsed>=180&&f.elapsed<=300,'Fase '+(i+1)+' em '+f.elapsed);
 fastest.push(Math.round(f.elapsed));
}
console.log('20 fases com as peças no nível 10',fastest);
for(const fit of [[0,0,0,0,0],[0,1,0,1,0],[0,0,1,0,0],[1,1,0,0,0]]){
 const f=run(0,fit);
 console.log(fit,Math.round(100*f.progress),f.end);assert.ok(f.progress<.25);
}
for(const end of ['ground','hit']){
 const d=M.fresh();d.flight={end,progress:end==='hit'?1:.1,passed:[0,1]};
 const result=M.settle(d);assert.equal(d.cash,end==='hit'?16000:6000);
 assert.equal(M.settle(d),null);assert.equal(d.unlocked,end==='hit'?1:0);
}
console.log('Compras, capacidade, pagamento único e bônus OK');
const w=M.world(0),fit=[0,0,0,0,0],st=M.stats(fit);
const f=M.start(fit);
const tick=(state,gas)=>M.step(w,state,st,{gas,x:0,y:0},1/60);
// Com o tanque vazio, nenhuma entrada no acelerador pode interromper o arco.
function coastAt(hz){
 const state={...M.start(fit),launched:true,v:56,y:180,pitch:Math.PI/6,yaw:.24,fuel:0};
 let top=state.y,descending=false;
 for(let i=0;i<6*hz;i++){
   const {x,y,z,pitch}=state;
   M.step(w,state,st,{x:0,y:0,gas:true},1/hz);
   assert.ok(!state.burning&&!state.end&&state.fuel===0);
   assert.ok(state.x>x&&state.z>z&&state.pitch<pitch);
   if(state.y<y)descending=true;
   if(descending)assert.ok(state.y<y);
   top=Math.max(top,state.y);
 }
 assert.ok(top>215&&top<222&&state.y<180&&state.z>245);
 assert.ok(state.nosePitch<0&&state.v>45);
 return state;
}
const arc=coastAt(60),restored=JSON.parse(JSON.stringify(arc));
for(const rate of [30,120]){
 const other=coastAt(rate);
 assert.ok(Math.abs(arc.y-other.y)<.01&&Math.abs(arc.z-other.z)<.01);
}
for(let i=0;i<300&&!arc.end;i++){tick(arc,true);tick(restored,false)}
assert.equal(arc.end,'ground');
assert.deepEqual(arc,restored);
// Mesmo embalo ao soltar o acelerador ou esgotar o tanque.
const released={...M.start(fit),launched:true,v:56,y:160,pitch:0};
const empty={...released,fuel:0};
for(let i=0;i<120;i++){tick(released,false);tick(empty,true)}
assert.ok(released.z>105&&released.y<144&&released.y>139);
assert.equal(empty.y,released.y);assert.equal(empty.z,released.z);
const beforeRestart={...released};
tick(released,true);
assert.ok(released.burning&&released.fuel<beforeRestart.fuel);
assert.ok(released.z>beforeRestart.z&&released.y<beforeRestart.y);
assert.ok(Math.abs(released.pitch-beforeRestart.pitch)<.01);
const partial={...M.start(fit),launched:true,v:56,y:160,pitch:0,fuel:1/120};
tick(partial,true);
assert.ok(!partial.burning&&partial.fuel===0&&partial.pitch<0&&partial.emptyTime>0);
const vertical={...M.start(fit),launched:true,v:20,y:160,fuel:0};
for(let i=0;i<300;i++){
 const nose=vertical.nosePitch??vertical.pitch;
 tick(vertical,false);assert.ok(Math.abs(vertical.nosePitch-nose)<.04);
}
assert.ok(vertical.y<160&&vertical.nosePitch<-1.5&&Math.abs(vertical.z)<1e-6);
const apex={...M.start(fit),launched:true,y:160,v:.1};
tick(apex,false);
assert.ok(apex.pitch<0&&apex.nosePitch>0);
tick(apex,true);
assert.ok(apex.pitch>0&&apex.burning);
const legacy={...M.start(fit),launched:true,y:180,v:40,pitch:0,fall:15};
tick(legacy,false);
assert.ok(legacy.y<179.76&&legacy.z>.65&&!('fall' in legacy));
console.log('Arco, subida vertical, corte, retomada, saves antigos e 30/60/120 Hz OK');
// A subida vertical só se esgota com a perda de velocidade após o fim do tanque.
for(const tier of [0,9]){
 const build=Array(5).fill(tier),stats=M.stats(build);
 let rocket=M.start(build),peak=rocket.y,cutoff=0;
 for(let i=0;i<900*30&&!rocket.end;i++){
   const y=rocket.y;
   M.step(w,rocket,stats,{gas:true,x:0,y:0},1/30);
   if(y<=780&&rocket.y>780){
     assert.ok(!rocket.end&&rocket.burning);
     rocket=JSON.parse(JSON.stringify(rocket));
   }
   if(!rocket.fuel&&!cutoff)cutoff=rocket.y;
   peak=Math.max(peak,rocket.y);
 }
 assert.ok(cutoff>(tier?40000:1500)&&peak>cutoff);
 assert.equal(rocket.end,'ground');
 assert.equal(rocket.fuel,0);
 assert.ok(rocket.progress<1e-10);
 console.log('Pico em voo vertical no nível',tier+1,Math.round(peak),'m');
}
const lateral={...M.start(fit),x:w.width+5,y:10000,launched:true};
tick(lateral,true);
assert.equal(lateral.end,'edge');
for(let i=0;i<60;i++)tick(f,true);
assert.ok(f.y>5.3&&f.z<1e-6);
const previous=f.fuel,velocity=f.v;
tick(f,false);
assert.equal(f.fuel,previous);
assert.ok(f.v<velocity&&!f.burning);
tick(f,true);
assert.ok(f.burning&&f.fuel<previous);
const ring=w.rings[0],obstacle=w.blocks[0];
Object.assign(f,{x:ring.x,y:ring.y,z:ring.z-.1,pitch:0,v:56});
tick(f,true);
assert.deepEqual(f.passed,[0]);
const saved=JSON.parse(JSON.stringify(f));
saved.z=ring.z-.1;
tick(saved,true);
assert.deepEqual(saved.passed,[0]);
Object.assign(saved,{x:obstacle.x,z:obstacle.z,y:obstacle.y-10});
tick(saved,true);
assert.equal(saved.end,'block');
const lost=M.fresh();
lost.flight=saved;
assert.equal(M.settle(lost).bonus,0);
const miss=M.start(fit);
Object.assign(miss,{x:w.target.x+100,z:w.length+400,y:w.target.y,v:56,pitch:0});
tick(miss,true);
assert.equal(miss.end,'edge');
const last=M.fresh();
last.level=last.unlocked=19;
last.flight={end:'hit',progress:1,passed:[]};
M.settle(last);
assert.equal(last.unlocked,19);
assert.ok(last.records[19].done);
assert.ok(Math.min(...stats)>=180&&Math.max(...stats)<=300);
console.log('Lançamento, motor, retomada, anéis, obstáculos e última fase OK');
