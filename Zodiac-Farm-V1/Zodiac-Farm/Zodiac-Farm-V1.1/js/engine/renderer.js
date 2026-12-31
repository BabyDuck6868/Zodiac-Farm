/* Hình vector vẽ sẵn ở độ phân giải gấp đôi: nét, ít tốn máy */
var Renderer={sel:-1,queued:false,frame:0,art:{},dpr:1};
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
function tile(a,b,furrow){
  return sprite(96,48,function(g){
    path(g,a,[48,0,96,24,48,48,0,24],false);
    g.strokeStyle=b;g.lineWidth=furrow?3:1.5;g.beginPath();
    for(var i=1;i<6;i++){
      if(furrow){g.moveTo(48-i*8,i*4);g.lineTo(96-i*8,24+i*4);}
      else{var x=18+i*11,y=18+(i*7)%15;g.moveTo(x,y);g.lineTo(x+2,y-5);g.lineTo(x+4,y);}
    }
    g.stroke();
    if(furrow)path(g,"rgba(0,0,0,0)",[48,2,92,24,48,46,4,24]);
  });
}
function house(wall,roof){
  return sprite(104,100,function(g){
    path(g,'#d9b27c',[8,56,52,78,52,98,8,76]);path(g,wall,[52,78,96,56,96,76,52,98]);
    path(g,roof,[2,58,30,16,74,38,52,82]);path(g,wall,[52,80,74,40,98,56]);
    path(g,'#7a4a28',[20,66,34,73,34,89,20,82]);path(g,'#aee4f7',[66,76,82,68,82,79,66,87]);
  });
}
function plant(k,color,stage){
  return sprite(34,40,function(g){
    var s=[.45,.72,1][stage];
    g.translate(17,38);g.scale(s,s);
    path(g,'#3f9b3a',[0,0,-14,-14,-4,-12,-9,-27,0,-18,9,-27,4,-12,14,-14]);
    if(stage<2)return;
    if(k==='root')path(g,color,[-7,-14,7,-14,0,2]);
    else if(k==='grain')[-8,0,8].forEach(function(x){dot(g,color,x,-24,4);dot(g,color,x,-31,3);});
    else if(k==='star'){var p=[],i,r;for(i=0;i<10;i++){r=i%2?5:13;p.push(Math.sin(i*.628)*r,-22-Math.cos(i*.628)*r);}path(g,color,p);}
    else if(k==='berry')[[-7,-15],[7,-17],[0,-27]].forEach(function(q){dot(g,color,q[0],q[1],6);dot(g,'#fff',q[0]-2,q[1]-2,1);});
    else{dot(g,color,0,-20,11);path(g,'#7fd04a',[0,-30,10,-36,6,-28]);dot(g,'rgba(255,255,255,.6)',-4,-24,3);}
  });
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
  var a=this.art,k;
  this.cv=document.getElementById('game');this.ctx=this.cv.getContext('2d');
  a.g1=tile('#78bd4e','#5a9c3a');a.g2=tile('#83c657','#a5de74');a.yard=tile('#dcbb7a','#c29d5c');
  a.dry=tile('#a9713f','#8a5730',1);a.wet=tile('#6e4529','#4f2f1a',1);a.zone=tile('#5a5596','#cfc8ff');
  a.house=house('#ffe6b0','#d65440');a.coop=house('#d9a566','#5b93ad');
  for(k in CROPS)a[k]=[0,1,2].map(function(s){return plant(CROPS[k].k,CROPS[k].color,s);});
  a.pets=ZODIAC.map(function(z,i){return pet(i);});
  a.hen=sprite(34,32,function(g){
    path(g,'#f5a623',[13,24,15,31,18,31,17,24]);dot(g,'#fffaf0',15,19,10);dot(g,'#fffaf0',23,11,7);
    path(g,'#e33',[20,5,23,0,27,5]);path(g,'#f5a623',[29,10,34,13,29,15]);dot(g,'#222',25,10,1.5);path(g,'#e6ded0',[8,17,19,17,14,25]);
  });
  Camera.x=30;Camera.y=125;
  this.resize();
  Camera.z=Math.max(.6,Math.min(1.4,window.innerWidth/720,window.innerHeight/400));
  setInterval(function(){Renderer.frame++;Renderer.request();},330);
};
Renderer.resize=function(){
  var w=window.innerWidth,h=window.innerHeight;
  this.dpr=Math.min(1.5,window.devicePixelRatio||1);
  this.cv.width=w*this.dpr;this.cv.height=h*this.dpr;
  this.cv.style.width=w+'px';this.cv.style.height=h+'px';
  this.request();
};
Renderer.request=function(){
  if(this.queued||!S||document.hidden)return;
  this.queued=true;
  requestAnimationFrame(function(){Renderer.queued=false;Renderer.draw();});
};
Renderer.put=function(img,c,r,dx,dy){
  var p=FarmMap.iso(c,r);
  this.ctx.drawImage(img,p.x-img.w/2+(dx||0),p.y-img.h+(dy||0),img.w,img.h);
};
Renderer.draw=function(){
  var g=this.ctx,a=this.art,d=this.dpr,z=Camera.z*d,f=this.frame,c,r,i;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#2f5a3a';g.fillRect(0,0,this.cv.width,this.cv.height);
  g.setTransform(z,0,0,z,this.cv.width/2-Camera.x*z,this.cv.height/2-Camera.y*z);
  for(r=0;r<FarmMap.rows();r++)for(c=0;c<CFG.cols;c++)
    this.put(c>5&&r<6?a.zone:c<2&&r>2&&r<6?a.yard:(c+r)%2?a.g1:a.g2,c,r,0,24);
  for(i=0;i<S.plots.length;i++){
    var q=FarmMap.plotCell(i),p=S.plots[i];
    this.put(p&&p.wet?a.wet:a.dry,q.c,q.r,0,24);
    if(i===this.sel){var o=FarmMap.iso(q.c,q.r);g.strokeStyle='#fff36b';g.lineWidth=3;g.beginPath();g.moveTo(o.x,o.y-22);g.lineTo(o.x+44,o.y);g.lineTo(o.x,o.y+22);g.lineTo(o.x-44,o.y);g.closePath();g.stroke();}
    if(p){var t=Farming.ratio(p),img=a[p.id][t>=1?2:t>.45?1:0];
      this.put(img,q.c,q.r,-16,7);this.put(img,q.c,q.r,16,7);this.put(img,q.c,q.r,0,17);}
  }
  this.put(a.house,2,0,0,24);this.put(a.coop,0,3,0,18);
  for(i=0;i<2;i++)this.put(a.hen,i,4+i*.5,((f+i*5)%12<6?(f+i*5)%12:12-(f+i*5)%12)*4,8);
  for(i=0;i<12;i++)if(S.pets[i])this.put(a.pets[i],6+i%2,Math.floor(i/2),0,14-((f+i)%4<2?3:0));
  g.textAlign='center';
  for(i=0;i<12;i++)if(!S.pets[i]){var s=FarmMap.iso(6+i%2,Math.floor(i/2));g.fillStyle='#fff';g.font='20px sans-serif';g.fillText(ZODIAC[i][1],s.x,s.y+7);}
  var n=FarmMap.iso(0,3);g.font='bold 13px sans-serif';g.fillStyle='#fff';
  g.fillText('Trứng: '+S.nest,n.x,n.y-86);
  n=FarmMap.iso(6,0);g.fillText('Bụi sao: '+S.dust,n.x,n.y-34);
};
