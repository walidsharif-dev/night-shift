import { simulate } from './engine.mjs'

// The quay is drawn in an oblique projection. World positions are Detour cells.
function project(x,y,z=0){return [510+(x-8)*36+(y-4)*32,384-(x-8)*14+(y-4)*22-z]}
const colours=['#3cc5ff','#ffbb5b','#5ce5d2']
const size=2
function pen(c){
  function path(points){
    c.beginPath()
    for(const [x,y] of points)c.lineTo(x,y)
  }
  function line(points,colour,width=1,dash=[]){
    path(points)
    c.strokeStyle=colour;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])
  }
  function poly(points,colour,stroke=null){
    path(points);c.closePath();c.fillStyle=colour;c.fill()
    if(stroke){c.lineWidth=.9;c.strokeStyle=stroke;c.stroke()}
  }
  function light(x,y,r,col,alpha=1){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,col);g.addColorStop(1,col.substring(0,7)+'00')
    c.save();c.globalCompositeOperation='lighter';c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
  }
  function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
  function bulb([x,y],col='#ff9b34',scale=1){
    light(x,y,30*scale,col,.23);light(x,y,10*scale,col,.42)
    dot(x,y,1.9*scale,col);dot(x,y,1.1*scale,'#fff3cf')
  }
  function plane(x,y,w,d,z){
    return [[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([a,b])=>project(a,b,z))
  }
  function box(x,y,w,d,z,h,top,left='#112034',right='#17293a',stroke='#536679'){
    const a=plane(x,y,w,d,z),b=plane(x,y,w,d,z+h)
    poly([a[0],a[3],b[3],b[0]],left,stroke)
    poly([a[2],a[3],b[3],b[2]],right,stroke)
    poly(b,top,stroke)
  }
  return {line,poly,light,dot,bulb,plane,box}
}

