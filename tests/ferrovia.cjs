const assert=require('node:assert/strict');
const M=Function(require("fs").readFileSync(require('node:path').join(__dirname,'..','src/games/ferrovia/ferrovia-modelo.js'),"utf8")+";return SerraModel")();
const times=[];
for(let i=0;i<20;i++)for(let rev of [false,true]){
 const r=M.route(i,rev),s=M.initial(r,0,0);
 s.master=true;
 while(!s.won&&!s.failed&&s.elapsed<2600){
  if(s.awaitHorn)assert.ok(M.signalDeparture(s));
  const h=M.guide(r,s);
  const delta=h.safe-2-s.v*3.6;
  s.power=delta>0?1:0;s.brake=delta<-1?1:0;
  if(h.left<=8){s.brake=1;s.power=0;if(s.v<.06)M.service(r,s)}
  for(let j=0;j<3;j++)M.step(r,s,.05);
 }
 assert.ok(s.won, 'Viagem '+i+' '+rev+' '+s.failed);
 assert.equal(s.missed,0);
 assert.equal(s.service,r.calls.length);
 assert.equal(s.load,0);
 assert.ok(s.elapsed>=16*60&&s.elapsed<=25*60);
 if(rev){
   const forward=M.route(i);
   for(const f of forward.sites)
     assert.equal(r.at(r.length-(f.start+f.end)/2).feature,f.type);
 }
 times.push(s.elapsed/60)
}
console.log(times.length+' percursos concluídos entre '+Math.min(...times).toFixed(1)+' e '+Math.max(...times).toFixed(1)+' min.');
for(const id of [0,1,5,9,12,19]){
 const r=M.route(id),s=M.initial(r,0,1);
 Object.assign(s,{master:true,power:1,brake:0,stop:1});
 while(!s.failed&&s.elapsed<600)M.step(r,s,.05);
 assert.match(s.failed,/descarrilhou/);
}
const r=M.route(1),s=M.initial(r,0,0);
assert.equal(M.service(r,s),false);
s.master=true;s.v=1;
assert.equal(M.service(r,s),false);
s.v=0;s.brake=0;
assert.equal(M.service(r,s),false);
s.brake=1;
assert.ok(M.service(r,s));
for(let j=0;j<100;j++)M.step(r,s,.05);
assert.ok(s.load>0&&s.doors);
assert.equal(M.service(r,s),false);
assert.equal(M.signalDeparture(s),false);
while(s.doors)M.step(r,s,.05);
assert.equal(s.stop,1);
assert.equal(s.awaitHorn,true);
s.power=1;s.brake=0;
M.step(r,s,.05);
assert.equal(s.metres,0);
assert.equal(s.power,0);
assert.ok(M.signalDeparture(s));
Object.assign(s,{brake:0,pressure:0,metres:r.samples.find(p=>p.d>500&&p.grade>.028).d,v:1});
for(let j=0;j<120;j++)M.step(r,s,.05);
assert.equal(s.v,0);
s.power=1;
const resumed=JSON.parse(JSON.stringify(s));
for(let j=0;j<200;j++){
 M.step(r,s,.05);M.step(r,resumed,.05);
}
assert.deepEqual(s,resumed);
assert.ok(s.v>0);
s.metres=r.calls[1].d+37;s.fines=4;
M.step(r,s,.05);
assert.equal(s.fines,5);
assert.match(s.failed,/Cinco/);
console.log('Descarrilamento, embarque, aclive, retomada e multas OK.');

for(const id of [0,1,2,16]){
 const line=M.route(id),train=M.initial(line,0,0);
 train.master=true;
 for(let stop=0;stop<line.calls.length;stop++){
   train.metres=line.calls[stop].d;
   assert.ok(M.service(line,train));
   assert.equal(M.platform(line,train).open,0);
   const initial=train.load;
   let lowest=initial;
   while(train.waiting>3){
     M.step(line,train,.05);
     lowest=Math.min(lowest,train.load);
     if(train.load!==initial&&train.load!==train.target)assert.equal(M.platform(line,train).open,1);
   }
   if(stop>0&&stop<line.calls.length-1)assert.ok(lowest<Math.min(initial,train.target));
   const copy=JSON.parse(JSON.stringify(train));
   while(train.doors){
     M.step(line,train,.05);M.step(line,copy,.05);
     assert.equal(train.metres,line.calls[stop].d);
   }
   assert.deepEqual(copy,train);
   assert.equal(train.load,train.target);
   assert.equal(M.signalDeparture(train),stop<line.calls.length-1);
 }
 assert.ok(train.won);
 assert.equal(train.load,0);
}
console.log('Cenas de plataforma, portas, apito e salvamento durante a transferência OK.');

