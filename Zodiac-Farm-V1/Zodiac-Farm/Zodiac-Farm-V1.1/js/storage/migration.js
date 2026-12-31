function newState() {
  var s={version:CFG.version,coins:50,xp:0,level:1,lands:0,plots:[],inv:{},pets:{},dustMs:0,dust:0,nest:0,eggMs:0,time:Date.now(),savedAt:0},i,k;
  for(i=0;i<16;i++)s.plots.push(null);
  for(k in CROPS)s.inv[k]=0;
  for(k in ITEMS)s.inv[k]=0;
  return s;
}
/* Giữ dữ liệu cũ, chỉ bổ sung phần mới */
function migrate(old) {
  var s=newState(),inv=s.inv,k;
  if(!old||!old.plots)return s;
  for(k in old)if(k!=='inv')s[k]=old[k];
  for(k in old.inv)inv[k]=old.inv[k];
  s.inv=inv;
  return s;
}
