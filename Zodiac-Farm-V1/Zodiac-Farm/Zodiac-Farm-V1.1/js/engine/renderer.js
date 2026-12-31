/* Pixel art: 1 điểm ảnh gốc = 3 điểm màn hình */
var Renderer={sel:-1,queued:false,frame:0,img:{},pets:[]};
function sprite(w,h,fn){
  var c=document.createElement('canvas');c.width=w*2;c.height=h*2;
  var g=c.getContext('2d');g.scale(2,2);g.lineJoin='round';fn(g);
  c.w=w;c.h=h;return c;
}
function path(g,color,p,line){
  g.beginPath();g.moveTo(p[0],p[1]);
  for(var i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
  g.closePath();g.fillStyle=color;g.fill();
  if(line!==false){g.strokeStyle='rgba(50,28,15,.55)';g.lineWidth=1.5;g.stroke();}
}
function dot(g,color,x,y,r){
  g.beginPath();g.arc(x,y,r,0,6.3);g.fillStyle=color;g.fill();
  g.strokeStyle='rgba(50,28,15,.6)';g.lineWidth=1.2;g.stroke();
}
function pet(i){
  var z=ZODIAC[i],col=z[2];
  return sprite(48,52,function(g){
    function horn(c,d){g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(24-d*7,17);g.quadraticCurveTo(24-d*22,i?0:2,24-d*(i?14:21),i?3:22);g.stroke();}
    if(i===4)dot(g,'#d9661f',24,27,21);
    if(i===0||i===1||i===9){var c=i===9?'#555':'#f7e6b5';horn(c,1);horn(c,-1);}
    if(i===2)dot(g,'#fff0a8',35,18,10);
    if(i===3){dot(g,col,6,24,7);dot(g,col,42,24,7);}
    if(i===7){g.strokeStyle=col;g.lineWidth=5;g.beginPath();g.arc(34,22,13,-1.9,1.4);g.stroke();path(g,'#e33',[28,5,35,8,29,14]);}
    if(i===8){path(g,'#8a5a30',[6,44,36,6,39,9,9,47]);path(g,'#ddd',[32,4,44,1,41,13]);}
    if(i===11){path(g,col,[36,30,48,22,48,38]);path(g,col,[12,30,0,22,0,38]);}
    dot(g,col,24,29,15);
    if(i===5){dot(g,'#fff',34,15,5);dot(g,'#ffd92e',34,15,2);}
    if(i===6){path(g,'#ffd92e',[6,14,42,14,42,17,6,17]);dot(g,'#ffd92e',7,22,4);dot(g,'#ffd92e',41,22,4);}
    if(i===10)path(g,'#dff6ff',[24,2,30,12,24,17,18,12]);
    [18,30].forEach(function(x){dot(g,'#fff',x,26,4);dot(g,'#222',x,27,2);});
    dot(g,'#ff9a9a',24,35,3);
    g.fillStyle='#fff';g.font='bold 11px sans-serif';g.textAlign='center';g.fillText(z[1],24,50);
  });
}
Renderer.init=function(){
  var k;
  this.cv=document.getElementById('game');this.ctx=this.cv.getContext('2d');
  for(k in SPR){var m=new Image();m.onload=function(){Renderer.request();};m.src=SPR[k];this.img[k]=m;}
  /* thú cung hoàng đạo: thu nhỏ rồi phóng to để ra nét pixel */
  this.pets=ZODIAC.map(function(z,i){var c=document.createElement('canvas');c.width=18;c.height=20;c.getContext('2d').drawImage(pet(i),0,0,18,20);return c;});
  Camera.x=30;Camera.y=130;
  this.resize();
  Camera.z=window.innerWidth<800?.75:1;
  setInterval(function(){Renderer.frame++;Renderer.request();},330);
};
Renderer.resize=function(){
  this.cv.width=window.innerWidth;this.cv.height=window.innerHeight;
  this.cv.style.width=this.cv.width+'px';this.cv.style.height=this.cv.height+'px';
  this.request();
};
Renderer.request=function(){
  if(this.queued||!S||document.hidden)return;
  this.queued=true;
  requestAnimationFrame(function(){Renderer.queued=false;Renderer.draw();});
};
/* đáy-giữa của hình đặt ở (ô c,r) lệch dx,dy */
Renderer.put=function(n,c,r,dx,dy){
  var m=typeof n==='string'?this.img[n]:n;
  if(!m||!m.width)return;
  var p=FarmMap.iso(c,r),w=m.width*3,h=m.height*3;
  this.ctx.drawImage(m,Math.round(p.x-w/2+(dx||0)),Math.round(p.y-h+(dy===undefined?24:dy)),w,h);
};
Renderer.draw=function(){
  var g=this.ctx,z=Camera.z,f=this.frame,W=this.cv.width,H=this.cv.height,c,r,i,list=[];
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#4f7a3a';g.fillRect(0,0,W,H);
  g.imageSmoothingEnabled=false;g.webkitImageSmoothingEnabled=false;
  g.setTransform(z,0,0,z,Math.round(W/2-Camera.x*z),Math.round(H/2-Camera.y*z));
  /* nền phủ kín màn hình, chỉ vẽ ô trong khung nhìn */
  for(r=-12;r<24;r++)for(c=-12;c<24;c++){
    var p=FarmMap.iso(c,r);
    if(Math.abs(p.x-Camera.x)>W/2/z+60||Math.abs(p.y-Camera.y)>H/2/z+40)continue;
    var pen=c>=0&&c<2&&r>2&&r<6,zod=c>5&&c<8&&r>=0&&r<6,h=Math.abs(c*7+r*13)%17;
    this.put(pen?'dirt':zod?'path':h===0?'gf':h<6?'g1':h<9?'g2':'g0',c,r);
  }
  function at(n,c,r,dx,dy){list.push([c+r+(dy||0)/100,n,c,r,dx,dy]);}
  for(i=0;i<S.plots.length;i++){
    var q=FarmMap.plotCell(i),pl=S.plots[i];
    this.put(pl&&pl.wet?'wet':'dry',q.c,q.r);
    if(i===this.sel){var o=FarmMap.iso(q.c,q.r);g.strokeStyle='#fff36b';g.lineWidth=3;g.beginPath();g.moveTo(o.x,o.y-24);g.lineTo(o.x+48,o.y);g.lineTo(o.x,o.y+24);g.lineTo(o.x-48,o.y);g.closePath();g.stroke();}
    if(pl){var t=Farming.ratio(pl);at(pl.id+(t>=1?2:t>.45?1:0),q.c,q.r);}
  }
  at('house',2,0);at('well',5,0);at('coop',0,3);at('crow',1,1);at('hay',0,6);
  [[-1,0,'tree'],[-2,3,'apple'],[-2,6,'tree'],[1,-2,'apple'],[4,-2,'tree'],[8,-1,'tree'],[10,0,'apple'],[3,9,'apple'],[0,8,'tree']].forEach(function(t){if(t[1]<6||S.plots.length<=16)at(t[2],t[0],t[1]);});
  [[0,0,'daisy'],[4,1,'tulip'],[1,7,'tulip'],[6,7,'daisy'],[-1,2,'daisy']].forEach(function(t){at(t[2],t[0],t[1]);});
  for(i=0;i<2;i++){var s=(f+i*9)%24,d=s<12?'e':'w';at((s%12>8?'eat':'hen')+d,i,4+i,(s<12?s%9:8-s%9)*5-20,12);}
  for(i=0;i<12;i++){var zc=6+i%2,zr=Math.floor(i/2);if(S.pets[i])at(this.pets[i],zc,zr,0,(f+i)%4<2?9:12);}
  list.sort(function(a,b){return a[0]-b[0];});
  for(i=0;i<list.length;i++){var e=list[i];this.put(e[1],e[2],e[3],e[4],e[5]);}
  g.textAlign='center';g.fillStyle='#fff';g.font='bold 20px sans-serif';
  for(i=0;i<12;i++)if(!S.pets[i]){var n=FarmMap.iso(6+i%2,Math.floor(i/2));g.fillText(ZODIAC[i][1],n.x,n.y+7);}
  var a=FarmMap.iso(0,3);g.font='bold 14px sans-serif';
  g.strokeStyle='#3b2718';g.lineWidth=4;
  g.strokeText('Trứng: '+S.nest,a.x,a.y-130);g.fillText('Trứng: '+S.nest,a.x,a.y-130);
};
