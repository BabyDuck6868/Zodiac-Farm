var Economy={
  need:function(){return S.level*50;},
  addXp:function(n){S.xp+=n;while(S.xp>=Economy.need()){S.xp-=Economy.need();S.level++;}},
  item:function(id){return CROPS[id]||ITEMS[id];},
  sell:function(id,n){
    n=Math.min(n,S.inv[id]);
    if(!n)return 'Không có để bán.';
    var t=n*Economy.item(id).sell;
    S.inv[id]-=n;S.coins+=t;
    return 'Bán '+n+' '+Economy.item(id).name+', nhận '+t+' xu.';
  }
};
