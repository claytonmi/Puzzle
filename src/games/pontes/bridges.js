const Bridges=(()=>{
  const $=id=>document.getElementById(id);
  const canvas=$('brScene'),g=canvas.getContext('2d');
  const materials={
    road:{cost:10,k:1300,limit:.062,color:'#384561'},
    wood:{cost:6,k:780,limit:.047,color:'#d78330'},
    steel:{cost:13,k:2200,limit:.06,color:'#2089ac'}
  };
  // A velocidade é horizontal. O motor perde velocidade na subida.
  const fleet={
    car:{name:'Carro',axle:.27,speed:1.95,climb:.88},
    tractor:{name:'Trator',axle:.31,speed:1.32,climb:.92},
    truck:{name:'Caminhão',axle:.37,speed:1.62,climb:.78},
    rally:{name:'Rali',axle:.28,speed:3.6,climb:.94},
    pickup:{name:'Picape',axle:.33,speed:2.25,climb:.86}
  };
  const levels=[
    ['Riacho',2,1.5,0,-1,'car'],
    ['Salto do Sol',3,1.3,1,1,'rally',3.35],
    ['Ladeira',4,2.1,0,1,'tractor'],
    ['Lombada',5,2,2,1,'pickup'],
    ['Serra Azul',5,3,0,-1,'truck'],
    ['Descida',6,1.6,3,-1,'car'],
    ['Morro Alto',6,2.5,0,1,'tractor'],
    ['Voo da Serra',7,2.4,3,1,'pickup',5.28],
    ['Rio Largo',8,4,4,-1,'truck'],
    ['Grande Salto',9,1.8,4,1,'rally',5.53]
  ].map(([name,n,load,pier,side,kind,launch],index)=>({
    name,n,load,pier,side,kind,launch,index,spec:fleet[kind]
  }));
  // Os nós inteiros conservam os IDs dos projetos salvos antes da subdivisão.
  const point=(x,y=0)=>Number.isInteger(x)&&Number.isInteger(y)?x+(y+2)*12:100+2*x+(y+2)*40;
  const X=id=>id<100?id%12:(id-100)%20/2;
  const Y=id=>id<100?Math.floor(id/12)-2:Math.floor((id-100)/20)/2-2;
  const dist=(a,b)=>Math.hypot(X(a)-X(b),Y(a)-Y(b));
  for(const level of levels){
    level.exit=[0,0,-1,0,0,1,-2,-.5,0,0][level.index];
    level.goal=[
      'Ligue as margens com uma pista reta e reforce a estrutura.',
      'Faça uma rampa no pilar e salte sobre o canal.',
      'Suba dois intervalos até a margem alta. Use reforços sob a pista.',
      'Faça uma lombada antes do pilar e volte ao nível da estrada.',
      'Ligue as duas fundações no rio à pista com barras de apoio.',
      'Cruze o pilar e desça dois intervalos até a margem baixa.',
      'Suba quatro intervalos. Apoie a subida por baixo.',
      'Aterrisse na margem elevada. Ajuste a velocidade.',
      'Use o pilar central para sustentar os dois vãos do caminhão.',
      'Lance o carro sobre o vão mais largo do vale.'
    ][level.index];
    const offset=Math.round(level.n*.5)/2;
    level.bases=[...new Set([offset,level.n-offset])].filter(x=>Math.abs(x-level.pier)>=.5);
  }
  for(const l of levels)Object.assign(l,{count:1,roof:[],zones:[]});
  // Perfil da pista sugerida em meios passos. Valores negativos sobem.
  // Zonas são volumes reservados ao tráfego, livres para as vigas laterais.
  function challenge(name,kind,load,profile,{count=1,roof=[],zones=[],pier=0,side=1}={}){
    const n=profile.length-1;
    const goal=[];
    if(roof.length)goal.push('Pendure a pista em todos os ganchos do teto.');
    if(zones.length)goal.push('Desvie '+(zones.length>1?'das áreas vermelhas.':zones[0][2]<-1?'por baixo da área vermelha.':'por cima da área vermelha.'));
    if(count>1)goal.push('Leve os '+count+' veículos até a saída.');
    levels.push({index:levels.length,name,kind,spec:fleet[kind],load,n,pier,side,
      profile,exit:profile[n],count,roof,zones,bases:zones.length&&!roof.length?[2,n-2]:[],goal:goal.join(' ')});
  }
  const flat=n=>Array(n+1).fill(0);
  const ridge=x=>[x-.48,x+.48,-.16,2];
  const overhang=x=>[x-.48,x+.48,-2,-.38];
  challenge('Pedra Alta','car',1.5,[0,-.5,-1,-1,-.5,0],{zones:[ridge(2.5)]});
  challenge('Gruta Azul','car',1.4,flat(4),{roof:[1,3]});
  challenge('Em dupla','car',1.6,flat(5),{count:2});
  challenge('Arco baixo','pickup',2,[0,.5,1,1,1,.5,0],{zones:[overhang(3)]});
  challenge('Mina de sal','pickup',2.2,flat(6),{roof:[1,3,5]});
  challenge('Dois tratores','tractor',2.5,[0,0,0,0,-.5,-1,-1],{count:2,pier:3});
  challenge('Recife','car',1.6,[0,-.5,-1,-1,-1,-.5,0,0],{zones:[ridge(3)],count:2});
  challenge('Galeria','truck',3,flat(7),{roof:[1,3,4,6]});
  challenge('Trio na serra','pickup',2.1,flat(8),{count:3,pier:4,side:-1});
  challenge('Serpentina','car',1.6,[0,-.5,-1,-.5,0,.5,1,.5,0],{zones:[ridge(2),overhang(6)]});
  challenge('Eco profundo','car',1.7,flat(6),{roof:[2,4],count:2});
  challenge('Carga dupla','truck',3.4,flat(8),{count:2,pier:3});
  challenge('Passo estreito','car',1.7,[0,.5,1,1,1,.5,0,0],{zones:[overhang(3)],count:3});
  challenge('Túnel de jade','pickup',2.2,[0,0,-.5,-.5,-.5,0,0],{roof:[1,3,5],zones:[ridge(3)]});
  challenge('Ponte postal','car',1.6,[0,0,-.5,-1,-1,-1,-.5,0,0],{count:4,zones:[ridge(4)]});
  challenge('Abismo','truck',3.2,flat(8),{roof:[1,3,5,7],count:2});
  challenge('Duas cristas','pickup',2,[0,-.5,-1,-.5,0,0,-.5,-1,-.5,0],{zones:[ridge(2),ridge(7)],count:2,pier:4});
  challenge('Expedição','tractor',2.4,flat(9),{roof:[1,3,5,7,8],count:3});
  challenge('Frete pesado','truck',3.6,[0,0,0,0,0,-.5,-1,-1,-.5,0],{count:3,pier:4,zones:[ridge(6.5)]});
  challenge('Caverna final','pickup',2.4,[0,0,-.5,-.5,0,0,-.5,-.5,0,0],{roof:[1,3,5,7,8],zones:[ridge(2.5),ridge(6.5)],count:4});
  const fixed=(l,i)=>Y(i)===-2&&l.roof.includes(X(i))||Y(i)===0&&(X(i)===0||X(i)===l.pier)||X(i)===l.n&&Y(i)===l.exit||
    Y(i)===2&&l.bases.includes(X(i));
  const cost=edges=>edges.reduce((sum,e)=>sum+Math.ceil(dist(e.a,e.b)*materials[e.type].cost),0);
  function plan(l,type){
    const out=[];
    const add=(a,b,t=type)=>out.push({a,b,type:t});
    for(let x=0;x<l.n;x++)add(point(x),point(x+1),'road');
    const spans=l.pier?[0,l.pier,l.n]:[0,l.n];
    for(let k=1;k<spans.length;k++){
      const a=spans[k-1],b=spans[k];
      for(let x=a+1;x<b;x++){
        const p=point(x,l.side);
        add(point(x-1),p);
        add(p,point(x));
        if(x>a+1)add(point(x-1,l.side),p);
        if(x===b-1)add(p,point(b));
      }
    }
    return out;
  }
  // Modelo de jogo em unidades de grade, com barras elásticas e amortecimento.
  function simulation(l,edges,power=1){
    const nodes=new Map();
    function node(id){
      if(!nodes.has(id))nodes.set(id,{id,x:X(id),y:Y(id),vx:0,vy:0,locked:fixed(l,id),mass:.26});
      return nodes.get(id);
    }
    const bars=edges.map(e=>{
      const a=node(e.a),b=node(e.b),length=dist(e.a,e.b);
      const mass=length*(e.type==='steel'?.085:.05);
      a.mass+=mass;b.mass+=mass;
      return {a,b,length,type:e.type,stress:0};
    });
    const road=Array(2*l.n);
    for(const bar of bars)if(bar.type==='road'){
      const [a,b]=X(bar.a.id)<X(bar.b.id)?[bar.a,bar.b]:[bar.b,bar.a];
      for(let k=2*X(a.id);k<2*X(b.id);k++)road[k]={a,b};
    }
    const cars=Array.from({length:l.count},(_,i)=>({
      l,road,x:-.75-i*(l.kind==='truck'?1.78:1.48),y:0,vx:l.spec.speed,vy:0,
      air:false,angle:0,impact:0,rotation:0,speed:(l.launch||l.spec.speed)*power
    }));
    return {l,nodes,bars,road,cars,x:-.75,y:0,air:false,peak:0,failed:false,won:false};
  }
  const dt=1/180,gravity=12;
  function surface(s,x){
    if(x<0||x>=s.l.n)return {y:x<0?0:s.l.exit,slope:0};
    const section=s.road[Math.floor(x*2)];
    if(!section)return null;
    const {a,b}=section,t=Math.min(1,Math.max(0,(x-a.x)/Math.max(.1,b.x-a.x)));
    return {a,b,t,y:a.y+(b.y-a.y)*t,slope:(b.y-a.y)/Math.max(.1,b.x-a.x)};
  }
  function drive(s){
    const prev=surface(s,s.x),before=s.y;
    if(!s.air){
      const target=s.speed*(prev?.slope<-.4?s.l.spec.climb:1);
      s.vx+=(target-s.vx)*Math.min(1,dt*12);
    }
    s.x+=s.vx*dt;
    s.rotation+=s.vx*dt/.12;
    const next=surface(s,s.x);
    if(!s.air){
      if(next&&next.y<before-.14){s.failed=true;s.reason='wall';return}
      if(!next||next.y>before+.14||(prev?.slope<-.55&&next.slope>-.2)){
        s.vy=s.vx*(prev?.slope||0);s.air=true;
      }else s.y=next.y;
    }
    if(s.air){
      s.vy+=gravity*dt;s.y+=s.vy*dt;
      if(next&&s.y>next.y+.13&&before>next.y+.11){
        s.failed=true;s.reason='short';return;
      }
      if(next&&s.y>=next.y&&s.vy>=next.slope*s.vx){
        s.impact=Math.min(1.6,Math.max(0,(s.vy-next.slope*s.vx)/6));
        s.y=next.y;s.air=false;s.vy=0;
      }
      if(s.y>2.35){s.failed=true;s.reason='fall';return}
    }
    const a=s.l.spec.axle,rear=surface(s,s.x-a),front=surface(s,s.x+a);
    const tilt=s.air?Math.atan2(s.vy,s.vx)*.7:
      rear&&front&&Math.abs(front.y-rear.y)<1?Math.atan2(front.y-rear.y,2*a):Math.atan(next?.slope||0);
    s.angle+=(tilt-s.angle)*dt*16;
    if(!s.air){
      for(const contact of [rear,front]){
        if(!contact?.a||Math.abs(contact.y-s.y)>a+.15)continue;
        const load=s.l.load*4.9*(1+s.impact);
        contact.a.fy+=load*(1-contact.t);contact.b.fy+=load*contact.t;
      }
      s.impact*=.92;
    }
  }
  // Teste de eixos separadores entre o veículo inclinado e a área proibida.
  function hitsZone(car,[left,right,top,bottom]){
    const w=car.l.kind==='truck' ? .655 : .5;
    const h=({truck:.4,tractor:.47})[car.l.kind]||.28;
    const c=Math.cos(car.angle),s=Math.sin(car.angle);
    const x=car.x+h*s-(left+right)/2,y=car.y-h*c-(top+bottom)/2;
    const a=(right-left)/2,b=(bottom-top)/2;
    const u=Math.abs(c),v=Math.abs(s);
    return Math.abs(x)<a+w*u+h*v&&Math.abs(y)<b+w*v+h*u&&
      Math.abs(x*c+y*s)<w+a*u+b*v&&Math.abs(y*c-x*s)<h+a*v+b*u;
  }
  function step(s){
    if(s.failed||s.won)return;
    for(const p of s.nodes.values()){p.fx=0;p.fy=p.mass*4}
    // Todos os eixos carregam a mesma estrutura antes de integrar as barras.
    s.air=false;
    for(const car of s.cars){
      drive(car);
      s.air||=car.air;
      if(car.failed){s.failed=true;s.reason=car.reason;break}
      if(s.l.roof.length&&hitsZone(car,[0,s.l.n,-4,-2])){
        s.failed=true;s.reason='roof';break;
      }
      if(s.l.zones.some(zone=>hitsZone(car,zone))){
        s.failed=true;s.reason='zone';break;
      }
    }
    const tail=s.cars[s.cars.length-1];
    s.x=tail.x;s.y=tail.y;
    for(const bar of s.bars){
      const {a,b,length,type}=bar,m=materials[type];
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.0001;
      const nx=dx/d,ny=dy/d,strain=(d-length)/length;
      const force=m.k*strain+5*((b.vx-a.vx)*nx+(b.vy-a.vy)*ny);
      a.fx+=force*nx;a.fy+=force*ny;b.fx-=force*nx;b.fy-=force*ny;
      bar.stress=Math.abs(strain)/m.limit;s.peak=Math.max(s.peak,bar.stress);
      if(bar.stress>1){s.failed=true;bar.broken=true}
    }
    for(const p of s.nodes.values()){
      if(p.locked)continue;
      p.vx=(p.vx+dt*p.fx/p.mass)*.981;p.vy=(p.vy+dt*p.fy/p.mass)*.981;
      p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(Math.abs(p.y-Y(p.id))>.55||Math.abs(p.x-X(p.id))>.55){s.failed=true;p.loose=true}
    }
    for(const seg of s.road)if(seg)for(const p of [seg.a,seg.b]){
      if(Math.abs(p.y-Y(p.id))>.19){s.failed=true;p.loose=true}
    }
    if(!s.failed&&s.cars.every(c=>!c.air&&c.x>s.l.n+.5))s.won=true;
  }
  function guide(l){
    if(l.profile){
      const at=x=>point(x,l.profile[x]);
      if(l.roof.length){
        const edges=[];
        for(let x=0;x<l.n;x++)edges.push({a:at(x),b:at(x+1),type:'road'});
        for(let x=1;x<l.n;x++){
          for(const hook of l.roof)if(Math.abs(hook-x)<=1)
            edges.push({a:point(hook,-2),b:at(x),type:'steel'});
        }
        return edges;
      }
      const shift=id=>point(X(id),Y(id)+l.profile[X(id)]);
      const truss=plan(l,'steel').map(e=>({...e,a:shift(e.a),b:shift(e.b)}));
      for(const x of l.bases){
        const base=point(x,2),top=shift(point(x,1));
        if(base!==top)truss.push({a:base,b:top,type:'steel'});
      }
      return truss;
    }
    if(l.exit&&!l.launch){
      const rise=id=>{
        const delta=l.exit>0?Math.min(l.exit,Math.max(0,X(id)-l.pier)*.5):
          -Math.min(-l.exit,Math.max(0,X(id)-1)*.5);
        return point(X(id),Y(id)+delta);
      };
      return plan(l,'steel').map(e=>({...e,a:rise(e.a),b:rise(e.b)}));
    }
    if(l.launch){
      const p=l.pier,top=point(p,-1);
      const edges=plan({...l,n:p,pier:0},p>2?'steel':'wood');
      // O último trecho do tabuleiro vira a base horizontal da rampa.
      for(const e of edges)if(e.type==='road'&&e.b===point(p))e.type='steel';
      if(p===1)edges.length=0;
      edges.push({a:point(p-1),b:top,type:'road'},{a:point(p),b:top,type:p===1?'wood':'steel'});
      return edges;
    }
    if(l.index===4){
      const out=[];
      for(let i=0;i<5;i++)out.push({a:point(i),b:point(i+1),type:'road'});
      for(const sign of [1,-1]){
        const p=(x,y)=>point(sign===1?x:5-x,y);
        const add=(x,y,u,v,type='wood')=>out.push({a:p(x,y),b:p(u,v),type});
        add(0,0,1,.5);add(1,0,1,.5);add(2,0,1,.5);
        add(1,.5,1.5,2,'steel');add(2,0,1.5,2,'steel');
      }
      return out;
    }
    if(l.index===3){
      const edges=plan(l,'wood');
      for(const e of edges)if(e.type==='road'&&X(e.a)<2)e.type='wood';
      edges.push({a:point(0),b:point(1,-1),type:'road'},
        {a:point(1,-1),b:point(2),type:'road'},{a:point(1,-1),b:point(1),type:'wood'});
      return edges;
    }
    const edges=plan(l,'wood');
    for(const e of edges){
      if(e.type!=='road'&&[2,4,6,8].includes(l.index))e.type='steel';
    }
    return edges;
  }
  for(const l of levels){
    l.guide=guide(l);
    // Mantém a meta e o orçamento da Serra Azul para projetos já salvos.
    l.target=l.index===4?236:cost(l.guide);
    l.limit=Math.ceil(l.target*1.23/5)*5;
  }

  const key='pontes_vale_v3';
  function read(){
    const saved=StorageBox.get(key);
    if(saved){
      if(saved.best[9])saved.unlocked=Math.max(saved.unlocked,10);
      return saved;
    }
    const prior=StorageBox.get('pontes_vale_v2');
    if(prior){
      if(prior.best[9])prior.unlocked=Math.max(prior.unlocked,10);
      for(const level of levels)if(level.exit){
        delete prior.designs[level.index];
        delete prior.best[level.index];
      }
      return prior;
    }
    const old=StorageBox.get('pontes_vale_v1');
    // Preserva os projetos compatíveis e os desbloqueios da campanha anterior.
    const data={stage:old?.stage||0,designs:{},best:{},powers:{},unlocked:old?.stage||0};
    if(old)for(const level of levels){
      const i=level.index;
      if(old.best[i])data.unlocked=Math.max(data.unlocked,Math.min(i+1,levels.length-1));
      if(!level.launch&&!level.exit&&i!==3){
        if(old.designs[i])data.designs[i]=old.designs[i];
        if(old.best[i])data.best[i]=old.best[i];
      }
    }
    return data;
  }
  const tools=[...document.querySelectorAll('[data-material]')];
  const vehicle=l=>l.spec.name;
  const rating=(l,c)=>c<=l.target?3:c<=(l.target+l.limit)/2?2:1;
  const labels={road:'Pista',wood:'Madeira',steel:'Aço'};
  let data,l,edges,undo,tool,selected,pointer,showGuide,run,raf,time,acc,active=false;
  const msg=t=>$('brMessage').textContent=t;
  const save=()=>{data.designs[l.index]=edges;StorageBox.set(key,data)};
  function summary(){
    const d=read(),total=Object.keys(d.best).length;
    $('bridgeInfo').textContent=total===levels.length?levels.length+' pontes concluídas':'Fase '+(d.stage+1)+' · '+total+'/'+levels.length+' pontes';
    $('bridgePlay').textContent=total||d.designs[d.stage]?.length?'Continuar':'Jogar';
  }
  function open(){
    active=true;data=read();loadLevel(data.stage);
  }
  function close(){
    active=false;cancelAnimationFrame(raf);run=pointer=null;
  }
  function loadLevel(i){
    cancelAnimationFrame(raf);run=null;pointer=null;selected=null;
    data.stage=i;l=levels[i];
    $('brSpeed').value=data.powers[i]||100;
    $('brSpeedValue').textContent=$('brSpeed').value+'%';
    edges=data.designs[i]||[];undo=[];
    showGuide=i<=1&&!data.best[i];tool='road';
    $('brMap').hidden=$('brResult').hidden=true;
    $('brName').textContent=(i+1)+' · '+l.name;
    $('brVehicle').textContent=(l.count>1?l.count+' × ':'')+vehicle(l)+' · carga '+Number((l.load*l.count).toFixed(1)).toLocaleString('pt-BR');
    save();refresh();
  }
  function map(){
    const list=$('brMap');list.hidden=!list.hidden;
    if(list.hidden)return;
    list.replaceChildren();
    for(const level of levels){
      const i=level.index,b=document.createElement('button'),best=data.best[i];
      b.disabled=i>data.unlocked;
      if(i===l.index)b.setAttribute('aria-current','step');
      b.textContent=(i+1)+' · '+level.name+(best?' '+ '★'.repeat(rating(level,best)):b.disabled?' 🔒':'');
      b.onclick=()=>loadLevel(i);list.append(b);
    }
    list.scrollTop=0;
    const current=list.children[l.index].getBoundingClientRect();
    list.scrollTop=Math.max(0,current.top-list.getBoundingClientRect().top-65);
  }
  function same(e,a,b){return e.a===a&&e.b===b||e.b===a&&e.a===b}
  function built(e){
    // Uma barra da dica pode ter sido dividida por encaixes intermediários.
    const length=dist(e.a,e.b);
    const inside=p=>Math.abs(dist(e.a,p)+dist(p,e.b)-length)<1e-6;
    let covered=0;
    for(const f of edges){
      if(f.type===e.type&&inside(f.a)&&inside(f.b))covered+=dist(f.a,f.b);
    }
    return covered>=length-1e-6;
  }
  function missing(){return l.guide.find(e=>!built(e))}
  function instructions(){
    if(tool==='erase')return 'Toque no meio de uma barra para removê-la e recuperar seu custo.';
    if(showGuide){
      const next=missing();
      if(next&&next.type!==tool)return 'Selecione '+labels[next.type]+' e ligue as pontas do traço pontilhado mais grosso.';
      if(next)return 'Siga o traço pontilhado com '+labels[next.type]+'. Toque nas duas pontas ou arraste.';
      return 'Teste a travessia. Se a ponte ceder, reforce os trechos vermelhos com aço.';
    }
    if(tool==='road'||l.profile)return l.goal;
    return 'Use as bases amarelas no rio e forme triângulos com barras de até cinco intervalos.';
  }
  function refresh(info){
    $('brCost').textContent='$'+cost(edges)+' / $'+l.limit;
    $('brTrack').firstElementChild.style.width=(100*cost(edges)/l.limit)+'%';
    $('brHelp').setAttribute('aria-pressed',String(showGuide));
    $('brTest').textContent=run?'Parar ■':'Testar ▶';
    $('brUndo').disabled=!!run||!undo.length;
    $('brReset').disabled=!!run||!edges.length;
    $('brSpeed').disabled=$('brHelp').disabled=$('brLevels').disabled=!!run;
    for(const b of tools){b.disabled=!!run;b.setAttribute('aria-pressed',String(tool===b.dataset.material))}
    msg(info||instructions());draw();
  }
  function commit(next){
    if(cost(next)>l.limit){refresh('Orçamento excedido. Troque uma barra de aço por madeira ou apague um trecho.');return}
    undo.push(edges);if(undo.length>80)undo.shift();
    edges=next;save();
    
    refresh();
  }
  function connect(a,b){
    selected=null;
    let additions=[];
    if(tool==='road'){
      if(X(a)>X(b))[a,b]=[b,a];
      const length=X(b)-X(a),rise=Y(b)-Y(a);
      if(!length||Math.abs(rise)>length){refresh('Inclinação excessiva. Avance ao menos uma coluna por ponto de altura.');return}
      if((X(a)===0&&Y(a)!==0)||(X(b)===l.n&&Y(b)>l.exit)){
        refresh('Comece a pista no apoio amarelo da esquerda.');return;
      }
      const at=i=>point(X(a)+i,Y(a)+Math.round(2*i*rise/length)/2);
      for(let i=0;i<length;){
        const end=Math.min(i+1,length);
        if(!gridPoints().includes(at(i))||!gridPoints().includes(at(end))){
          refresh('A pista não pode atravessar o pilar.');return;
        }
        additions.push({a:at(i),b:at(end),type:tool});
        i=end;
      }
    }else{
      if(dist(a,b)>2.51){refresh('Use até cinco intervalos de grade por barra.');return}
      additions=[{a,b,type:tool}];
    }
    // Recorta só a parte da pista que o jogador redesenhou.
    const next=[];
    for(const e of edges){
      if(same(e,a,b))continue;
      if(tool!=='road'||e.type!=='road'||X(e.b)<=X(a)||X(e.a)>=X(b)){
        if(!additions.some(f=>same(e,f.a,f.b)))next.push(e);
        continue;
      }
      if(X(e.a)<X(a))next.push({...e,b:a});
      if(X(e.b)>X(b))next.push({...e,a:b});
    }
    // Uma ponta inserida sobre uma barra existente cria uma junta física.
    // Um simples cruzamento sem ponta continua independente.
    const all=next.concat(additions);
    const nodes=[...new Set(all.flatMap(e=>[e.a,e.b]))];
    const result=[];
    for(const e of all){
      const cuts=nodes.filter(p=>Math.abs(dist(e.a,p)+dist(p,e.b)-dist(e.a,e.b))<1e-6)
        .sort((p,q)=>dist(e.a,p)-dist(e.a,q));
      for(let i=1;i<cuts.length;i++){
        const a=cuts[i-1],b=cuts[i],idx=result.findIndex(f=>same(f,a,b));
        if(idx>=0)result[idx]={a,b,type:e.type};
        else result.push({a,b,type:e.type});
      }
    }
    if(result.some(e=>e.type==='road'&&Math.abs(Y(e.b)-Y(e.a))>X(e.b)-X(e.a))){
      refresh('Esse encaixe deixa o trecho vizinho íngreme demais. Apague o trecho antes de refazer a pista.');return;
    }
    commit(result);
  }
  function gridPoints(){
    if(l.grid)return l.grid;
    const pts=[];
    for(let x=0;x<=l.n;x+=.5)for(let y=-2;y<=2;y+=.5){
      if((y>0&&(x===0||x===l.pier))||(x===l.n&&y>l.exit))continue;
      pts.push(point(x,y));
    }
    return l.grid=pts;
  }
  const width=1000,height=720;
  const unit=()=>Math.min(111, width/(l.n+3.1));
  const px=x=>width/2+(x-l.n/2)*unit(),py=y=>338+y*unit();
  function cursor(e){
    const r=canvas.getBoundingClientRect();
    return {x:((e.clientX-r.left)/r.width*width-width/2)/unit()+l.n/2,y:((e.clientY-r.top)/r.height*height-338)/unit()};
  }
  function nearest(q){
    let found=null,d=.36;
    for(const id of gridPoints()){
      const r=Math.hypot(q.x-X(id),q.y-Y(id));
      if(r<d){d=r;found=id}
    }
    return found;
  }
  function erase(q){
    let found=null,d=.27;
    for(const e of edges){
      const ax=X(e.a),ay=Y(e.a),dx=X(e.b)-ax,dy=Y(e.b)-ay;
      const t=Math.max(0,Math.min(1,((q.x-ax)*dx+(q.y-ay)*dy)/(dx*dx+dy*dy)));
      const r=Math.hypot(ax+dx*t-q.x,ay+dy*t-q.y);
      if(r<d){found=e;d=r}
    }
    if(found)commit(edges.filter(e=>e!==found));
  }
  canvas.onpointerdown=e=>{
    if(!active||run||!e.isPrimary||e.button!==0)return;
    $('brMap').hidden=true;
    const q=cursor(e),id=nearest(q);
    if(tool==='erase'){erase(q);return}
    if(id===null){selected=null;draw();return}
    canvas.setPointerCapture(e.pointerId);
    pointer={id:e.pointerId,start:id,end:id};
    draw();
  };
  canvas.onpointermove=e=>{
    if(pointer?.id!==e.pointerId)return;
    const id=nearest(cursor(e));
    if(pointer.end!==id){pointer.end=id;draw()}
  };
  canvas.onpointerup=e=>{
    if(pointer?.id!==e.pointerId)return;
    const start=pointer.start,end=nearest(cursor(e));pointer=null;
    if(end===null){selected=null;draw();return}
    if(start!==end)connect(start,end);
    else if(selected!==null&&selected!==end)connect(selected,end);
    else{selected=selected===end?null:end;refresh(selected===null?null:'Agora toque no outro ponto.')}
  };
  canvas.onpointercancel=canvas.onlostpointercapture=()=>{if(pointer){pointer=null;draw()}};

  function line(x,y,u,v,c,w){
    g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
  }
  function disc(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
  function poly(c,...pts){
    g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
  }
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function grad(y,end,a,b){
    const c=g.createLinearGradient(0,y,0,end);c.addColorStop(0,a);c.addColorStop(1,b);return c;
  }
  const bg=document.createElement('canvas');
  bg.width=width;bg.height=height;
  let painted=-1;
  let world;
  function scene(state){
    if(world===undefined){
      try{world=typeof createBridgeWorld==='function'?createBridgeWorld(width,height):null}
      catch(error){console.warn('WebGL indisponível',error);world=null}
      // O fundo da montagem é desenhado uma vez. Refaça quando a foto do céu abrir.
      world?.canvas.addEventListener('ceupronto',()=>{painted=-1;draw()});
    }
    return world?.render(l,state,unit());
  }
  function footing(x,y,r){
    const depth=dy*.75;
    poly('#14252c65',[x-r,y+9],[x+r,y+9],[x+r+50,y+26],[x+20,y+26]);
    poly('#6d685c',[x+r,y-7],[x+r+15,y-depth-7],[x+r+15,y-depth+12],[x+r,y+12]);
    rect(x-r,y-7,2*r,19,grad(y-7,y+12,'#d3c7a6','#8b826e'));
    poly('#eee2be',[x-r,y-7],[x-r+15,y-depth-7],[x+r+15,y-depth-7],[x+r,y-7]);
    line(x-r,y-6,x+r,y-6,'#ffedc8',3);
  }
  function landscape(){
    g.save();
    rect(0,0,width,height,grad(0,height,'#97cbea','#376e72'));
    rect(0,py(2)+20,width,height,grad(py(2)+20,height,'#46a9ac','#215974'));
    g.restore();
    for(const side of [-1,1]){
      const x=px(side<0?0:l.n);
      g.save();g.translate(x,py(side<0?0:l.exit));g.scale(side,1);
      // Encontros de concreto e arcos do viaduto de acesso.
      const wall=grad(0,340,'#514d43','#c4b698');
      for(let i=0;i<width/2;i+=154){
        rect(i+9,16,27,357,'#524e42');
        rect(i,18,28,356,wall);
        rect(i,35,5,331,'#f4dcb853');
        rect(i-6,337,40,41,'#a1977e');
        rect(i-9,371,48,10,'#766d5c');
        g.beginPath();g.moveTo(i,0);g.lineTo(i,165);
        g.bezierCurveTo(i+25,20,i+154,15,i+172,165);
        g.lineTo(i+172,0);g.closePath();g.fillStyle='#4d493f';g.fill();
        g.beginPath();g.moveTo(i,0);g.lineTo(i,145);
        g.bezierCurveTo(i+25,0,i+146,0,i+166,145);
        g.lineTo(i+166,0);g.closePath();g.fillStyle=grad(0,145,'#978970','#d7c7a4');g.fill();
        for(let j=45;j<340;j+=29)rect(i,j,28,1,'#25221944');
      }
      rect(0,5,560,24,'#baaa8e');rect(0,24,560,6,'#594f40');
      g.restore();
      const y=py(side<0?0:l.exit);deck(x,y,x+side*560,y);
    }
    if(l.pier){
      const x=px(l.pier);
      footing(x,636,35);
      poly('#4e504a',[x+12,338],[x+12+dx,338-dy],[x+24+dx,627-dy],[x+24,627]);
      poly(grad(338,627,'#756d5e','#c1b89f'),[x-14,338],[x+14,338],[x+24,627],[x-24,627]);
      footing(x,345,26);
    }
    for(const x of l.bases){
      footing(px(x),py(2)+8,22);
      line(px(x)-31,py(2)+21,px(x)+26,py(2)+21,'#fff4d88a',2);
      rect(px(x)-12,py(2)-6,24,8,'#403c32');
    }
    g.save();g.translate(0,l.exit*unit());
    const flag=px(l.n)+35+dx;
    line(flag,338-dy,flag,200,'#242e38',6);
    line(flag-1,338-dy,flag-1,200,'#ffebc4',3);
    disc(flag,198,5,'#ffc144');
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)rect(flag+i*12,202+j*12,12,12,(i+j)%2?'#28324b':'#fff');
    g.restore();
    bg.getContext('2d').drawImage(canvas,0,0);
    painted=l.index;
  }
  function obstacles(){
    if(l.roof.length){
      const y=py(-2);
      rect(0,0,width,y-9,grad(0,y,'#0d1526','#334057'));
      for(let i=0;i<width;i+=47){
        poly('#485169',[i,y-19],[i+51,y-23],[i+18,y-2+(i%17)]);
      }
      for(const hook of l.roof){
        const x=px(hook);
        rect(x-20,y-33,40,14,'#ffbd34');
        rect(x-5,y-24,10,25,'#ffeea3');
      }
    }
    for(const [a,b,top,bottom] of l.zones){
      const x=px(a),u=px(b),y=py(top),v=py(bottom);
      rect(x,y,u-x,v-y,'#ed183960');
      for(let j=y;j<v+u-x;j+=25){
        line(x+Math.max(0,j-v),Math.min(j,v),Math.min(u,x+j-y),Math.max(y,j-u+x),'#ff9c9077',6);
      }
      g.strokeStyle='#ff5349';g.lineWidth=4;g.strokeRect(x,y,u-x,v-y);
      disc((x+u)/2,(y+v)/2,21,'#fff');
      disc((x+u)/2,(y+v)/2,18,'#ec2433');
      rect((x+u)/2-12,(y+v)/2-4,24,8,'#fff');
    }
  }
  function blueprint(){
    rect(0,0,width,height,'#07132499');
    const step=unit()/2;
    for(let i=-14;i<=2*l.n+14;i++){
      const x=px(i/2),y=py(i/2),c=i%2?'#deeeff38':'#deeeff61';
      line(x,0,x,height,c,1.6);line(0,y,width,y,c,1.6);
    }
    for(const e of edges){
      const x=px(X(e.a)),y=py(Y(e.a)),u=px(X(e.b)),v=py(Y(e.b));
      line(x,y,u,v,'#11191d',16);
      line(x,y,u,v,e.type==='road'?'#94cc53':e.type==='wood'?'#e0924c':'#48c6dc',10);
      line(x,y-3,u,v-3,'#fffbd087',2);
    }
    if(pointer&&pointer.end!==null){
      const {start,end}=pointer;
      const x=px(X(end)),y=py(Y(end));
      line(px(X(start)),py(Y(start)),x,y,'#71fbe2',7);
      line(x-step,y,x+step,y,'#fff',2);line(x,y-step,x,y+step,'#fff',2);
      if(start!==end){
        const costNow=Math.ceil(dist(start,end)*materials[tool].cost);
        const label=Math.min(width-65,Math.max(65,x));
        rect(label-55,y-94,110,46,'#0c2537');
        g.font='bold 30px sans-serif';g.textAlign='center';g.fillStyle='#ffe189';
        g.fillText('~$'+costNow,label,y-60);
      }
    }
    const used=new Set(edges.flatMap(e=>[e.a,e.b]));
    for(const id of gridPoints()){
      const x=px(X(id)),y=py(Y(id)),anchor=fixed(l,id);
      const busy=anchor||used.has(id);
      if(id===selected||pointer?.start===id||pointer?.end===id)disc(x,y,19,'#39f3c9');
      disc(x,y,anchor?15:busy?12:5,'#172430b0');
      disc(x,y,anchor?11:busy?9:3.3,anchor?'#ffcd43':busy?'#e9fffa':'#eefaffbc');
      if(busy)disc(x,y,4,anchor?'#91521a':'#65b9b3');
    }
  }
  const dx=16,dy=29;
  function deck(x,y,u,v,warning){
    if(x>u){deck(u,v,x,y,warning);return}
    const stripe=(z,color,w)=>line(x+dx*z,y-9-dy*z,u+dx*z,v-9-dy*z,color,w);
    g.save();g.lineCap='butt';
    poly('#27344a',[x,y-9],[u,v-9],[u+dx,v-dy-9],[x+dx,y-dy-9]);
    stripe(.99,'#1f2d46',6);
    poly(warning||grad(Math.min(y,v)-dy-9,Math.max(y,v)-9,'#384966','#687791'),
      [x,y-9],[u,v-9],[u+dx,v-dy-9],[x+dx,y-dy-9]);
    poly('#243449',[u,v-9],[u+dx,v-dy-9],[u+dx,v-dy+9],[u,v+9]);
    stripe(.91,'#ccdfed',2);stripe(.09,'#ebf3ff',2);
    g.setLineDash([19,13]);stripe(.5,'#ffdf73',4);g.setLineDash([]);
    poly(warning||'#263047',[x,y-9],[u,v-9],[u,v+9],[x,y+9]);
    line(x,y-7,u,v-7,'#aab8ca',4);
    line(x,y+7,u,v+7,'#182138',4);
    g.restore();
  }
  function structure(){
    const bars=run?run.bars:edges;
    // Duas treliças, contraventamentos e tabuleiro.
    for(let pass=0;pass<3;pass++)for(const edge of bars){
      const road=edge.type==='road';
      if(road!==(pass===2))continue;
      const a=run?edge.a:{x:X(edge.a),y:Y(edge.a)},b=run?edge.b:{x:X(edge.b),y:Y(edge.b)};
      const x=px(a.x),y=py(a.y),u=px(b.x),v=py(b.y);
      const warning=edge.broken||edge.stress>.85?'#ff374d':edge.stress>.65?'#ffae29':null;
      if(road){
        deck(x,y,u,v,warning);
        for(const t of [0,.5,1]){
          const a=x+(u-x)*t+dx,b=y+(v-y)*t-dy-9;
          line(a,b,a,b-13,'#263c2d',3);
        }
        line(x+dx,y-dy-22,u+dx,v-dy-22,'#4e8437',4);
        line(x+dx,y-dy-24,u+dx,v-dy-24,'#cbd891',1.5);
        continue;
      }
      const wood=edge.type==='wood';
      if(!pass){
        line(x+dx,y-dy,u+dx,v-dy,wood?'#653b24':'#183d37',12);
        line(x,y,x+dx,y-dy,'#384460',8);
        line(u,v,u+dx,v-dy,'#384460',8);
      }else{
        line(x,y+2,u,v+2,'#223149',16);
        line(x,y,u,v,warning||(wood?'#9d592c':'#397542'),12);
        line(x,y-4,u,v-4,wood?'#e4a458':'#acd36c',3);
      }
    }
  }
  function wheel(car,x,r,tractor=false){
    g.save();g.translate(x,-r);g.rotate((car.rotation||0)*12/r);
    disc(0,0,r,'#172134');disc(0,0,r*.79,'#394252');
    for(let i=0;i<12;i++){
      g.rotate(Math.PI/6);
      if(tractor)rect(-2,-r-1,4,4,'#18212c');
      if(i%2===0)line(0,-r*.22,0,-r*.61,'#bccbd6',2);
    }
    disc(0,0,r*.48,tractor?'#ffc330':'#e8eff5');disc(0,0,r*.25,'#475065');
    g.restore();
  }
  function drawCar(car){
    const {x,y}=car;
    const a=l.spec.axle*100,s=unit()/100;
    const shadow=run?surface(run,x):{y:0};
    if(shadow){
      g.fillStyle='#12223c44';g.beginPath();
      g.ellipse(px(x)+dx*.5,py(shadow.y)-10-dy*.5,s*55,17,Math.atan(shadow.slope||0),0,Math.PI*2);g.fill();
    }
    const angle=car.angle||0;
    g.save();g.translate(px(x)+dx*.18,py(y)-9-dy*.18);
    g.rotate(angle);g.scale(s,s);
    // A profundidade projetada permanece alinhada à pista enquanto a carroceria gira.
    const depth=.65/s;
    const ex=depth*(dx*Math.cos(angle)-dy*Math.sin(angle));
    const ey=depth*(-dy*Math.cos(angle)-dx*Math.sin(angle));
    const rear=l.kind==='tractor'?21:12,front=l.kind==='tractor'?14:12;
    g.save();g.translate(ex,ey);wheel(car,-a,rear);wheel(car,a,front);g.restore();
    function body(color,roof,nose,...pts){
      for(let i=0;i<pts.length;i++){
        const [x,y]=pts[i],[u,v]=pts[(i+1)%pts.length];
        if((u-x)*ey-(v-y)*ex>=0)continue;
        poly(Math.abs(u-x)>Math.abs(v-y)?roof:nose,[x,y],[u,v],[u+ex,v+ey],[x+ex,y+ey]);
        line(x+ex,y+ey,u+ex,v+ey,'#ffffff66',1.5);
      }
      poly(color,...pts);
    }
    const box=(x,y,w,h,c,top,side)=>body(c,top,side,[x,y],[x+w,y],[x+w,y+h],[x,y+h]);
    function grille(x,y){
      const strip=(a,b,h,c,w)=>line(x+a*ex,y+a*ey+h,x+b*ex,y+b*ey+h,c,w);
      strip(.05,.95,1,'#202c3c',6);
      strip(.08,.22,0,'#fff6be',5);
      strip(.78,.92,0,'#fff6be',5);
      strip(.1,.9,7,'#46536a',3);
    }
    const glass=grad(-57,-25,'#afe9fc','#233a60');
    const metal=grad(-45,-10,'#ffcf52','#e35221');
    g.save();g.translate(0,Math.min(4,(car.impact||0)*3));
    if(l.kind==='tractor'){
      box(-45,-42,88,27,'#183d30','#71ad35','#204831');
      rect(-8,-47,51,24,grad(-47,-23,'#bef451','#38843d'));
      box(-44,-77,43,41,'#253445','#9cdd58',glass);rect(-39,-72,31,28,glass);
      box(-48,-81,51,7,'#84be2d','#c0ee59','#459528');
      rect(20,-64,5,18,'#343944');rect(19,-66,8,4,'#1b2b3b');
      for(let j=0;j<4;j++)rect(29+j*3,-42,1.6,14,'#253337');
      rect(-54,-47,48,8,'#81b52e');rect(39,-45,6,6,'#fff8a7');
      grille(43,-36);
      rect(-30,-86,8,5,'#ff9b1e');
    }else if(l.kind==='truck'){
      rect(-64,-23,123,11,'#202b3c');
      box(-66,-72,77,52,'#34445d','#fffbe5','#b18c63');
      rect(-64,-70,73,46,grad(-70,-24,'#fff9d9','#c6a784'));
      for(let i=-58;i<6;i+=9)rect(i,-68,2,42,'#70512f44');
      rect(-64,-38,73,7,'#ef873b');
      body(metal,"#ffe791","#aa4c22",[12,-18],[12,-61],[40,-61],[54,-39],[56,-18]);
      poly(glass,[42,-58],[52,-42],[52+ex,-42+ey],[42+ex,-58+ey]);
      poly(glass,[20,-57],[38,-57],[49,-39],[20,-39]);
      rect(49,-30,8,6,'#fff3ab');rect(48,-21,12,5,'#32435c');
      grille(55,-28);
    }else{
      const pickup=l.kind==='pickup',rally=l.kind==='rally';
      const paint=pickup?'#159781':rally?'#e63440':'#ffa21a';
      body('#212c42',pickup?'#46d3ab':rally?'#ff7770':'#ffcf49',pickup?'#096565':rally?'#aa202d':'#ca5d13',[-49,-12],[-49,-31],[pickup?-4:-29,-32],[pickup?0:-14,-51],[15,-51],[30,-34],[48,-28],[48,-12]);
      poly(glass,[17,-49],[28,-36],[28+ex,-36+ey],[17+ex,-49+ey]);
      line(28,-36,28+ex,-36+ey,'#c8edff',2);
      if(rally)line(-9,-51,-9+ex,-51+ey,'#fff',6);
      rect(-47,-31,93,18,paint);
      poly(glass,[pickup?1:-24,-33],[pickup?4:-12,-47],[13,-47],[25,-33]);
      rect(4,-47,3,17,'#182c46');
      rect(-46,-30,84,3,'#fff6c788');rect(39,-26,8,6,'#fff6b6');rect(-48,-26,6,7,'#e13521');
      grille(48,-23);
      if(pickup){rect(-48,-35,44,6,'#2d4251');rect(-36,-43,23,8,'#a57048')}
      if(rally){rect(-49,-41,4,12,'#252b37');box(-54,-44,16,5,'#1b2a44','#425571','#111933');disc(0,-23,9,'#fff');rect(-2,-29,4,12,'#1d2d45')}
    }
    g.restore();
    if(l.kind==='truck')wheel(car,-a+23,11);
    wheel(car,-a,l.kind==='tractor'?21:12,l.kind==='tractor');
    wheel(car,a,l.kind==='tractor'?14:12,l.kind==='tractor');
    g.restore();
  }
  function draw(){
    if(run){
      const frame=scene(run);
      if(frame){g.drawImage(frame,0,0);return}
    }
    if(painted!==l.index){
      const frame=run?null:scene(null);
      if(frame){bg.getContext('2d').drawImage(frame,0,0);painted=l.index}
      else landscape();
    }
    g.save();
    if(run){
      const t=Math.min(1,(run.x+.75)/1.35);
      const zoom=1+(l.n<5 ? .16 : .13)*t*t*(3-2*t);
      const pan=Math.max(0,Math.min(Math.max(width*(zoom-1),px(run.x)*zoom-width+110),px(run.x)*zoom-390));
      const lift=Math.max((104*unit()/100+25-py(run.y))*zoom,Math.min(0,338-(280+py(run.y)*.18)*zoom));
      g.translate(-pan,lift);g.scale(zoom,zoom);
      if(lift>0)g.drawImage(bg,0,0,width,1,0,-lift,width,lift+1);
      if(pan>width*(zoom-1))g.drawImage(bg,width-1,0,1,height,width,0,pan,height);
    }
    g.drawImage(bg,0,0);
    g.lineCap='round';
    obstacles();
    if(!run)blueprint();
    if(!run&&showGuide){
      if(l.launch){
        const vx=l.launch*l.spec.climb*Number($('brSpeed').value)/100;
        for(let d=.15;d<l.n-l.pier+.7;d+=.21){
          const h=-1-d+gravity*d*d/(2*vx*vx);
          if(h>l.exit)break;
          disc(px(l.pier+d),py(h)-10,5,'#fffbe1');
        }
      }
      const target=missing();
      for(const e of l.guide){
        if(built(e))continue;
        const x=px(X(e.a)),y=py(Y(e.a)),u=px(X(e.b)),v=py(Y(e.b));
        line(x,y,u,v,'#ffffff99',13);
        g.setLineDash([7,13]);line(x,y,u,v,materials[e.type].color,e===target?10:6);g.setLineDash([]);
      }
    }
    if(pointer&&pointer.end!==null){
      // Lupa afastada do dedo, sem alterar as coordenadas usadas para o encaixe.
      const x=px(X(pointer.end)),y=py(Y(pointer.end));
      const cx=x<500?width-119:119,cy=120;
      g.save();disc(cx,cy,107,'#a5f3e0');
      g.beginPath();g.arc(cx,cy,100,0,Math.PI*2);g.clip();
      g.drawImage(canvas,x-50,y-50,100,100,cx-100,cy-100,200,200);
      g.restore();
    }
    if(run){
      structure();
      for(const p of run.nodes.values()){
        if(p.loose)disc(px(p.x),py(p.y),22,'#ff294caa');
        disc(px(p.x),py(p.y),6,'#2f3831');
        disc(px(p.x),py(p.y),3,'#bbbba5');
      }
      for(const car of run.cars)drawCar(car);
    }

    g.restore();
  }

  function finish(){
    const won=run.won,spent=cost(edges);
    if(won){
      data.unlocked=Math.max(data.unlocked,Math.min(l.index+1,levels.length-1));
      data.best[l.index]=Math.min(data.best[l.index]??Infinity,spent);
      save();
    }
    $('brTitle').textContent=won?(l.index===levels.length-1?'Vale conquistado!':'Travessia completa!'):run.reason==='zone'?'Área proibida!':run.reason==='roof'?'Teto muito baixo!':run.reason?'Faltou alcançar a margem':'A ponte cedeu';
    $('brStars').textContent=won?'★'.repeat(rating(l,spent)):'';
    $('brStats').textContent=won?'Custo $'+spent+' · Melhor $'+data.best[l.index]:
      run.reason==='zone'?'O veículo tocou a faixa vermelha. Mude a altura da pista e deixe espaço para a carroceria.':
      run.reason==='roof'?'Abaixe a pista para dar passagem ao veículo.':
      run.reason==='wall'?'Há um degrau na pista. Una os trechos na mesma altura.':
      run.reason?'O veículo não conseguiu pousar. Ajuste a velocidade ou mude a inclinação da rampa.':
      run.bars.some(b=>b.broken)?'Uma barra vermelha rompeu. Reforce esse trecho com aço ou distribua o peso em triângulos.':'A estrutura se deslocou demais. Ligue os pontos da pista às bases com triângulos.';
    $('brNext').hidden=!won;
    $('brNext').textContent=l.index===levels.length-1?'Ver fases':'Próxima fase';
    $('brEdit').textContent=won?'Editar ponte':'Voltar à construção';
    $('brResult').hidden=false;
  }
  function frame(t){
    if(!active||!run||document.hidden)return;
    acc+=Math.min(.08,(t-time)/1000)*(run.air ? .52 : l.launch ? .76 : 1);time=t;
    while(acc>=dt){step(run);acc-=dt}
    draw();
    if(run.failed||run.won){
      msg(run.failed?(run.reason?'Travessia interrompida.':'Falha indicada em vermelho.'):'Travessia completa!');
      time=t;raf=requestAnimationFrame(waitResult);
    }else raf=requestAnimationFrame(frame);
  }
  function waitResult(t){
    if(!active||!run)return;
    if(t-time<750)raf=requestAnimationFrame(waitResult);
    else finish();
  }
  function edit(){
    cancelAnimationFrame(raf);run=null;$('brResult').hidden=true;refresh();
  }
  function meetsGoal(){
    const roads=edges.filter(e=>e.type==='road');
    if(l.roof.length){
      const deck=new Set(roads.flatMap(e=>[e.a,e.b]).filter(id=>X(id)>0&&X(id)<l.n&&Y(id)>-2));
      // Siga somente barras. Ligar os ganchos entre si não suspende o tabuleiro.
      let size;
      do{
        size=deck.size;
        for(const e of edges)if(e.type!=='road'&&(Y(e.a)>-2||Y(e.b)>-2)&&
          (deck.has(e.a)||deck.has(e.b))){
          deck.add(e.a);deck.add(e.b);
        }
      }while(size<deck.size);
      return l.roof.every(x=>deck.has(point(x,-2)));
    }
    if(l.launch)return roads.some(e=>Y(e.b)<Y(e.a))&&roads.some(e=>!roads.some(r=>r.a===e.b)&&X(e.b)<l.n);
    if(l.index===3)return roads.some(e=>X(e.b)<l.pier&&Y(e.b)<0)&&roads.some(e=>X(e.a)<l.pier&&Y(e.b)>Y(e.a));
    if(l.index===8||l.index===5)return roads.some(e=>e.b===point(l.pier))&&roads.some(e=>e.a===point(l.pier));
    if(l.index===4){
      // Cada base precisa alcançar o tabuleiro por uma cadeia de barras.
      const linked=new Set(roads.flatMap(e=>[e.a,e.b]));
      let size;
      do{
        size=linked.size;
        for(const e of edges)if(linked.has(e.a)||linked.has(e.b)){linked.add(e.a);linked.add(e.b)}
      }while(size<linked.size);
      return l.bases.every(x=>linked.has(point(x,2)));
    }
    if(l.exit<0){
      const joints=new Set(roads.flatMap(e=>[e.a,e.b]));
      const below=id=>roads.some(r=>{
        if(X(id)<X(r.a)||X(id)>X(r.b))return false;
        const t=(X(id)-X(r.a))/(X(r.b)-X(r.a));
        return Y(id)>Y(r.a)+(Y(r.b)-Y(r.a))*t;
      });
      return edges.some(e=>e.type!=='road'&&
        (joints.has(e.a)&&below(e.b)||joints.has(e.b)&&below(e.a)));
    }
    return true;
  }
  function test(){
    if(run){edit();return}
    pointer=selected=null;$('brMap').hidden=true;
    if(!edges.some(e=>e.type==='road'&&(e.a===point(0)||e.b===point(0)))){
      tool='road';refresh('Comece a pista no ponto amarelo da margem esquerda.');return;
    }
    if(!meetsGoal()){
      refresh(l.launch?'Crie uma rampa e deixe um vão para saltar. Uma opção é subir dois intervalos acima do pilar.':l.goal);
      return;
    }
    run=simulation(l,edges,Number($('brSpeed').value)/100);acc=0;time=performance.now();
    refresh(l.profile?l.goal:'Pouse na outra margem e cruze a bandeira.');
    raf=requestAnimationFrame(frame);
  }
  for(const b of tools)b.onclick=()=>{tool=b.dataset.material;pointer=selected=null;refresh()};
  $('brHelp').onclick=()=>{showGuide=!showGuide;refresh()};
  $('brUndo').onclick=()=>{if(undo.length){edges=undo.pop();selected=null;save();refresh()}};
  $('brReset').onclick=()=>{selected=null;tool='road';commit([])};
  $('brEdit').onclick=edit;
  $('brNext').onclick=()=>{
    if(l.index<levels.length-1)loadLevel(l.index+1);
    else{edit();map()}
  };
  $('brSpeed').oninput=()=>{
    const speed=Number($('brSpeed').value);
    $('brSpeedValue').textContent=speed+'%';data.powers[l.index]=speed;
    if(showGuide&&l.launch)draw();
  };
  $('brSpeed').onchange=save;
  $('brTest').onclick=test;
  $('brLevels').onclick=map;
  canvas.width=width;canvas.height=height;
  document.addEventListener('visibilitychange',()=>{
    if(!active||!run||!$('brResult').hidden)return;
    cancelAnimationFrame(raf);
    if(!document.hidden){time=performance.now();raf=requestAnimationFrame(frame)}
  });
  return {open,close,summary};
})();