function drawHarbour(c){
  const {line,poly,light,dot,bulb,plane,box}=pen(c)
  let seed=7621
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const p=project
  c.fillStyle='#050b13';c.fillRect(0,0,1000,740)
  light(557,383,490,'#074974',.5)
  // Bathymetric survey lines, reflections and shallow waves.
  for(let k=0;k<21;k++){
    let points=[]
    for(let i=0;i<=280;i++){
      let a=i/280*Math.PI*2,r=286+k*15+27*Math.sin(3*a+.1*k)+13*Math.cos(7*a+k*.1)+6*Math.sin(13*a+.18*k)
      points.push([523+r*1.41*Math.cos(a),368+r*.8*Math.sin(a)])
    }
    line(points,k%5===0?'#4786ad49':'#3a779937',.85)
  }
  for(let i=0;i<5700;i++){
    let x=rand()*1000,y=rand()*740
    line([[x,y],[x+rand()*8+2,y-rand()]],rand()>.92?'#6aaaaa4f':'#3162963b',rand()*1.3)
  }
  for(let x=90;x<1000;x+=68)for(let y=58;y<740;y+=68){
    line([[x-2,y],[x+2,y]],'#79caff55');line([[x,y-2],[x,y+2]],'#79caff55')
  }
  function reflection(x,y,col){
    light(x,y,38,col,.16)
    for(let j=0;j<34;j++){
      let a=x+(rand()-.5)*19,b=y+rand()*48
      line([[a,b],[a+rand()*9,b-.7]],col+['26','66','a0','40'][j%4],rand()*1.8)
    }
  }
  // Narrow tug wakes in the outer channels.
  function tug(x,y,s){
    c.save();c.translate(x,y);c.rotate(-.37);c.scale(s,s)
    for(let j=0;j<8;j++){
      let dy=6+rand()*6
      for(const sign of [1,-1])line([[-8,0],[-32,dy*sign*.47],[-81,dy*sign]],'#8bd4fa44',rand()*1.2)
    }
    poly([[-18,-7],[11,-7],[23,0],[11,7],[-18,7]],'#0b1929','#58acd6')
    c.fillStyle='#42728a';c.fillRect(-8,-5,13,8);bulb([5,-4]);bulb([-15,3],'#5fc4ff',.65);c.restore()
  }
  tug(270,227,.74);tug(890,508,.68)
  // Breakwater and raised port apron.
  poly(plane(-.86,-.45,17.74,8.9,-29),'#020b13')
  box(-.75,-.25,17.5,8.5,-22,22,'#22354c','#071424','#0b1b2e','#314f64')
  poly(plane(-.65,-.15,17.3,8.3,.3),'#162639','#b58b5d')
  for(let i=0;i<95;i++){
    const x=-.56+i*.18
    line([p(x,8.25,-2),p(x,8.25,-18)],'#030a14',2.7)
    if(i%7===0){bulb(p(x,8.25,-6));reflection(...p(x,8.25,-22),'#f19b4a')}
  }
  for(let i=0;i<50;i++){
    const y=-.2+i*.17
    line([p(-.75,y,-2),p(-.75,y,-18)],'#010815',2.5)
    if(i%6===0)bulb(p(-.75,y,-5))
  }
  for(let y=0;y<9;y+=.26)line([p(-.45,y),p(16.45,y)],'#344967',.55)
  function road(x,y,w,h){
    poly(plane(x,y,w,h,1),'#071526','#697483')
    line([p(x+(w<h?w/2:0),y+(w<h?0:h/2),2),p(x+(w<h?w/2:w),y+(w<h?h:h/2),2)],'#758aa8',.85,[6,6])
  }
  for(let x=0;x<=16;x+=4)road(x-.32,.62,.64,6.77)
  for(let y=1;y<=7;y+=3)road(-.49,y-.38,16.98,.76)
  const paints=[
    ['#245080','#0d2337','#13395e','#43759d'],
    ['#33688a','#152e44','#214963','#65a2bd'],
    ['#6d4633','#3b201b','#593022','#ae774d'],
    ['#9a5a24','#452819','#713e1c','#de9450'],
    ['#2b4659','#102032','#183143','#466680'],
    ['#214b60','#091f38','#143448','#446a85']
  ]
  function container(x,y,w,d,z,h,index){
    const scheme=paints[index]
    box(x,y,w,d,z,h,scheme[0],scheme[1],scheme[2],scheme[3])
    for(let t=.13;t<w;t+=.13){
      line([p(x+t,y+d,z+1),p(x+t,y+d,z+h-1)],'#0b14208f',1.35)
      line([p(x+t,y+.04,z+h),p(x+t,y+d-.04,z+h)],'#070e1d65',1)
    }
    line([p(x,y+d/2,z),p(x,y+d/2,z+h)],'#93bbd96e')
  }
  for(let x=12;x>=0;x-=4)for(let y=1;y<=4;y+=3){
    const bx=x+.58,by=y+.68
    poly(plane(bx-.16,by-.13,3.1,1.85,1),'#121e2e','#a48852')
    for(let j=0;j<3;j++)for(let k=1;k>=0;k--){
      if(rand()<.1)continue
      let levels=rand()>.52?2:1
      for(let m=0;m<levels;m++){
        container(bx+1.42*k,by+.55*j,1.33,.455,2+11*m,10,Math.floor(rand()*6))
      }
    }
    for(const [a,b] of [[bx,by],[bx+2.7,by+1.5]]){
      line([p(a,b,0),p(a,b,31)],'#667887',1.6)
      bulb(p(a,b,31),'#ffb956',1.26);light(...p(a,b,20),38,'#ff9628',.14)
    }
  }
  // Lattice gantry cranes. Each boom projects over the water.
  function crane(x,y,s){
    function at(a,b,z){return p(x+s*a,y+s*b,z*s)}
    function beam(a,b,width=4,col='#dc8940'){
      line([a,b],'#16121b',width+2.5);line([a,b],col,width);line([[a[0],a[1]-width*.4],[b[0],b[1]-width*.4]],'#ffc878',.8)
    }
    for(let i of [1,0]){
      for(let j of [0,1]){
        beam(at(i*1.12,j*.6,2),at(i*.91+.09,.3,69),6,'#995021')
        box(x+i*1.12*s-.12,y+j*.6*s-.12,.24,.24,1,6,'#435976');bulb(at(i*1.12,j*.6,9),'#ffc05d',.7)
      }
      beam(at(i*.91+.09,.3,68),at(.54,.3,139),4)
    }
    beam(at(.05,.3,60),at(1.06,.3,60),7)
    beam(at(.55,-2.64,81),at(.55,1,81),6)
    beam(at(.55,-2.64,91),at(.55,1,91),3)
    for(let i=0;i<14;i++)beam(at(.55,-2.64+i*.26,81),at(.55,-2.38+i*.26,91),1.35,'#9c6135')
    for(let i of [-2.64,-1.45,1])line([at(.55,i,91),at(.55,.3,139)],'#96a9bc',1.25)
    box(x+.35*s,y+.34*s,.57*s,.7*s,65*s,14*s,'#95a2a9','#475965','#3d5969')
    for(let b of [-1.9,-1.72])line([at(.55,b,81),at(.55,b,44)],'#8191a5',1)
    beam(at(.55,-2,44),at(.55,-1.65,44),3)
    bulb(at(.55,.3,139),'#ff513d');bulb(at(.55,-2.64,90),'#ef7f3c')
    bulb(at(.55,.11,75),'#a0e4ff',1.32)
  }
  crane(13.45,.05,.74);crane(9.4,.08,1);crane(5.65,.03,1.14);crane(1.16,.03,.82)
  // Container ship moored alongside the near wall.
  const hull=[[1,9],[9.6,9],[10.4,9.32],[11.2,10],[10.5,10.68],[9.6,11],[1,11],[.65,10.6],[.65,9.35]]
  for(let i=-21;i<=1;i+=2)poly(hull.map(([x,y])=>p(x,y,i)),i<-13?'#a04628':'#0b1a28',i===1?'#cc985f':null)
  poly(hull.map(([x,y])=>p(x,y,2)),'#364858','#64798b')
  for(let y=9.17;y<10.8;y+=.56)for(let x=8.46;x>2;x-=1.44){
    for(let i=0;i<2;i++)container(x,y,1.32,.45,3+10*i,9,Math.floor(rand()*6))
  }
  for(let z=0;z<3;z++){
    box(1.15,9.35,.93,1.29,3+11*z,11,'#97a9af','#3d5d74','#628092')
    for(let j=0;j<5;j++)line([p(1.21+.17*j,10.65,8+11*z),p(1.28+.17*j,10.65,8+11*z)],'#ffd090',2.4)
  }
  line([p(1.6,10,36),p(1.6,10,54)],'#9eb7bd',2.5);bulb(p(1.6,10,55),'#ff7354')
  for(let j=1;j<=10;j++){bulb(p(j,10.98,5),'#ffc361',.73);reflection(...p(j,11,-23),'#ffad55')}
  bulb(p(10.77,10,11),'#62ceff')
}

