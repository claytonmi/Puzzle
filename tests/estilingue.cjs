const assert=require('node:assert/strict');
const path=require('node:path');
const M=Function(require('node:fs').readFileSync(path.join(__dirname,'..','src/games/estilingue/estilingue-modelo.js'),'utf8')+';return EstilingueModelo')();
function fly(d,{power=1,aim=0,steer=0,hz=60,elevator=()=>0}={}){
  const f=M.start(d,power,aim),spec=M.stats(d);
  while(!f.landed&&f.time<240)M.step(f,spec,steer,1/hz,elevator(f));
  assert.ok(f.landed&&Number.isFinite(f.z)&&f.z>=0);
  return f;
}
const paper=M.fresh(),left=M.fresh(),right=M.fresh(),pair=M.fresh();
left.kit.left=true;right.kit.right=true;pair.kit={left:true,right:true};
const plain=fly(paper),one=fly(left),two=fly(pair);
assert.ok(plain.z<one.z&&one.z<two.z&&plain.z<M.goals[0]);
assert.ok(one.x>6&&fly(right).x< -6);
assert.ok(Math.abs(fly(left,{steer:-1}).x)<Math.abs(one.x));
assert.ok(Math.abs(fly(pair,{steer:1}).x)>Math.abs(fly(paper,{steer:1}).x));
assert.ok(fly(paper,{aim:-1}).x<0&&fly(paper,{aim:1}).x>0);
assert.ok(fly(paper,{power:.5}).z<plain.z*.7);
assert.ok(plain.impactSpeed>two.impactSpeed&&plain.pitch<0);
const falling=M.start(paper,1,0);
let peak=falling.y;
while(falling.v>0){
  M.step(falling,M.stats(paper),0,1/60);
  peak=Math.max(peak,falling.y);
}
assert.ok(peak>8&&falling.z<plain.z-5&&plain.y<peak);
function response(d){
  const spec=M.stats(d);
  const [down,neutral,up]=[-1,0,1].map(input=>{
    const f=M.start(d,1,0);
    for(let i=0;i<33;i++)M.step(f,spec,0,1/60,input);
    return f;
  });
  if(spec.wings){
    assert.ok(up.y>neutral.y&&neutral.y>down.y);
    assert.ok(up.h<neutral.h&&neutral.h<down.h);
  }
  return up.y-down.y;
}
assert.equal(response(paper),0);
assert.ok(response(pair)>response(left));
assert.ok(response({...pair,kit:{...pair.kit,tailL:true,tailR:true}})>response(pair));
const glide=fly(pair,{elevator:f=>f.v<-1?.5:0});
let stalled=false;
const stall=fly(pair,{elevator:f=>{stalled||=f.stalled;return 1}});
// O avião pode sair do estol durante a queda, antes de tocar a água.
assert.ok(glide.z>two.z+5&&stall.z<two.z&&stalled);
console.log('Planando com duas asas',glide.z.toFixed(1),'m');
const glider={...pair,kit:{...pair.kit,fin:true,tailL:true,tailR:true}};
const energy=f=>9.81*f.y+(f.v*f.v+f.h*f.h)/2;
function recovery(d,hz,pull){
  const f=M.start(d,1,0),spec=M.stats(d);
  let entry=0,fast=0,low=Infinity,gain=0;
  for(let i=0;i<hz*4.5;i++){
    const t=i/hz,before=energy(f);
    M.step(f,spec,0,1/hz,t<1.25?0:t<2.1?-1:t<3?pull:0);
    assert.ok(!f.landed&&f.rings===0&&f.fuel===0);
    assert.ok(energy(f)<=before+1e-8,'Planeio sem motor gerou energia');
    const speed=Math.hypot(f.h,f.v);
    if(i===Math.round(1.5*hz))entry=speed;
    if(t>=1.5&&t<2.3)fast=Math.max(fast,speed);
    if(t>=2.1){
      low=Math.min(low,f.y);
      gain=Math.max(gain,f.y-low);
    }
  }
  assert.ok(fast>entry+.5&&f.v<0,'Deve acelerar no mergulho e voltar a descer após a subida');
  return {gain,low,fast};
}
const recovered=recovery(glider,60,.7);
assert.ok(recovered.gain>2&&recovered.low>0);
const passive=recovery(glider,60,0);
assert.ok(passive.gain>.1&&passive.gain<recovered.gain);
assert.ok(recovery(pair,60,.7).gain>.4);
for(const hz of [30,120])assert.ok(Math.abs(recovery(glider,hz,.7).gain-recovered.gain)<.25);
assert.ok(fly(glider,{elevator:()=>-1}).z<plain.z);
console.log('Recuperação sem motor',recovered.low.toFixed(1),'→',(recovered.low+recovered.gain).toFixed(1),'m');
assert.deepEqual(M.marks({best:56}),{last:null,best:{z:56,x:null}});
const history={...pair,cash:300,flight:glide};
assert.ok(M.settle(history).record);
const record={x:glide.x,z:glide.z};
assert.deepEqual(M.marks(history),{last:record,best:record});
const saved=JSON.parse(JSON.stringify(history));
assert.deepEqual(M.preview(saved,1).kit,{});
assert.ok(M.buy(saved,'body',1));
assert.deepEqual(saved.kit,{});
assert.equal(saved.tank,0);
const short=fly(saved,{power:.45,aim:-.5});
saved.flight=short;
const result=M.settle(saved);
assert.ok(!result.record);
assert.deepEqual(result.prior,{last:record,best:record});
assert.deepEqual(M.marks(saved),{last:{x:short.x,z:short.z},best:record});
assert.ok(M.buy(saved,'left'));
assert.ok(M.buy(saved,'body',0));
assert.deepEqual(saved.kit,pair.kit);
assert.deepEqual(M.preview(saved,1).kit,{left:true});
const legacy=M.restore({cash:25,body:1,owned:3,kit:{left:true,right:true,m1:true,m2:true},tank:2,best:71,flight:falling});
assert.equal(legacy.cash,385);
assert.equal(legacy.tank,3);
assert.equal(legacy.flight,falling);
assert.ok(legacy.kit.m1&&!legacy.kit.m2);
assert.deepEqual(M.restore(JSON.parse(JSON.stringify(legacy))),legacy);
assert.deepEqual(M.preview(legacy,2).kit,{});
const refund=M.restore({body:0,cash:0,kit:{m1:true},tank:1});
assert.equal(refund.cash,420);
assert.equal(refund.tank,0);
console.log('Alcance sem asas, com uma e com duas',...[plain,one,two].map(f=>f.z.toFixed(1)));
const d=M.fresh();
assert.ok(!M.buy(d,'left'));
d.flight=plain;
assert.ok(!M.buy(d,'left'));
assert.equal(M.settle(d).reward,Math.floor(plain.z));
assert.equal(M.settle(d),null);
assert.ok(!M.buy(d,'left'));
d.flight=fly(d);M.settle(d);
assert.ok(M.buy(d,'left'));
assert.equal(d.cash,2*Math.floor(plain.z)-38);
assert.ok(!M.buy(d,'left')&&!M.buy(d,'m1'));
function acquire(id,n){
  let tries=0;
  while(!M.offer(d,id,n).ok){
    assert.ok(tries++<40,'Sem progresso em '+id);
    d.flight=fly(d);M.settle(d);
  }
  assert.ok(M.buy(d,id,n));
}
for(const id of ['right','fin','tailL','tailR'])acquire(id);
assert.ok(!M.buy(d,'tank'));
assert.equal(fly(d).rings,0);
assert.equal(fly(d,{elevator:()=>.15}).rings,1);
assert.equal(M.buy(d,'body',3),false);
for(let i=1;i<=4;i++){
  acquire('body',i);
  assert.deepEqual(d.kit,{});
  assert.equal(d.tank,0);
  const old=fly(d);
  for(const id of ['left','right','fin','tailL','tailR'])acquire(id);
  for(let j=1;j<=i;j++)acquire('m'+j);
  assert.equal(M.stats(d).fuel,0);
  acquire('tank');
  const motor=fly(d);
  assert.ok(motor.z>old.z);
  // Acaba o tanque de 5 s, mergulha 1 s e puxa o manche nos quatro modelos.
  const dry=M.start(d,1,0),aircraft=M.stats(d);
  dry.x=100; // Fora do corredor de anéis.
  let bottom=Infinity,rebound=0;
  for(let frame=0;frame<600;frame++){
    const energyBefore=energy(dry);
    M.step(dry,aircraft,0,1/60,frame<300?0:frame<360?-1:frame<456?.8:0);
    if(frame>300){
      assert.ok(dry.fuel===0&&dry.rings===0&&energy(dry)<energyBefore);
      if(frame===360)assert.ok(dry.v<0);
      if(frame>=360){
        bottom=Math.min(bottom,dry.y);
        rebound=Math.max(rebound,dry.y-bottom);
      }
    }
  }
  assert.ok(rebound>1);
  while(d.tank<=i)acquire('tank');
  const tank=fly(d);
  assert.ok(tank.z>motor.z);
  // Sem pilotar, o jato de passageiros atinge a água antes de esgotar o tanque.
  if(i===4)assert.ok(tank.fuel>0);
  else assert.equal(tank.fuel,0);
  console.log(M.planes[i][0],tank.z.toFixed(1),'m');
}
assert.equal(d.tank,5);
assert.ok(M.offer(d,'tank').price>0);
assert.equal(M.stats(d).engines,4);
const cash=d.cash;
assert.ok(M.buy(d,'body',0)&&M.stats(d).engines===0);
assert.ok(M.buy(d,'body',4)&&M.stats(d).engines===4&&d.cash===cash);
const spec=M.stats(d),a=M.start(d,1,0);
for(let i=0;i<150;i++)M.step(a,spec,0,1/60);
const b=JSON.parse(JSON.stringify(a));
while(!a.landed){M.step(a,spec,0,1/60);M.step(b,spec,0,1/60)}
assert.deepEqual(a,b);
assert.ok(Math.abs(fly(d,{hz:30}).z-fly(d,{hz:120}).z)<a.z*.005);
assert.ok(b.z<M.goals.at(-1));
d.flight=fly(d,{elevator:f=>f.v<-.7?.36:0});
assert.equal(d.flight.fuel,0);
assert.ok(d.flight.z>b.z);
M.settle(d);
assert.equal(d.level,20);
assert.ok(d.best>=M.goals.at(-1));
console.log('20 metas, oficinas, progresso, retomada e prêmios OK em',d.flights,'voos');

