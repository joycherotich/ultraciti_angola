import {useState} from 'react';import {useNavigate} from 'react-router-dom';import {Plus,X,CalendarClock} from 'lucide-react';
import {useI18n} from '../../i18n.jsx';import {useStore} from '../../store.jsx';import {RIDES,fare,DRIVERS} from '../../data.js';
import PlaceInput from '../PlaceInput.jsx';import MapPanel from '../MapPanel.jsx';import useRoute from '../useRoute.js';import VehicleThumb from '../shared/VehicleThumb.jsx';import {Btn,Field,Input,ErrorBox} from '../ui.jsx';
export default function RideBooking(){
const {t,aoa}=useI18n();const {user,addOrder}=useStore();const nav=useNavigate();
const [from,setFrom]=useState(null),[to,setTo]=useState(null),[stops,setStops]=useState([]),[sched,setSched]=useState(false),[when,setWhen]=useState({d:'',h:''}),[rid,setRid]=useState('go'),[pay,setPay]=useState('Cash');
const [err,setErr]=useState({}),[busy,setBusy]=useState(false),[fail,setFail]=useState('');
const pts=[from,...stops,to].filter(Boolean);
const ready=!!(from&&to&&from.id!==to.id);
const route=useRoute(ready?pts:[]);const km=route.km;const priced=ready&&!route.loading&&km>0;
const sel=RIDES.find(r=>r.id===rid);
const submit=()=>{const e={};if(!from)e.from=t('Choose a place in Luanda');if(!to)e.to=t('Choose a place in Luanda');else if(from&&from.id===to.id)e.to=t('Pickup and destination must differ');
if(sched&&(!when.d||!when.h))e.when=t('Required field');setErr(e);if(Object.keys(e).length||!priced)return;
if(!user)return nav('/login',{state:{from:'/ride'}});
setBusy(true);setFail('');setTimeout(()=>{if(Math.random()<.05){setBusy(false);return setFail(t('Something went wrong. Try again.'))}
const o=addOrder({type:'ride',from,to,stops:stops.filter(Boolean),km,route:route.coords,price:fare(sel,km),service:sel.name,pay,when:sched?when:null,driver:DRIVERS[Math.floor(Math.random()*2)]});nav('/order/'+o.id)},1200)};
return <div className="grid lg:grid-cols-[440px_1fr]" style={{minHeight:'calc(100vh - 64px)'}}>
<div className="space-y-4 p-5"><div><h1 className="text-3xl font-extrabold">{t('Book a ride')}</h1><p className="text-ink/60">{t('Get a safe, reliable ride in Luanda.')}</p></div>
<PlaceInput label={t('Pickup')} value={from} onChange={setFrom} error={err.from} locate/>
{stops.map((s,i)=><div key={i} className="flex items-end gap-2"><div className="flex-1"><PlaceInput label={`${t('Add stop')} ${i+1}`} value={s} onChange={p=>setStops(a=>a.map((x,j)=>j===i?p:x))}/></div><button className="mb-1 rounded-lg border px-3 py-3" aria-label="remove" onClick={()=>setStops(a=>a.filter((_,j)=>j!==i))}><X size={18}/></button></div>)}
<PlaceInput label={t('Destination')} value={to} onChange={setTo} error={err.to}/>
<div className="flex gap-5 text-sm font-medium"><button disabled={stops.length>=3} onClick={()=>setStops([...stops,null])} className="flex items-center gap-1 text-brand disabled:opacity-40"><Plus size={16}/>{t('Add stop')}</button><button onClick={()=>setSched(!sched)} className="flex items-center gap-1 text-brand"><CalendarClock size={16}/>{t('Schedule ride')}</button></div>
{sched&&<div className="grid grid-cols-2 gap-3"><Field label={t('Date')} error={err.when}><Input type="date" value={when.d} onChange={e=>setWhen({...when,d:e.target.value})}/></Field><Field label={t('Time')}><Input type="time" value={when.h} onChange={e=>setWhen({...when,h:e.target.value})}/></Field></div>}
<h2 className="pt-2 font-bold">{t('Choose a ride')}</h2>
<div role="radiogroup" className="space-y-2">{RIDES.map(r=><button key={r.id} role="radio" aria-checked={rid===r.id} onClick={()=>setRid(r.id)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${rid===r.id?'border-brand bg-brand-soft':''}`}><VehicleThumb id={r.id}/><span className="flex-1"><b>{r.name}</b><br/><span className="text-sm text-ink/60">{t(r.desc)}</span></span><span className="text-right"><b>{priced?aoa(fare(r,km)):route.loading?'…':'—'}</b><br/><span className="text-xs text-ink/60">{t('Arrives in')} {r.eta[0]}–{r.eta[1]} min</span></span></button>)}</div>
<Field label={t('Payment')}><select value={pay} onChange={e=>setPay(e.target.value)} className="w-full rounded-xl border px-4 py-3"><option value="Cash">{t('Cash')}</option><option value="Card">{t('Card')}</option></select></Field>
{fail&&<ErrorBox>{fail}</ErrorBox>}
<Btn className="w-full" loading={busy} onClick={submit}>{t('Book')} {sel.name}{priced&&` — ${aoa(fare(sel,km))}`}</Btn></div>
<div className="relative h-[460px] lg:h-auto"><MapPanel points={pts} route={route.coords}/>
{priced&&<div className="absolute inset-x-4 bottom-4 z-[500] grid grid-cols-3 rounded-2xl bg-white p-4 text-center shadow-xl"><div><b>{aoa(fare(sel,km))}</b><br/><small>{t('Estimated fare')}</small></div><div><b>{sel.eta[0]}–{sel.eta[1]} min</b><br/><small>{t('Pickup time')}</small></div><div><b>{route.min} min ({km} km)</b><br/><small>{route.approx?t('Estimated (offline)'):t('Estimated trip')}</small></div></div>}</div></div>}