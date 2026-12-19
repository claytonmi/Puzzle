// Distâncias em metros, velocidade em m/s e tempo em segundos.
const SerraModel=(()=>{
  const lines=[
    ['Serra Verde','#41d7a0','Pinhal','Boa Vista','Alto do Cedro','Vila Nova'],
    ['Rio das Pedras','#62bcff','Pedreira','Ribeirão','Porto Claro','Barra Sul'],
    ['Vale do Sol','#ffbe54','Candeias','Bela Serra','Girassol','Horizonte'],
    ['Picos da Lua','#e19bf4','Santa Luz','Cachoeira','Mirante','Pico Branco']
  ];
  const jobs=['Correio da serra','Expresso regional','Cargueiro de madeira','Passageiros do vale','Carga pesada'];
  const locos=['Maria-fumaça','Diesel da Serra','Expresso diesel'];
  const paints=[0x136053,0x952828,0x284879,0x32363d];
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
  const fmt=d=>Math.abs(d)>=1000?(d/1000).toFixed(2).replace('.',',')+' km':Math.round(d)+' m';
  function rand(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
  function route(id,reverse=false){
    const l=Math.floor(id/5),job=id%5,people=job%2===1,line=lines[l];
    const length=19200+l*800+job*350,random=rand(id*783+972);
    const names=line.slice(2),stops=names.map((name,i)=>({name,d:Math.round(length*[0,.29+.04*random(),.65+.05*random(),1][i]/10)*10}));
    const sites=[];
    for(let d=540;d<length-450;d+=780+Math.floor(random()*650)){
      const start=Math.round(d/10)*10,end=start+130+Math.floor(random()*14)*10;
      if(!stops.some(p=>p.d>start-250&&p.d<end+350))
        sites.push({start,end,type:sites.length%2===(l%2)?'bridge':'tunnel'});
    }
    if(reverse){
      stops.reverse();for(const p of stops)p.d=length-p.d;
      sites.reverse();for(const f of sites)[f.start,f.end]=[length-f.end,length-f.start];
    }
    const a=1.1+random()*3,b=random()*6;
    // Integra o eixo da via uma única vez. Os vagões amostram a mesma curva com atrasos espaciais.
    const samples=[],offset=600;
    let x=0,y=0,z=0,site=0;
    for(let d=-offset;d<=length+950;d+=5){
      const t=reverse?length-d:d;
      const free=smooth((Math.min(t,length-t)-180)/300);
      const hill=stops.reduce((v,p)=>Math.min(v,smooth((Math.abs(p.d-d)-90)/200)),1);
      const phase=t/(166-l*9)+a;
      const yaw=free*(.58*Math.sin(t/415+b)+.32*Math.sin(phase)+.118*Math.sin(t/77+b))*(reverse?-1:1);
      const grade=hill*(reverse?-1:1)*(.023*Math.sin(t/307+b)+(.012+l*.002)*Math.sin(t/125+a));
      while(site<sites.length&&sites[site].end<=d)site++;
      const feature=sites[site]&&sites[site].start<=d?sites[site].type:'';
      const p={x,y,z,yaw,grade,d,feature,limit:90};
      samples.push(p);x+=Math.sin(yaw)*5;z+=Math.cos(yaw)*5;y+=grade*5;
    }
    for(let i=1;i<samples.length-1;i++){
      const p=samples[i];
      // No sentido de marcha, yaw crescente indica curva à direita.
      p.turn=(samples[i+1].yaw-samples[i-1].yaw)/10;
      const curve=p.curve=Math.abs(p.turn);
      p.limit=clamp(5*Math.floor(.72*Math.sqrt(1.07/Math.max(.00001,curve))),40,90);
    }
    function at(d){
      const k=clamp((d+offset)/5,0,samples.length-1.001),i=Math.floor(k);
      const p=samples[i],q=samples[i+1],f=k-i;
      return {x:p.x+(q.x-p.x)*f,z:p.z+(q.z-p.z)*f,y:p.y+(q.y-p.y)*f,
        grade:p.grade,yaw:p.yaw+(q.yaw-p.yaw)*f,limit:p.limit,turn:p.turn||0,curve:p.curve||0,feature:p.feature};
    }
    return {id,reverse,l,line,job,people,stops,length,at,sites,samples,offset,
      calls:people?stops:[stops[0],stops[3]],cars:people?10+job:14+job*2,night:l===3};
  }
  const cameras=['Lado esquerdo','Lado direito','Cabine','Traseira'];
  const carOffset=s=>s.engine?3.82:.67;
  const carDistance=(s,i)=>s.metres-carOffset(s)-12.5*i;
  function rearView(r,s,wide,orbit=0){
    const tail=carDistance(s,r.cars);
    const d=tail-(wide?27:25),p=r.at(d),back=r.at(tail-6),front=r.at(s.metres);
    // Só abaixe a câmera quando a própria traseira se aproximar do portal.
    let clearance=1;
    for(const site of r.sites){
      if(site.start>d+65)break;
      if(site.type!=='tunnel'||site.end<d-65)continue;
      clearance=Math.min(clearance,smooth((Math.max(site.start-d,d-site.end)-6)/55));
    }
    const side=(2*orbit-1)*(wide?10.8:8.6)*clearance;
    const height=5.82+clearance*(wide?11.4:13.6);
    const camera=[p.x+side*Math.cos(p.yaw),p.y+height,p.z-side*Math.sin(p.yaw)];
    const bearing=pt=>Math.atan2(pt.x-camera[0],pt.z-camera[2]);
    const near=bearing(back),far=bearing(front);
    const yaw=near+(far-near)*.52*clearance;
    const pitch=(wide?.35:.41)*clearance+.07*(1-clearance);
    const focus=[camera[0]+Math.sin(yaw),camera[1]-Math.tan(pitch),camera[2]+Math.cos(yaw)];
    return {camera,focus,d,inside:p.feature==='tunnel'};
  }
  // reverse inverte a linha no mapa. backing muda apenas a marcha desta composição.
  const reverseLimit=20,yardStart=-100,overrunLimit=300;
  function shift(s){
    if(!s.master)return 'Ligue a energia';
    if(s.doors||!s.stop)return 'Conclua o atendimento antes de manobrar';
    if(s.awaitHorn)return 'Apite para avisar a saída';
    if(s.failed||s.won||s.v>.06)return 'Pare o trem antes de trocar a marcha';
    if(s.brake<.25)return 'Aplique pelo menos 25% de freio';
    s.backing=!s.backing;
    s.v=s.power=s.effort=0;
    s.brake=s.pressure=1;
    return '';
  }
  function initial(r,engine,paint){
    return {id:r.id,reverse:r.reverse,backing:false,engine,paint,metres:0,v:0,power:0,brake:1,effort:0,pressure:1,
      master:false,lamps:false,cabin:false,stop:0,doors:false,awaitHorn:false,load:0,waiting:0,fines:0,penalty:0,
      danger:0,elapsed:0,cam:0,missed:0,service:0,boarding:0};
  }
  function guide(r,s){
    const d=s.metres,here=r.at(d),next=r.calls[s.stop],left=next?next.d-d:0;
    const aligned=left<=20&&left>=-36,past=left< -36;
    let safe=here.limit,signal=null;
    const decel=.6;
    if(s.backing){
      here.grade=-here.grade;
      here.limit=reverseLimit;
      const toYard=Math.max(0,d-yardStart);
      const distance=left<=0?Math.min(-left,toYard):toYard;
      safe=aligned?0:Math.min(reverseLimit,Math.sqrt(distance*2*decel)*3.6);
      if(toYard<50)signal={d:toYard,text:'Fim da via'};
      else if(past)signal={d:-left,text:'Plataforma'};
      return {here,next,left,signal,safe:Math.floor(safe),aligned,past};
    }
    for(let i=10;i<=650;i+=10){
      const p=r.samples[Math.floor((d+r.offset+i)/5)];
      if(!p)break;
      const allowed=Math.sqrt((p.limit/3.6)**2+2*decel*Math.max(0,i-20))*3.6;
      safe=Math.min(safe,allowed);
      if(!signal&&p.limit<=here.limit-10)signal={d:i,text:'Curva · '+p.limit+' km/h'};
    }
    if(left<700){
      safe=Math.min(safe,Math.sqrt(Math.max(0,left)*2*decel)*3.6);
      if(!signal||left<signal.d+150)signal={d:Math.max(0,left),text:'Plataforma'};
    }
    return {here,next,left,signal,safe:Math.floor(safe),aligned,past};
  }
  function fine(s,reason){
    s.fines++;s.warning=reason;s.penalty=s.elapsed+4;
    if(s.fines>=5)s.failed='Cinco infrações encerraram a viagem.';
  }
  // Uma única linha do tempo controla câmera, contagem, portas e carga, inclusive após retomar.
  function duration(r,s){
    return !r.people?7.6:s.stop&&s.stop<r.calls.length-1?9.8:7.8;
  }
  function platform(r,s){
    const total=duration(r,s),t=total-s.waiting;
    const terminal=s.stop===r.calls.length-1;
    const mixed=r.people&&s.stop>0&&!terminal;
    const open=smooth((t-.8)/.9)*smooth((s.waiting-.8)/.9);
    const out=s.stop?clamp((t-1.7)/(mixed?3.1:4.4),0,1):0;
    const enter=terminal?0:clamp((t-(mixed?4.9:1.7))/(mixed?3.2:4.4),0,1);
    const through=mixed?Math.floor(Math.min(s.boarding,s.target)*.58):0;
    const cargo=clamp((t-1)/5.6,0,1);
    const load=r.people?s.boarding-(s.boarding-through)*out+(s.target-through)*enter:
      s.boarding+(s.target-s.boarding)*smooth((cargo-.14)/.72);
    let label;
    if(!r.people)label=terminal?'Descarregando':'Carregando';
    else if(t<1.7)label='Abrindo portas';
    else if(s.waiting<=1.7)label=s.waiting>.8?'Fechando portas':'Portas fechadas';
    else label=s.stop&&out<1?'Desembarque':'Embarque';
    return {t,total,open,out,enter,terminal,cargo,load:Math.round(load),label};
  }
  function service(r,s){
    if(!s.master||s.doors||s.awaitHorn||s.v>.06||s.brake<.25||s.failed||s.won||!guide(r,s).aligned)return false;
    s.backing=false;s.doors=true;s.power=s.effort=s.v=0;s.pressure=s.brake=1;
    s.waiting=duration(r,s);s.boarding=s.load;
    s.target=s.stop===r.calls.length-1?0:r.people?82+((r.id*47+s.stop*73)%131):r.cars*(r.job===4?39:24);
    return true;
  }
  function signalDeparture(s){
    if(!s.master||s.doors||!s.awaitHorn)return false;
    s.awaitHorn=false;
    return true;
  }
  function step(r,s,dt){
    if(s.failed||s.won)return;
    s.elapsed+=dt;
    if(s.doors){
      s.waiting=Math.max(0,s.waiting-dt);
      s.load=platform(r,s).load;
      s.v=0;
      if(!s.waiting){
        s.doors=false;s.service++;s.stop++;s.load=s.target;
        if(s.stop===r.calls.length)s.won=true;
        else s.awaitHorn=true;
      }
      return;
    }
    if(!s.stop||s.awaitHorn){s.v=s.power=s.effort=0;return}
    const track=r.at(s.metres),mass=(1+(r.cars-10)*.018+s.load*.00019);
    const drive=[.84,.96,1.06][s.engine];
    s.effort+=(Number(s.master)*s.power-s.effort)*(1-Math.exp(-dt*1.8));
    s.pressure+=(s.brake-s.pressure)*(1-Math.exp(-dt*3.3));
    const traction=drive*s.effort/mass*Math.max(.36,1-s.v*.016);
    const drag=.027+.00059*s.v*s.v+track.curve*5;
    const direction=s.backing?-1:1;
    const accel=traction-drag-9.81*track.grade*direction-1.38*s.pressure/Math.sqrt(mass);
    s.v=clamp(s.v+dt*accel,0,s.backing?reverseLimit/3.6:31);
    s.metres+=direction*s.v*dt;
    if(s.backing&&s.metres<=yardStart){
      s.metres=yardStart;s.v=s.effort=s.power=0;s.brake=s.pressure=1;
    }
    const lateral=track.curve*s.v*s.v;
    s.danger=clamp(s.danger+dt*(lateral>1.43?1+(lateral-1.43)*2:-1.4),0,1);
    if(s.danger>=1){
      s.derailSide=-Math.sign(track.turn);
      const right=s.derailSide>0;
      s.failed='Você descarrilhou na curva à '+(right?'esquerda':'direita')+'. O trem tombou para a '+(right?'direita':'esquerda')+'. Reduza a velocidade antes da curva.';
      return;
    }
    if(s.v*3.6>track.limit+5){
      s.over=(s.over||0)+dt;
      if(s.over>3&&s.elapsed>(s.cooldown||0)){
        fine(s,'Excesso de velocidade');s.cooldown=s.elapsed+20;s.over=0;
      }
    }else s.over=0;
    const beyond=s.metres-r.calls[s.stop].d,terminal=s.stop===r.calls.length-1;
    if(beyond>36&&!terminal&&s.penalizedStop!==s.stop){
      s.penalizedStop=s.stop;
      fine(s,'Estação ultrapassada · pare e engate a ré');
    }
    if(beyond>overrunLimit){
      if(terminal){s.failed='Você passou mais de 300 m do destino. Pare e engate a ré antes desse limite.';return}
      s.stop++;s.missed++;
    }
  }
  return {lines,jobs,locos,paints,cameras,shift,reverseLimit,yardStart,overrunLimit,carOffset,carDistance,rearView,clamp,fmt,rand,route,initial,guide,service,platform,signalDeparture,step};
})();
