import {useState} from 'react';import {useI18n} from '../i18n.jsx';import MapView from './MapView.jsx';
// Google view = Google's own map embedded in an iframe (no API key). Map view = our Leaflet map (OpenStreetMap).
const ll=p=>`${p.lat},${p.lng}`;
function googleSrc(pts,lang){const b=`https://maps.google.com/maps?hl=${lang}&output=embed`;
if(pts.length>=2)return `${b}&saddr=${ll(pts[0])}&daddr=${pts.slice(1).map(ll).join('+to:')}`;
if(pts.length===1)return `${b}&q=${ll(pts[0])}&z=15`;return `${b}&q=Luanda,+Angola&z=12`}
export default function MapPanel({points=[],route}){const {t,lang}=useI18n();const [mode,setMode]=useState(localStorage.mapMode||'google');
const pts=points.filter(p=>p&&p.lat!=null);const set=m=>{setMode(m);localStorage.mapMode=m};
return <div className="relative h-full w-full">
{mode==='google'?<iframe title="Google Maps" src={googleSrc(pts,lang)} className="h-full w-full border-0" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"/>:<MapView points={points} route={route}/>}
<div role="tablist" className="absolute right-3 top-3 z-[500] flex overflow-hidden rounded-xl bg-white text-sm font-semibold shadow-lg">{[['google','Google Maps'],['map',t('Map')]].map(([id,l])=><button key={id} role="tab" aria-selected={mode===id} onClick={()=>set(id)} className={`px-3 py-2 ${mode===id?'bg-brand text-white':'hover:bg-ink/5'}`}>{l}</button>)}</div></div>}