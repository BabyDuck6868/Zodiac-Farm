var Pets={
  count:function(){return Object.keys(S.pets).length;},
  cost:function(){return 50*(Pets.count()+1);},
  adopt:function(i){
    var c=Pets.cost();
    if(S.pets[i])return 'Bạn đã có thú này.';
    if(S.coins<c)return 'Cần '+c+' xu để đón thú.';
    S.coins-=c;S.pets[i]=1;Economy.addXp(20);
    return 'Đã đón thú '+ZODIAC[i][0]+'!';
  },
  produce:function(ms){
    var n=Pets.count();
    if(!n)return;
    S.dustMs+=ms*n;
    var d=Math.floor(S.dustMs/1800000);
    S.dustMs-=d*1800000;
    S.dust=Math.min(60,S.dust+d);
  },
  collect:function(){
    var n=S.dust;
    if(!n)return 'Chưa có bụi sao.';
    S.inv.dust+=n;S.dust=0;Economy.addXp(n*2);
    return 'Nhặt '+n+' bụi sao vào kho.';
  }
};