// Em uma partida anterior à expansão, o nível 5 continua valendo 34 s.
const expanded=M.restore(JSON.parse(JSON.stringify(d)));
expanded.cash=300000;
assert.equal(M.stats(expanded).fuel,34);
assert.equal(M.buy(paper,'economy'),false);
assert.equal(M.buy({...expanded,kit:{}},'economy'),false);
for(const duration of [45,55,65,75,90]){
  assert.ok(M.buy(expanded,'tank'));
  assert.equal(M.stats(expanded).fuel,duration);
}
assert.ok(!M.buy(expanded,'tank'));
const levelFlight={elevator:f=>f.v<-.05?.6:0};
const baseRange=fly(expanded,levelFlight);
for(const duration of [99,108,117]){
  assert.ok(M.buy(expanded,'economy'));
  assert.equal(M.stats(expanded).fuel,duration);
}
assert.ok(!M.buy(expanded,'economy'));
const improved=fly(expanded,levelFlight);
assert.ok(improved.time>117&&improved.fuel===0&&improved.z>baseRange.z);
assert.ok(M.buy(expanded,'body',1));
assert.equal(expanded.kit.economy,undefined);
assert.ok(M.buy(expanded,'body',4));
assert.equal(M.stats(expanded).fuel,117);
console.log('Autonomia de 90 e 117 s',Math.floor(baseRange.z),Math.floor(improved.z),'m');