function fleet(c,run,t,closed){
  const {line,dot,bulb,box,light}=pen(c),p=project
  if(closed)line([p(4,4,3),p(8,4,3)],'#97d9ff9b',2.5,[6,6])
  for(let i=2;i>=0;i--){
    const {path,goal}=run.robots[i],col=colours[i]
    const points=path.map(([x,y])=>p(x,y,3))
    c.lineJoin='round';c.lineCap='round'
    line(points,col+'28',14);line(points,col+'68',6);line(points,col,i?2.2:3.5);line(points,'#ffffffae',1)
    for(let j of [0,path.length-1]){
      const pt=points[j]
      dot(...pt,8,col);dot(...pt,6,'#092135');dot(...pt,3,'#f2fbff');light(...pt,24,col,.48)
    }
    const index=Math.min(path.length-2,Math.floor(t)),frac=Math.min(1,t-index)
    const [x,y]=path[index].map((v,k)=>v+(path[index+1][k]-v)*frac)
    light(...p(x,y,4),33,col,.62)
    box(x-.3,y-.22,.6,.44,3,9,'#d7effd','#28476a','#4678a0',col)
    box(x-.19,y-.14,.38,.28,12,4,'#163d59','#123249','#356075',col)
    bulb(p(x,y,16),col)
    const [a,b]=p(x,y,16)
    c.fillStyle='#08131df5';c.beginPath();c.roundRect(a-20,b-32,40,22,5);c.fill()
    c.strokeStyle=col;c.lineWidth=1;c.stroke()
    c.fillStyle=col;c.font='bold 14px Consolas,monospace';c.textAlign='center';c.fillText('R0'+(i+1),a,b-16)
  }
  if(closed){
    const [x,y]=p(6,4,5)
    light(x,y,33,'#ff4f32',.7)
    dot(x,y,12,'#e44b31');line([[x-6,y-6],[x+6,y+6]],'#fff',3)
    line([[x+6,y-6],[x-6,y+6]],'#fff',3)
  }
}

