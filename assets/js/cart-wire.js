// YGIAGAM spinning wireframe cartridge (made by ChatGPT, dropped in unchanged apart from how it finds its canvas).
(()=>{
 const canvas=document.querySelector('[data-cart-wire] canvas');if(!canvas)return;const ctx=canvas.getContext('2d');
 const outline=[[.08,.03],[.91,.07],[1,.17],[.93,.84],[.87,.84],[.87,.93],[.81,.98],[.19,.98],[.13,.94],[.13,.89],[.06,.89],[0,.17]];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let w=0,h=0,d=0,angle=-.22,last=0;
 function resize(){const r=canvas.getBoundingClientRect(),pr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*pr);canvas.height=Math.round(r.height*pr);ctx.setTransform(pr,0,0,pr,0,0);w=r.width*.70;h=r.height*.76;d=w*.16}
 function point(u,v,z){return{x:(u-.5)*w,y:(v-.5)*h,z}}
 function rotate(p){const c=Math.cos(angle),s=Math.sin(angle);return{x:p.x*c+p.z*s,y:p.y,z:-p.x*s+p.z*c}}
 function project(p){const q=rotate(p),f=760/(760+q.z);return{x:canvas.clientWidth/2+q.x*f,y:canvas.clientHeight/2+q.y*f,z:q.z}}
 function screenPoly(points){return points.map(([u,v,z])=>project(point(u,v,z)))}
 function path(points){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath()}
 function bodyPoints(z){return outline.map(([u,v])=>project(point(u,v,z)))}
 function drawFront(){
  const z=-d/2,face=bodyPoints(z);path(face);
  ctx.save();ctx.clip();ctx.strokeStyle='rgba(72,170,185,.32)';ctx.lineWidth=.8;
  for(let i=1;i<13;i++){const u=i/13,a=project(point(u,0,z)),b=project(point(u,1,z));ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  for(let i=1;i<13;i++){const v=i/13,a=project(point(0,v,z)),b=project(point(1,v,z));ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  ctx.restore();ctx.strokeStyle='#70bac5';ctx.lineWidth=1.8;path(face);ctx.stroke();
  const panel=screenPoly([[.12,.20,z],[.88,.23,z],[.83,.80,z],[.17,.80,z]]);path(panel);ctx.strokeStyle='#5797a2';ctx.lineWidth=1.2;ctx.stroke();
  for(const v of [.24,.28,.76]){const a=project(point(.16,v,z)),b=project(point(.84,v,z));ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle='rgba(92,163,175,.45)';ctx.lineWidth=.8;ctx.stroke()}
  const Y=screenPoly([[.34,.32,z],[.50,.51,z],[.66,.32,z],[.50,.51,z],[.50,.75,z]]);
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.shadowColor='#00eaff';ctx.shadowBlur=25;ctx.strokeStyle='#00dff8';ctx.lineWidth=Math.max(14,w*.052);ctx.beginPath();ctx.moveTo(Y[0].x,Y[0].y);ctx.lineTo(Y[1].x,Y[1].y);ctx.lineTo(Y[2].x,Y[2].y);ctx.moveTo(Y[3].x,Y[3].y);ctx.lineTo(Y[4].x,Y[4].y);ctx.stroke();ctx.shadowBlur=8;ctx.strokeStyle='#caffff';ctx.lineWidth=Math.max(7,w*.023);ctx.stroke();ctx.restore();
  for(let i=0;i<8;i++){const u=.25+i*.071;const p=screenPoly([[u,.91,z],[u+.045,.91,z],[u+.045,.95,z],[u,.95,z]]);path(p);ctx.strokeStyle='#c39b52';ctx.lineWidth=1.4;ctx.stroke()}
 }
 function drawBack(){
  const z=d/2,face=bodyPoints(z);ctx.save();path(face);ctx.clip();ctx.strokeStyle='rgba(72,170,185,.28)';ctx.lineWidth=.8;
  for(let i=1;i<11;i++){const u=i/11,a=project(point(u,0,z)),b=project(point(u,1,z));ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  for(let i=1;i<11;i++){const v=i/11,a=project(point(0,v,z)),b=project(point(1,v,z));ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  ctx.restore();ctx.strokeStyle='#70bac5';ctx.lineWidth=1.8;path(face);ctx.stroke();
  const panel=screenPoly([[.13,.19,z],[.87,.22,z],[.83,.81,z],[.17,.78,z]]);path(panel);ctx.strokeStyle='#5797a2';ctx.lineWidth=1.2;ctx.stroke();
  for(let i=0;i<4;i++){const p=project(point(.20,.30+i*.12,z));ctx.beginPath();ctx.arc(p.x,p.y,Math.max(2,w*.009),0,Math.PI*2);ctx.strokeStyle='#90b7bc';ctx.lineWidth=1.1;ctx.stroke()}
 }
 function render(t){
  const cw=canvas.clientWidth,ch=canvas.clientHeight;ctx.clearRect(0,0,cw,ch);
  if(!reduce&&last)angle+=(t-last)*.00075;last=t;
  ctx.save();ctx.globalAlpha=.30;drawBack();ctx.restore();
  for(let i=0;i<outline.length;i++){
   const a=outline[i],b=outline[(i+1)%outline.length],dx=b[0]-a[0],dy=b[1]-a[1],nx=dy,normalZ=-nx*Math.sin(angle);
   const near=project(point(a[0],a[1],-d/2)),far=project(point(a[0],a[1],d/2)),nearB=project(point(b[0],b[1],-d/2)),farB=project(point(b[0],b[1],d/2));
   const quad=[near,nearB,farB,far];ctx.save();ctx.globalAlpha=normalZ<0?.68:.26;ctx.strokeStyle='#70bac5';ctx.lineWidth=1.3;path(quad);ctx.stroke();
   for(let k=1;k<5;k++){const t=k/5,p1={x:near.x+(far.x-near.x)*t,y:near.y+(far.y-near.y)*t},p2={x:nearB.x+(farB.x-nearB.x)*t,y:nearB.y+(farB.y-nearB.y)*t};ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.strokeStyle='rgba(72,170,185,.75)';ctx.lineWidth=.8;ctx.stroke()}ctx.restore();
  }
  drawFront();
  if(!reduce)requestAnimationFrame(render)
 }
 new ResizeObserver(resize).observe(canvas);resize();render(0);
})();
