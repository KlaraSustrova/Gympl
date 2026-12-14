// Úvodní pozadí s chemickými motivy (molekuly, značky prvků, rovnice) + horní lišta
(function(){
  var bar=document.getElementById('topbar'), hero=document.getElementById('top');
  var links=[].slice.call(document.querySelectorAll('.links a'));
  function onScroll(){
    bar.classList.toggle('show', window.scrollY > hero.offsetHeight*0.6);
    var cur=null;
    document.querySelectorAll('.grade').forEach(function(s){ if(s.getBoundingClientRect().top<200) cur=s.id; });
    links.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href')==='#'+cur); });
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var c=document.getElementById('particles'); if(!c||!c.getContext) return;
  var ctx=c.getContext('2d'), dpr=Math.min(window.devicePixelRatio||1,2), W,H,items=[];
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TEAL='95,208,196', CORAL='255,106,77', WHITE='233,237,242';
  var SERIF='"Cormorant Garamond",Georgia,serif', SANS='Jost,system-ui,sans-serif';

  var EL=[['H',1,'1,008'],['C',6,'12,011'],['N',7,'14,007'],['O',8,'15,999'],['Na',11,'22,990'],['Cl',17,'35,45'],['Fe',26,'55,845'],['Cu',29,'63,546'],['U',92,'238,03'],['He',2,'4,0026'],['S',16,'32,06'],['Ca',20,'40,078']];
  var EQ=['2 H₂ + O₂ → 2 H₂O','²³⁸U → ²³⁴Th + ⁴He','CH₄ + 2 O₂ → CO₂ + 2 H₂O','NaCl → Na⁺ + Cl⁻','¹⁴C → ¹⁴N + e⁻','HCl + NaOH → NaCl + H₂O','n = m / M','CaCO₃ → CaO + CO₂','1s² 2s² 2p⁶','pH = −log[H₃O⁺]'];

  function atom(x,y,label,r){ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.stroke();
    if(label){ctx.font=(r*1.15)+'px '+SANS;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,x,y+1);}}
  function bond(x1,y1,x2,y2,n,off){off=off||0;var dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L*3,ny=dx/L*3,ux=dx/L*off,uy=dy/L*off;
    for(var k=0;k<n;k++){var s=(k-(n-1)/2);ctx.beginPath();ctx.moveTo(x1+ux+nx*s,y1+uy+ny*s);ctx.lineTo(x2-ux+nx*s,y2-uy+ny*s);ctx.stroke();}}
  var MOL={
    benzene:function(s){var p=[];for(var i=0;i<6;i++){var a=Math.PI/3*i+Math.PI/6;p.push([Math.cos(a)*s,Math.sin(a)*s]);}
      ctx.beginPath();p.forEach(function(q,i){i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.closePath();ctx.stroke();
      ctx.beginPath();ctx.arc(0,0,s*.55,0,6.283);ctx.stroke();},
    water:function(s){var r=s*.32;atom(0,-s*.2,'O',r*1.25);atom(-s*.8,s*.4,'H',r);atom(s*.8,s*.4,'H',r);
      bond(0,-s*.2,-s*.8,s*.4,1,r*1.1);bond(0,-s*.2,s*.8,s*.4,1,r*1.1);},
    co2:function(s){var r=s*.3;atom(0,0,'C',r);atom(-s,0,'O',r);atom(s,0,'O',r);bond(-s,0,0,0,2,r);bond(0,0,s,0,2,r);},
    methane:function(s){var r=s*.26;atom(0,0,'C',r*1.2);[[0,-1],[1,0],[0,1],[-1,0]].forEach(function(d){atom(d[0]*s,d[1]*s,'H',r);bond(0,0,d[0]*s,d[1]*s,1,r*1.1);});},
    chain:function(s){var p=[[-1.5,.3],[-.75,-.3],[0,.3],[.75,-.3],[1.5,.3]];ctx.beginPath();
      p.forEach(function(q,i){i?ctx.lineTo(q[0]*s,q[1]*s):ctx.moveTo(q[0]*s,q[1]*s);});ctx.stroke();
      ctx.font=(s*.4)+'px '+SANS;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('OH',1.6*s,.3*s);},
    alkene:function(s){bond(-s*.9,s*.4,-s*.1,-s*.1,1);bond(-s*.1,-s*.1,s*.7,s*.4,2);bond(s*.7,s*.4,s*1.5,-s*.1,1);},
    atomModel:function(s){ctx.beginPath();ctx.ellipse(0,0,s,s*.35,0,0,6.283);ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,s,s*.35,1.05,0,6.283);ctx.stroke();
      ctx.beginPath();ctx.ellipse(0,0,s,s*.35,2.1,0,6.283);ctx.stroke();ctx.beginPath();ctx.arc(0,0,s*.1,0,6.283);ctx.fill();}
  };
  var MK=Object.keys(MOL);
  function element(e,s){ctx.strokeRect(-s/2,-s/2,s,s);ctx.textAlign='left';ctx.textBaseline='top';
    ctx.font=(s*.16)+'px '+SANS;ctx.fillText(e[1],-s/2+s*.08,-s/2+s*.07);
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(s*.46)+'px '+SERIF;ctx.fillText(e[0],0,s*.02);
    ctx.font=(s*.13)+'px '+SANS;ctx.fillText(e[2],0,s*.35);}

  function rnd(a,b){return a+Math.random()*(b-a);}
  function pick(arr){return arr[Math.floor(Math.random()*arr.length)];}
  var zones=[];
  function computeZones(){var hr=c.getBoundingClientRect();zones=[];
    ['.hero-in','.scroll'].forEach(function(sel){var e=hero.querySelector(sel);if(!e)return;var r=e.getBoundingClientRect(),pad=W<600?18:36;
      zones.push({l:r.left-hr.left-pad,t:r.top-hr.top-pad,r:r.right-hr.left+pad,b:r.bottom-hr.top+pad});});}
  // jak moc je bod (s okrajem m) blízko volné zóny: 0 = uvnitř, 1 = daleko
  function clear(x,y,m){var f=1;zones.forEach(function(z){var dx=Math.max(z.l-x,0,x-z.r),dy=Math.max(z.t-y,0,y-z.b),d=Math.hypot(dx,dy)-m;
      f=Math.min(f,Math.max(0,Math.min(1,d/40)));});return f;}
  function make(k,x,y,small){
    var it={bx:x,by:y,ph:rnd(0,6.28),sp:rnd(.15,.35),amp:rnd(4,10),a:rnd(-.4,.4),va:rnd(-.0012,.0012)};
    if(k===0){it.kind='mol';it.m=pick(MK);it.s=rnd(16,26)*(small?.8:1);it.col=Math.random()<.2?CORAL:TEAL;it.o=rnd(.28,.45);it.r=it.s*1.8;}
    else if(k===1){it.kind='el';it.e=pick(EL);it.s=rnd(40,54)*(small?.8:1);it.col=Math.random()<.25?CORAL:WHITE;it.o=rnd(.15,.26);it.r=it.s*.75;}
    else{it.kind='eq';it.t=pick(EQ);it.s=rnd(14,19)*(small?.85:1);it.col=Math.random()<.3?CORAL:WHITE;it.o=rnd(.18,.3);it.a=rnd(-.1,.1);it.va=0;it.r=it.t.length*it.s*.24;}
    return it;}
  function init(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    computeZones();items=[];var small=W<600,cell=small?78:104,cols=Math.ceil(W/cell),rows=Math.ceil(H/cell),
      ox=(W-cols*cell)/2,oy=(H-rows*cell)/2,n=0;
    for(var r=0;r<rows;r++)for(var q=0;q<cols;q++){
      var x=ox+(q+.5+(r%2?.25:-.25))*cell+rnd(-.22,.22)*cell,y=oy+(r+.5)*cell+rnd(-.22,.22)*cell;
      var k=(n++ + r)%3; if(Math.random()<.06)continue; // pár prázdných míst, ať to nepůsobí strojově
      var it=make(k,x,y,small); if(clear(x,y,it.r)<.5)continue; items.push(it);}
  }
  var t0=performance.now();
  function draw(){var t=(performance.now()-t0)/1000;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    items.forEach(function(it){
      var x=it.bx+(still?0:Math.cos(t*it.sp+it.ph)*it.amp),y=it.by+(still?0:Math.sin(t*it.sp*.8+it.ph)*it.amp);
      if(!still)it.a+=it.va;
      var f=clear(x,y,it.r); if(f<=0)return;
      ctx.save();ctx.translate(x,y);ctx.rotate(it.a);
      ctx.strokeStyle=ctx.fillStyle='rgba('+it.col+','+(it.o*f)+')';ctx.lineWidth=1.1;
      if(it.kind==='mol')MOL[it.m](it.s);
      else if(it.kind==='el')element(it.e,it.s);
      else{ctx.font='italic '+it.s+'px '+SERIF;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(it.t,0,0);}
      ctx.restore();});
    if(!still)requestAnimationFrame(draw);}
  function start(){init();draw();}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(start);else start();
  window.addEventListener('resize',function(){init();if(still)draw();});
})();
