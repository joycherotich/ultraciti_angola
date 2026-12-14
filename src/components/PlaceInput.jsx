import {useState,useEffect} from 'react';import {MapPin,Navigation} from 'lucide-react';
import {PLACES} from '../data.js';import {useI18n} from '../i18n.jsx';import {Field,Input} from './ui.jsx';
const POPULAR=PLACES.slice(0,8).map(p=>({id:p.id,name:p.name,sub:'Luanda, Angola',lat:p.lat,lng:p.lng}));
const short=r=>{const a=r.address||{},title=r.name||r.display_name.split(',')[0],area=a.city||a.town||a.village||a.municipality||a.county||a.state;
return {id:'osm-'+r.place_id,name:area&&area!==title?`${title}, ${area}`:title,sub:r.display_name,lat:+r.lat,lng:+r.lon}};
export default function PlaceInput({label,value,onChange,error,locate}){
const {t,lang}=useI18n();const [q,setQ]=useState(value?.name||'');const [open,setOpen]=useState(false);const [busy,setBusy]=useState(false);const [res,setRes]=useState(POPULAR);const [fail,setFail]=useState(false);
useEffect(()=>{const s=q.trim();if(s.length<2||s===value?.name){setRes(POPULAR);setBusy(false);return}
setBusy(true);setFail(false);const ac=new AbortController();
const h=setTimeout(()=>{fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(s)}&countrycodes=ao&limit=8&addressdetails=1&accept-language=${lang}`,{signal:ac.signal}).then(r=>r.json()).then(j=>{
const local=POPULAR.filter(p=>p.name.toLowerCase().includes(s.toLowerCase()));const seen=new Set(),all=[...local,...j.map(short)].filter(p=>{const k=p.name.toLowerCase();if(seen.has(k))return false;seen.add(k);return true});setRes(all.slice(0,8));setBusy(false)}).catch(e=>{if(e.name!=='AbortError'){setFail(true);setBusy(false)}})},450);
return()=>{clearTimeout(h);ac.abort()}},[q,lang]);
const pick=p=>{onChange(p);setQ(p.name);setOpen(false)};
const here=()=>navigator.geolocation?.getCurrentPosition(async({coords})=>{setBusy(true);try{const r=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&addressdetails=1&accept-language=${lang}`)).json();pick(short(r))}catch{setFail(true)}setBusy(false)},()=>setFail(true));
return <div className="relative"><Field label={label} error={error}><div className="relative"><Input value={q} error={error} placeholder={t('Search any city, town or address in Angola')} autoComplete="off" className={locate?'!pr-12':''} onFocus={()=>setOpen(true)} onBlur={()=>setTimeout(()=>setOpen(false),200)} onChange={e=>{setQ(e.target.value);onChange(null);setOpen(true)}}/>
{locate&&<button type="button" aria-label={t('Use my location')} title={t('Use my location')} onClick={here} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-brand hover:bg-brand-soft"><Navigation size={18}/></button>}</div></Field>
{open&&<ul role="listbox" className="absolute z-30 mt-1 max-h-72 w-full overflow-auto rounded-xl border bg-white shadow-xl">
{q.trim().length<2&&<li className="px-4 pt-3 text-xs font-bold uppercase tracking-wide text-ink/50">{t('Popular places')}</li>}
{busy&&<li className="p-3 text-sm text-ink/60">{t('Searching…')}</li>}{fail&&<li className="p-3 text-sm text-red-600">{t('Something went wrong. Try again.')}</li>}
{!busy&&!fail&&!res.length&&<li className="p-3 text-sm text-ink/60">{t('No places found')}</li>}
{!busy&&res.map(p=><li key={p.id} role="option"><button type="button" className="flex w-full items-start gap-3 px-4 py-2.5 text-left hover:bg-brand-soft" onMouseDown={()=>pick(p)}><MapPin size={18} className="mt-1 shrink-0 text-brand"/><span><b className="block text-sm">{p.name}</b><span className="line-clamp-1 text-xs text-ink/55">{p.sub}</span></span></button></li>)}</ul>}</div>}