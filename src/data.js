// Dummy data on an abstract SVG map of Luanda (800x600). Atlantic on the west/north, Bay of Luanda top-left.
export const PLACES=[
    {id:'talatona',lat:-8.9217,lng:13.1822,name:'Talatona Shopping, Talatona',x:300,y:480},{id:'airport',lat:-8.8584,lng:13.2312,name:'Aeroporto Internacional de Luanda (LAD)',x:600,y:270},
    {id:'ilha',lat:-8.785,lng:13.23,name:'Ilha de Luanda (Ilha do Cabo)',x:215,y:150},{id:'marginal',lat:-8.812,lng:13.233,name:'Marginal de Luanda',x:300,y:215},
    {id:'baixa',lat:-8.8147,lng:13.2344,name:'Baixa de Luanda',x:330,y:240},{id:'maianga',lat:-8.831,lng:13.243,name:'Maianga',x:385,y:275},{id:'maculusso',lat:-8.824,lng:13.247,name:'Maculusso',x:420,y:245},
    {id:'alvalade',lat:-8.826,lng:13.26,name:'Alvalade',x:470,y:225},{id:'miramar',lat:-8.8,lng:13.238,name:'Miramar',x:285,y:190},{id:'benfica',lat:-8.95,lng:13.18,name:'Benfica',x:330,y:400},
    {id:'kilamba',lat:-8.99,lng:13.268,name:'Kilamba',x:520,y:450},{id:'viana',lat:-8.904,lng:13.373,name:'Viana',x:650,y:340},{id:'cazenga',lat:-8.835,lng:13.278,name:'Cazenga',x:540,y:190},
    {id:'cacuaco',lat:-8.779,lng:13.367,name:'Cacuaco',x:660,y:90},{id:'belas',lat:-8.925,lng:13.196,name:'Belas Shopping, Belas',x:420,y:500},{id:'samba',lat:-8.88,lng:13.21,name:'Samba',x:310,y:330},
    {id:'morro',lat:-8.91,lng:13.2,name:'Morro Bento',x:320,y:365},{id:'sao-paulo',lat:-8.823,lng:13.253,name:'São Paulo',x:470,y:290}];
    export const place=id=>PLACES.find(p=>p.id===id);
    export const RIDES=[
    {id:'go',name:'Ultraciti Go',desc:'Everyday, affordable rides',base:600,km:250,eta:[4,6],seats:4,img:'🚗'},
    {id:'comfort',name:'Ultraciti Comfort',desc:'More space, extra comfort',base:900,km:410,eta:[5,8],seats:4,img:'🚙'},
    {id:'xl',name:'Ultraciti XL',desc:'Up to 6 passengers',base:1300,km:590,eta:[6,10],seats:6,img:'🚐'}];
    export const COURIERS=[
    {id:'bike',name:'Bicycle',desc:'Documents & small items up to 5 kg',base:500,km:120,max:5,eta:[10,20],img:'🚲'},
    {id:'moto',name:'Motorcycle',desc:'Fast parcels up to 20 kg',base:700,km:180,max:20,eta:[8,15],img:'🏍️'},
    {id:'car',name:'Car',desc:'Large parcels up to 60 kg',base:1200,km:300,max:60,eta:[12,25],img:'🚗'},
    {id:'van',name:'Van',desc:'Bulk and merchant loads up to 500 kg',base:2500,km:450,max:500,eta:[20,40],img:'🚐'}];
    export const PARCELS=['Documents','Small box','Medium box','Large box','Food','Groceries'];
    export const DRIVERS=[{name:'Manuel Fernandes',car:'Toyota Corolla',plate:'LD-45-12-AB',rating:4.9},{name:'Joana Baptista',car:'Hyundai Accent',plate:'LD-78-30-CD',rating:4.8},{name:'Paulo Kiala',car:'Honda CB125',plate:'LD-11-92-EF',rating:4.9}];
    export const km2=(a,b)=>{const r=x=>x*Math.PI/180,h=Math.sin(r(b.lat-a.lat)/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(r(b.lng-a.lng)/2)**2;return 12742*Math.asin(Math.sqrt(h))};
    export const dist=(a,b)=>a.lat!=null&&b.lat!=null?Math.max(1,Math.round(km2(a,b)*1.3*10)/10):Math.max(1.2,Math.round(Math.hypot(a.x-b.x,a.y-b.y)*0.055*10)/10);
    export const fare=(opt,km)=>Math.round((opt.base+opt.km*km)/100)*100;
    export const mins=km=>Math.round(km*1.9+4);