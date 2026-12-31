/* time = giây. k = kiểu hình */
var CROPS = {
 carrot:{name:'Cà rốt',cost:5,sell:9,xp:5,time:60,level:1,color:'#f58a1f',k:'root'},
 wheat:{name:'Lúa mì',cost:10,sell:20,xp:10,time:180,level:1,color:'#f0c93a',k:'grain'},
 tomato:{name:'Cà chua',cost:20,sell:45,xp:20,time:480,level:1,color:'#e8432f',k:'berry'},
 dragon:{name:'Thanh long',cost:30,sell:70,xp:25,time:600,level:2,color:'#ec3f8c',k:'fruit'},
 star:{name:'Khế sao',cost:45,sell:105,xp:35,time:900,level:3,color:'#ffd92e',k:'star'},
 mango:{name:'Măng cụt',cost:60,sell:145,xp:45,time:1500,level:4,color:'#7b3a8c',k:'fruit'},
 moon:{name:'Dâu ánh trăng',cost:90,sell:230,xp:60,time:2700,level:5,color:'#69d9ff',k:'berry'},
 peach:{name:'Đào tiên',cost:150,sell:420,xp:100,time:5400,level:6,color:'#ff9fa8',k:'fruit'}
};
var ITEMS = {egg:{name:'Trứng',sell:6}, dust:{name:'Bụi sao',sell:15}};
var ANIMALS = {chicken:{count:2,eggTime:300,max:40,sell:6,xp:1}};
var LANDS = [{cost:100,level:2},{cost:250,level:3},{cost:500,level:4},{cost:900,level:5}];
var ZODIAC = [['Bạch Dương','♈','#ff8a75'],['Kim Ngưu','♉','#b98a5e'],['Song Tử','♊','#ffd75e'],['Cự Giải','♋','#ff6b5a'],['Sư Tử','♌','#ffb02e'],['Xử Nữ','♍','#9ad67a'],['Thiên Bình','♎','#8fd0e8'],['Bọ Cạp','♏','#a65bc4'],['Nhân Mã','♐','#7d8cf0'],['Ma Kết','♑','#8c9aa8'],['Bảo Bình','♒','#4fc3f7'],['Song Ngư','♓','#f59ad0']];