function yawTest(plane,pedal,roll=0){
  const f=M.start(plane,1,0),s=M.stats(plane);
  delete f.rudder;delete f.slip; // Retomada de voo salvo na versão anterior.
  for(let i=0;i<60;i++)M.step(f,s,roll,1/60,0,pedal);
  return f;
}
const port=yawTest(d,-1),starboard=yawTest(d,1);
assert.ok(port.yaw<-.4&&port.x<0&&port.slip<0);
assert.ok(starboard.yaw>.4&&starboard.x>0&&starboard.slip>0);
assert.ok(Math.abs(starboard.bank)<.04);
assert.ok(yawTest(d,0,1).yaw>.2);
assert.ok(yawTest(glider,1).yaw>yawTest(pair,1).yaw);
const heading=starboard.yaw;
for(let i=0;i<180;i++)M.step(starboard,spec,0,1/60);
assert.ok(starboard.yaw>=heading-.02&&Math.abs(starboard.slip)<.001);
for(let i=0;i<120;i++)M.step(starboard,spec,0,1/60,0,-1);
assert.ok(starboard.yaw<0);
const coast=M.start(d,1,0);
coast.fuel=0;
for(let i=0;i<60;i++)M.step(coast,spec,0,1/60,0,-1);
assert.ok(coast.x<0&&coast.yaw<-.35);
console.log('Guinada com motor e em planeio OK');

