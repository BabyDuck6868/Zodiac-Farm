(function(){
  var view=null,sign=0,timer=null,ticks=0,html='';
  function $(id){return document.getElementById(id);}
  function btn(a,text,off,on){return '<button data-a="'+a+'"'+(off?' disabled':'')+(on?' class="on"':'')+'>'+text+'</button>';}
  function clock(s){return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
  function panel(){
    var h='',k,p,c,i;
    if(view==='plot'){
      p=S.plots[Renderer.sel];
      if(p){c=CROPS[p.id];var t=Farming.ratio(p);
        h='<h3>'+c.name+'</h3><p>'+(t>=1?'Đã chín':'Còn '+clock(Math.ceil(c.time*(1-t))))+'</p>'+btn('water','Tưới nước',p.wet||t>=1)+btn('harvest','Thu hoạch',t<1);
      }else{h='<h3>Gieo hạt</h3>';for(k in CROPS){c=CROPS[k];h+=btn('plant:'+k,c.name+' · '+(S.level<c.level?'cấp '+c.level:c.cost+' xu'),S.level<c.level||S.coins<c.cost);}}
      p=Expansion.next();
      if(p)h+=btn('expand','Mở 4 ô: '+p.cost+' xu, cấp '+p.level,S.coins<p.cost||S.level<p.level);
    }else if(view==='coop'){
      h='<h3>Chuồng gà</h3><p>'+S.nest+'/'+ANIMALS.chicken.max+' trứng</p>'+btn('eggs','Nhặt trứng',!S.nest);
    }else if(view==='pet'){
      h='<h3>12 cung hoàng đạo</h3><p>Bụi sao: '+S.dust+'</p>'+btn('dust','Nhặt bụi sao',!S.dust);
      for(i=0;i<12;i++)h+=btn('sign:'+i,ZODIAC[i][1]+' '+ZODIAC[i][0]+(S.pets[i]?' (đã có)':''),false,i===sign);
      h='<div>'+h+btn('adopt','Đón '+ZODIAC[sign][0]+': '+Pets.cost()+' xu',S.pets[sign]||S.coins<Pets.cost())+'</div>';
    }else if(view==='bag'){
      h='<h3>Kho đồ</h3>';
      for(k in S.inv)if(S.inv[k]){c=Economy.item(k);h+='<h3>'+c.name+' x'+S.inv[k]+'</h3><p>'+c.sell+' xu/món</p><div class="row">'+btn('one:'+k,'Bán 1')+btn('all:'+k,'Bán hết')+'</div>';}
      if(h==='<h3>Kho đồ</h3>')h+='<p>Kho đang trống.</p>';
    }
    return h;
  }
  function refresh(){
    $('coins').textContent='Xu: '+S.coins;
    $('level').textContent='Cấp '+S.level+' ('+S.xp+'/'+Economy.need()+' XP)';
    var h=panel();
    /* chỉ thay nội dung khi đổi, để nút không bị mất lúc đang chạm */
    if(h!==html){html=h;$('panel').innerHTML=h;}
    $('side').style.display=view?'block':'none';
    Renderer.request();
  }
  function open(v){view=v;if(v!=='plot')Renderer.sel=-1;$('side').scrollTop=0;refresh();}
  function run(a){
    var x=a.split(':'),i=Renderer.sel,v=x[1],msg;
    Idle.update();
    if(x[0]==='sign'){sign=+v;refresh();return;}
    if(x[0]==='plant')msg=Farming.plant(i,v);
    else if(x[0]==='water')msg=Farming.water(i);
    else if(x[0]==='harvest')msg=Farming.harvest(i);
    else if(x[0]==='expand')msg=Expansion.buy();
    else if(x[0]==='eggs')msg=Animals.collect();
    else if(x[0]==='dust')msg=Pets.collect();
    else if(x[0]==='adopt')msg=Pets.adopt(sign);
    else msg=Economy.sell(v,x[0]==='one'?1:S.inv[v]);
    $('log').textContent=msg;Store.save();refresh();
  }
  function start(){if(!timer)timer=setInterval(function(){Idle.update();if(++ticks%10===0)Store.save();refresh();},1000);}
  function pause(){if(S){clearInterval(timer);timer=null;Idle.update();Store.save();}}
  Store.load(function(data){
    S=migrate(data);Idle.update();
    Renderer.init();
    $('panel').onclick=function(e){var a=e.target.getAttribute('data-a');if(a&&!e.target.disabled)run(a);};
    $('bag').onclick=function(){open('bag');};
    $('close').onclick=function(){open(null);};
    Input.init(Renderer.cv,function(w){
      var i=FarmMap.plotAt(w.x,w.y),t=FarmMap.cellAt(w.x,w.y);
      if(i>=0){Renderer.sel=i;open('plot');}
      else if(t.c>=0&&t.c<2&&t.r>=2&&t.r<6)open('coop');
      else if(t.c>=6&&t.c<8&&t.r>=0&&t.r<6){sign=t.r*2+t.c-6;open('pet');}
      else open(null);
    });
    window.addEventListener('resize',function(){Renderer.resize();});
    document.addEventListener('visibilitychange',function(){if(document.hidden)pause();else{Idle.update();start();refresh();}});
    window.addEventListener('pagehide',pause);
    Store.save();start();refresh();
  });
})();
