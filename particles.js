// Pohyblivé "molekuly" v úvodu + horní lišta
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
  var ctx=c.getContext('2d'), dpr=Math.min(window.devicePixelRatio||1,2), W,H,P=[];
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cols=['95,208,196','255,106,77','233,237,242'];
  function init(){
    W=c.clientWidth; H=c.clientHeight; c.width=W*dpr; c.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(90, W*H/16000)); P=[];
    for(var i=0;i<n;i++) P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*2.2+1,c:cols[i%7===0?1:(i%3===0?2:0)]});
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i];
      if(!still){p.x+=p.vx;p.y+=p.vy; if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1;}
      for(var j=i+1;j<P.length;j++){var q=P[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;
        if(d<13000){ctx.strokeStyle='rgba(95,208,196,'+(0.18*(1-d/13000))+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}
      ctx.fillStyle='rgba('+p.c+',.75)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();
    }
    if(!still) requestAnimationFrame(draw);
  }
  init(); draw(); window.addEventListener('resize',function(){init(); if(still) draw();});
})();
