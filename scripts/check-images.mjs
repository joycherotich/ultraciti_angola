import {existsSync} from 'fs';
const need={'home.jpg':'Home hero (replaces animated map) 1920x1100','earn.jpg':'Earn hero 1920x900','delivery.jpg':'Delivery hero 1920x900','company.jpg':'Company hero 1920x800','business.jpg':'Business hero 1920x900',
'gallery-car.jpg':'Passengers in car 1600x1200','gallery-moto.jpg':'Motorcycle rider 1600x1200','gallery-bike.jpg':'Bicycle courier 1600x1200','gallery-van.jpg':'Delivery van 1600x1200','gallery-skyline.jpg':'Luanda skyline 1600x1200',
'vehicles/go.png':'Sedan, transparent PNG 3/4 view 800x500','vehicles/comfort.png':'Comfort sedan','vehicles/xl.png':'Minivan','vehicles/bike.png':'Bicycle + delivery box','vehicles/moto.png':'Motorcycle + box','vehicles/car.png':'Car','vehicles/van.png':'Delivery van'};
let miss=0;for(const [f,d] of Object.entries(need)){const ok=existsSync('public/images/'+f);if(!ok)miss++;console.log(ok?'✓':'✗',f.padEnd(24),d)}console.log(`\n${Object.keys(need).length-miss}/${Object.keys(need).length} photos in place`);