function poweredClimb(plane,hz=60,power=1,pull=1){
  const f=M.start(plane,power,0),s=M.stats(plane);
  f.x=100; // O empuxo precisa sustentar a subida sem os bônus.
  for(let i=0;i<s.fuel*hz;i++){
    const altitude=f.y;
    M.step(f,s,0,1/hz,pull);
    assert.ok(!f.landed&&f.y>altitude&&f.v>0&&f.pitch>0,
      'Perdeu a subida em '+f.time+' s no modelo '+s.body);
  }
  assert.equal(f.fuel,0);
  assert.equal(f.rings,0);
  const cutoff=f.y;
  for(let i=0;i<5*hz&&!f.landed&&f.v>0;i++){
    const before=energy(f);
    M.step(f,s,0,1/hz,pull);
    assert.ok(energy(f)<before);
  }
  assert.ok(f.y>cutoff&&f.v<=0,'Após o corte deve aproveitar o embalo e voltar a descer');
  return cutoff;
}
for(let body=1;body<=4;body++){
  const full={...d,body,tank:1};
  const starter={...full,kit:{left:true,m1:true}};
  const low=poweredClimb(starter);
  const high=poweredClimb(full);
  assert.ok(high>low&&high>poweredClimb(full,60,1,.5));
  assert.ok(Math.abs(poweredClimb(full,30)-poweredClimb(full,120))<.1);
}
const yellow={...d,body:1,tank:5,kit:{...glider.kit,m1:true}};
assert.ok(poweredClimb(yellow)>120);
assert.ok(poweredClimb({...yellow,kit:{left:true,m1:true}},60,.12)>60);
assert.ok(poweredClimb(expanded)>900);
console.log('Subida sustentada, comando parcial e corte de motor OK');

// Nem um anel deve repor combustível ou injetar energia depois do corte.
const hoopSpec=M.stats(yellow),hoop=M.ring(0,hoopSpec);
const dryRing=Object.assign(M.start(yellow,1,0),{fuel:0,z:hoop.z-.05,y:hoop.y,x:hoop.x,h:18,v:2});
const entryEnergy=energy(dryRing);
M.step(dryRing,hoopSpec,0,1/60);
assert.equal(dryRing.rings,1);
assert.ok(energy(dryRing)<entryEnergy);
const stillAir={...dryRing,gust:0};
for(let i=0;i<121;i++){
  const before=energy(dryRing);
  M.step(dryRing,hoopSpec,0,1/60);
  M.step(stillAir,hoopSpec,0,1/60);
  assert.ok(dryRing.fuel===0&&energy(dryRing)<before);
}
assert.ok(dryRing.gust===0&&energy(dryRing)>energy(stillAir));

function afterCutoff(plane,cycle){
  const s=M.stats(plane),f=M.start(plane,1,0);
  for(let i=0;i<s.fuel*60;i++)M.step(f,s,0,1/60,1);
  assert.equal(f.fuel,0);
  assert.ok(!f.landed&&Math.abs(f.glideStart-f.z)<.001);
  const saved=M.restore(JSON.parse(JSON.stringify({...plane,flight:f})));
  const flight=saved.flight,peaks=[];
  let diveSpeed=0;
  for(let frame=0;!flight.landed&&frame<600*60;frame++){
    const phase=frame%300,up=flight.v>0,before=energy(flight);
    if(frame===300)diveSpeed=Math.hypot(flight.h,flight.v);
    M.step(flight,s,0,1/60,cycle?(phase<60?-1:phase<120?.75:0):0);
    if(cycle&&frame===359)assert.ok(flight.v<0&&Math.hypot(flight.h,flight.v)>diveSpeed+1);
    if(up&&flight.v<=0)peaks.push(flight.y);
    assert.equal(flight.fuel,0);
    if(!flight.landed)assert.ok(energy(flight)<before);
  }
  assert.ok(flight.landed,'O planeio precisa terminar mesmo com autonomia máxima');
  if(cycle){
    assert.ok(peaks.length>=5);
    // Após consumir o embalo do motor, cada recuperação atinge menos altura.
    assert.ok(peaks[2]>peaks[3]&&peaks[3]>peaks[4]);
  }
  const result=M.settle(saved);
  assert.equal(result.glideMeters,Math.floor(flight.z-f.z));
  assert.equal(result.reward,result.meters+30*flight.rings+20*result.medals);
  return result.glideMeters;
}
const waveRange=afterCutoff({...yellow,tank:3},true);
const maxTankRange=afterCutoff(expanded,false);
console.log('Planeio até tocar a água',waveRange,'m com mergulhos e',maxTankRange,'m no jato após 117 s de motor');
