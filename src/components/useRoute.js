import {useEffect,useState} from 'react';import {dist} from '../data.js';
const thin=(c,n=180)=>{if(c.length<=n)return c;const k=c.length/n;return Array.from({length:n},(_,i)=>c[Math.floor(i*k)]).concat([c[c.length-1]])};
const EMPTY={km:0,min:0,coords:[],loading:false,approx:false};
export default function useRoute(points){
const pts=points.filter(p=>p&&p.lat!=null);const key=pts.map(p=>p.lat+','+p.lng).join('|');const [r,setR]=useState(EMPTY);
useEffect(()=>{if(pts.length<2){setR(EMPTY);return}
const ac=new AbortController();setR(s=>({...s,loading:true}));
fetch(`https://router.project-osrm.org/route/v1/driving/${pts.map(p=>p.lng+','+p.lat).join(';')}?overview=full&geometries=geojson`,{signal:ac.signal}).then(x=>x.json()).then(j=>{const rt=j.routes?.[0];if(!rt)throw new Error('no route');
setR({km:Math.round(rt.distance/100)/10,min:Math.max(1,Math.round(rt.duration/60)),coords:thin(rt.geometry.coordinates.map(([lo,la])=>[la,lo])),loading:false,approx:false})})
.catch(e=>{if(e?.name==='AbortError')return;const km=Math.round(pts.slice(1).reduce((s,p,i)=>s+dist(pts[i],p),0)*10)/10;setR({km,min:Math.round(km*2+4),coords:[],loading:false,approx:true})});
return()=>ac.abort()},[key]);return r}