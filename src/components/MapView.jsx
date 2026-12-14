import {useEffect,useMemo,useRef} from 'react';import L from 'leaflet';import 'leaflet/dist/leaflet.css';
const dot=c=>L.divIcon({className:'',iconSize:[22,22],iconAnchor:[11,11],html:`<span style="display:block;width:22px;height:22px;border-radius:50%;background:${c};border:4px solid #fff;box-shadow:0 2px 8px #0005"></span>`});
const car=L.divIcon({className:'',iconSize:[34,34],iconAnchor:[17,17],html:'<span style="display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#141B2D;border:3px solid #fff;box-shadow:0 2px 10px #0006"><span style="width:12px;height:12px;border-radius:50%;background:#FF5A00"></span></span>'});
// Real map: OpenStreetMap standard tiles (no API key). For heavy traffic use your own tile provider — every city, town, road and place in Angola.
export default function MapView({points=[],route,progress,className=''}){
const el=useRef(),map=useRef(),layer=useRef(),veh=useRef();
const pts=points.filter(p=>p&&p.lat!=null);const key=pts.map(p=>p.lat+','+p.lng).join('|')+'#'+(route?.length||0);
const line=useMemo(()=>route?.length>1?route:pts.map(p=>[p.lat,p.lng]),[key]);
useEffect(()=>{const m=L.map(el.current,{zoomControl:false,minZoom:6,maxBounds:[[-19.5,10],[-3,26]],maxBoundsViscosity:.8}).setView([-8.84,13.23],12);map.current=m;
L.control.zoom({position:'bottomright'}).addTo(m);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(m);
layer.current=L.layerGroup().addTo(m);const ro=new ResizeObserver(()=>m.invalidateSize());ro.observe(el.current);
return()=>{ro.disconnect();m.remove()}},[]);
useEffect(()=>{const g=layer.current;g.clearLayers();
if(line.length>1){L.polyline(line,{color:'#fff',weight:11,opacity:.95,lineCap:'round'}).addTo(g);L.polyline(line,{color:'#FF5A00',weight:6,lineCap:'round',lineJoin:'round'}).addTo(g)}
pts.forEach((p,i)=>L.marker([p.lat,p.lng],{icon:dot(pts.length>1&&i===0?'#22c55e':i===pts.length-1?'#FF5A00':'#141B2D')}).bindTooltip(p.name.split(',')[0]).addTo(g));
if(line.length>1)map.current.fitBounds(L.latLngBounds(line),{padding:[70,70],maxZoom:15});else if(pts.length===1)map.current.setView([pts[0].lat,pts[0].lng],14)},[key]);
useEffect(()=>{if(progress==null||line.length<2){veh.current?.remove();veh.current=null;return}
const i=progress*(line.length-1),a=line[Math.floor(i)],b=line[Math.min(line.length-1,Math.ceil(i))],f=i%1,pos=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
if(!veh.current)veh.current=L.marker(pos,{icon:car,zIndexOffset:1000}).addTo(map.current);else veh.current.setLatLng(pos)},[progress,key]);
return <div ref={el} className={`h-full w-full ${className}`} role="application" aria-label="Map of Angola"/>}