export function mount(root){
  const data=/*GALLERY*/[]
  const arrow='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10H18M11 3L18 10L11 17"/></svg>'
  root.innerHTML = `<div class="ns-frame">
    <section class="h-hero" aria-label="Harbour simulation">
      <div class="h-hero-copy">
        <p class="h-kicker">Perth, Western Australia</p>
        <h1 class="h-title">Night <i>Shift</i></h1>
        <p class="h-deck">A lane closes at midnight.<br>Can the robots finish the shift?</p>
        <div class="h-actions"><button id="closure">Close the lane ${arrow}</button><a href="#experiments">Explore all five <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2V18M3 11L10 18L17 11"/></svg></a></div>
        <div class="h-data"><output id="journey" aria-live="polite"></output><a id="open-run" href="../detour/">Open Detour</a></div>
      </div>
      <div class="h-scene"><canvas width="2000" height="1480" aria-label="Three robots travel along the quayside. Close the lane to divert the blue robot."></canvas></div>
      <div class="h-transport"><span class="h-caption">Pier 06 · Simulation</span><button id="motion" aria-label="Pause animation"></button><button id="restart" aria-label="Reset simulation" title="Reset simulation"><svg fill="none" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7a7 7 0 1 1-.5 5M3 2v5h5"/></svg></button></div>
    </section>
    <section id="experiments" class="h-card-list"><div class="h-section-header"><h2>Experiments</h2><span class="h-counter">/ 05</span></div>
    <div class="h-cards">${data.map(d=>`<article class="h-card"><div class="h-ill"><img alt="" src="${d.image}"><span class="h-num">${d.num}</span></div><h3><a href="../${d.slug}/">${d.title}</a></h3><p>${d.question}</p><a class="h-link ns-code" href="https://github.com/walidsharif-dev/${d.slug}">View source</a></article>`).join('')}</div></section>
    <section class="h-about" id="about"><h2>About Walid</h2><div><p>I’m Walid Sharif, a founder in Perth. I built this virtual harbour to explore a question that comes up in every new venture. What happens when a promising idea meets a real constraint?</p><small>This is a fictional port. Its routes, costs and results are simulated.</small><a class="h-link ns-code" href="https://github.com/walidsharif-dev/night-shift">Explore the portfolio code</a><p class="h-bio-links"><a href="dispatch.html">Read the dispatch study</a> · <a href="https://walidsharif.com/">My background</a> · <a href="https://ascentborn.com/">Mentorship at Ascentborn</a></p></div></section>
    </div>`
  const $=s=>root.querySelector(s)
  const base=simulate(),changed=simulate({closed:true})
  const canvas=$('canvas'),ctx=canvas.getContext('2d')
  const background=document.createElement('canvas')
  background.width=canvas.width;background.height=canvas.height
  const back=background.getContext('2d');back.scale(size,size);drawHarbour(back)
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,closed=false,t=5,prior=0,frame
  function draw(){
    ctx.drawImage(background,0,0)
    ctx.save();ctx.scale(size,size)
    fleet(ctx,closed?changed:base,t,closed)
    ctx.restore()
  }
  function tick(now){
    if(!paused&&!document.hidden&&canvas.getBoundingClientRect().bottom>0&&now-prior>31){
      const finish=(closed?changed:base).robots[0].arrival
      t=(t+Math.min(80,now-prior)/850)%(finish+1.05);prior=now;draw()
    }
    if(!paused)frame=requestAnimationFrame(tick)
  }
  function controls(){
    const old=base.robots[0].arrival,cur=(closed?changed:base).robots[0].arrival
    $('#journey').innerHTML='R01 travel time <b>'+cur+' s</b>'+(closed?' <strong>+'+(cur-old)+' s</strong>':'')
    $('#open-run').href='../detour/'+(closed?'?closed=1':'')
    $('#closure').innerHTML=(closed?'Reopen lane':'Close the lane')+' '+arrow
    const b=$('#motion')
    b.setAttribute('aria-label',paused?'Play animation':'Pause animation')
    b.title=b.getAttribute('aria-label')
    b.innerHTML='<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="'+(paused?'M5 2L18 10L5 18Z':'M5 3H8V17H5ZM12 3H15V17H12Z')+'"/></svg>'
    draw()
    cancelAnimationFrame(frame)
    if(!paused)frame=requestAnimationFrame(tick)
  }
  $('#closure').onclick=()=>{closed=!closed;t=closed?4.75:3;controls()}
  $('#restart').onclick=()=>{closed=false;t=0;controls()}
  $('#motion').onclick=()=>{paused=!paused;controls()}
  controls()
}