for(const reverse of [false,true]){
  const line=M.route(0,reverse);
  for(const turn of [-1,1]){
    const p=line.samples.find(t=>t.d>300&&turn*t.turn>.0025);
    const train=M.initial(line,0,0);
    Object.assign(train,{stop:1,metres:p.d,v:30,brake:0,pressure:0,danger:.99});
    M.step(line,train,.025);
    assert.match(train.failed,/descarrilhou/);
    assert.equal(train.derailSide,-turn);
    assert.equal(Math.sign(line.at(p.d+5).yaw-line.at(p.d-5).yaw),turn);
  }
}
console.log('Tombamento para fora nas duas curvas em ambos os sentidos OK.');

assert.equal(M.cameras[3],'Traseira');
for(let id=0;id<20;id++)for(const reverse of [false,true]){
  const route=M.route(id,reverse);
  const train=M.initial(route,id%3,0);
  train.cam=3;
  for(const wide of [false,true]){
    for(const d of [0,route.length/2,route.length]){
      train.metres=d;
      const view=M.rearView(route,train,wide);
      let last=d;
      for(let i=1;i<=route.cars;i++){
        const z=M.carDistance(train,i);
        assert.ok(z<last&&z>view.d+6);
        last=z;
      }
      assert.ok(view.d>=-route.offset);
      assert.ok([...view.camera,...view.focus].every(Number.isFinite));
      const station=route.at(view.d);
      const nearTunnel=route.sites.some(t=>t.type==='tunnel'&&view.d>t.start-65&&view.d<t.end+65);
      assert.ok(view.camera[1]>station.y+(nearTunnel?5.5:10));
    }
    const tunnel=route.sites.find(site=>site.type==='tunnel');
    train.metres=tunnel.start+25+route.cars*12.5+M.carOffset(train)+(wide?27:25);
    const view=M.rearView(route,train,wide,1);
    const axis=route.at(view.d);
    assert.ok(view.inside);
    assert.equal(view.camera[0],axis.x);
    assert.equal(view.camera[2],axis.z);
    assert.ok(view.camera[1]-axis.y>4.5&&view.camera[1]-axis.y<6.7);
  }
}
console.log('Câmera traseira nas 20 missões, nos dois sentidos e nas duas orientações OK.');

// A marcha local não pode inverter a missão nem alterar o histórico de paradas.
for(const reverse of [false,true])for(const id of [0,1,4,16]){
  const line=M.route(id,reverse),train=M.initial(line,id%3,1);
  assert.ok(M.shift(train));
  Object.assign(train,{master:true,stop:1,service:1,load:156,awaitHorn:true});
  assert.ok(M.shift(train));
  assert.ok(M.signalDeparture(train));
  train.brake=0;assert.ok(M.shift(train));
  train.brake=1;train.v=2;assert.ok(M.shift(train));
  train.v=0;train.power=1;train.effort=.8;
  assert.equal(M.shift(train),'');
  assert.ok(train.backing&&train.reverse===reverse&&!train.power&&!train.effort);
  train.brake=0;train.power=1;
  for(let i=0;i<1000;i++){
    M.step(line,train,.05);
    assert.ok(train.v<=M.reverseLimit/3.6);
  }
  assert.equal(train.metres,M.yardStart);
  assert.equal(train.v,0);
  assert.equal(M.shift(train),'');
  const station=line.calls[1].d;
  train.metres=station+75;
  M.step(line,train,.05);
  const fines=line.people?1:0;
  assert.equal(train.fines,fines);
  assert.equal(M.shift(train),'');
  train.power=1;train.brake=0;
  for(let i=0;i<80;i++)M.step(line,train,.05);
  const saved=JSON.parse(JSON.stringify(train));
  assert.ok(saved.metres<station+75&&saved.v>0);
  for(let i=0;i<600&&train.metres>station+25;i++){
    M.step(line,train,.05);M.step(line,saved,.05);
  }
  assert.deepEqual(train,saved);
  train.power=0;train.brake=1;
  for(let i=0;i<200;i++)M.step(line,train,.05);
  assert.ok(M.guide(line,train).aligned);
  assert.equal(train.fines,fines);
  assert.equal(train.missed,0);
  assert.ok(M.service(line,train));
  assert.ok(!train.backing&&M.shift(train));
  while(train.doors)M.step(line,train,.05);
  assert.equal(train.stop,2);
  assert.equal(train.reverse,reverse);
  assert.ok(line.people?train.awaitHorn:train.won);
}
for(const id of [0,1]){
  const line=M.route(id),train=M.initial(line,0,0);
  Object.assign(train,{master:true,stop:1,metres:line.calls[1].d+M.overrunLimit+1});
  M.step(line,train,.05);
  assert.ok(line.people?train.missed===1&&train.stop===2&&train.fines===1:train.failed);
}
console.log('Ré, freio, limite do pátio, salvamento e recuperação de plataforma OK.');
