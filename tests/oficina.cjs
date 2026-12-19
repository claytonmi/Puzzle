const assert=require('node:assert/strict');
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','src/games/oficina-orbital/oficina-modelo.js'),'utf8');
const M=Function(source+';return OficinaModelo')();
const clone=o=>JSON.parse(JSON.stringify(o));
const empty=M.assemble([]);
assert.ok(empty.issue);
assert.ok(M.assemble([{id:'probe'},{id:'motor'}]).issue);
assert.ok(M.assemble([...M.kit(0),{id:'motor'}]).issue);
const stack=M.kit(2);
const single=M.kit(0);
assert.equal(M.separatorSlot(single,2),3); // Arraste sobre o motor.
assert.equal(M.separatorSlot(single.slice(0,-1),2),-1);
const stub=single.concat({id:'sep'});
assert.equal(M.separatorSlot(stub,4),-1);
assert.match(M.assemble(stub).issue,/tanque e motor abaixo/);
const withEngine=stub.concat({id:'heavy'});
assert.match(M.assemble(withEngine).issue,/entre o separador/);
for(const design of [stub,withEngine,stub.concat({id:'large'})]){
  const fixed=M.completeStages(design);
  assert.deepEqual(fixed.map(o=>o.id),['probe','mini','motor','sep','large','heavy']);
  assert.ok(design.every(item=>fixed.includes(item)));
  const rocket=M.start(fixed,0);
  rocket.launched=true;
  for(let i=0;i<1800&&rocket.stages[1].fuel;i++)M.step(rocket,1/30);
  assert.ok(rocket.lifted&&rocket.stages[1].fuel===0);
  assert.ok(M.separate(rocket));
  const fuel=rocket.stages[0].fuel;
  M.step(rocket,1/30);
  assert.ok(rocket.burn>0&&rocket.stages[0].fuel<fuel);
}
assert.equal(M.completeStages(stack),null);
assert.equal(M.assemble(stack).stages.length,2);
assert.ok(M.assemble(stack).twr>1);
const base=M.start(stack,0);base.launched=true;
const loaded=M.weight(base.stages);
M.step(base,1/30);
assert.ok(M.weight(base.stages)<loaded&&base.burn>0&&base.sideBurn);
assert.ok(M.separate(base)&&base.stages.length===1&&base.drops===1);
assert.ok(!M.separate(base));
const circ=M.orbitInfo([M.orbit,0,0],[0,Math.sqrt(M.mu/M.orbit),0]);
assert.ok(Math.abs(circ.low-35000)<.01&&Math.abs(circ.high-35000)<.01);
const inert=M.start(M.kit(0),0);
inert.launched=true;inert.p=[M.orbit,0,0];inert.v=[0,Math.sqrt(M.mu/M.orbit),0];inert.throttle=0;
const before=M.weight(inert.stages);
for(let i=0;i<300;i++)M.step(inert,1/30);
assert.equal(M.weight(inert.stages),before);
assert.ok(Math.abs(M.norm(inert.p)-M.orbit)<2&&inert.p[1]>9400);
const tilt=M.start(M.kit(0),0);tilt.launched=true;
for(let i=0;i<40;i++)M.step(tilt,1/30,{x:.45,y:.7});
assert.ok(tilt.p[1]>0&&tilt.p[2]>0);
const d=M.fresh();
function fly(mission,payload){
  d.design=M.kit(mission);
  if(payload)d.design[0].id=payload;
  let f=M.start(d.design,mission);
  f.launched=true;
  for(let i=0;i<30000&&!f.end;i++){
    if(i===1800)f=clone(f);
    const mass=M.weight(f.stages);
    M.step(f,1/30);
    assert.ok(M.weight(f.stages)<=mass);
  }
  assert.ok(f.end);d.flight=f;M.finish(d);
  console.log(mission,f.payload,f.end,Math.round(f.peak),'m',Math.round(f.time),'s');
  return f;
}
assert.equal(fly(0).end,'Impacto no planeta');
assert.equal(fly(1).end,'Órbita estabelecida');
const lunar=fly(2);
assert.ok(lunar.touch<6&&lunar.drops===1&&lunar.peak>650000);
for(const id of ['hub','lab','solar','dock']){
  const f=fly(3,id);
  assert.ok(f.relative<3&&f.stationGap<22);
  Object.assign(d,clone(d));
}
assert.equal(d.tests,7);
assert.equal(d.station.length,4);
assert.equal(d.goals.length,20);
assert.equal(d.flight,null);
console.log('Montagem, massa, órbita, controle nos três eixos, pouso, 4 módulos e 20 metas OK');
