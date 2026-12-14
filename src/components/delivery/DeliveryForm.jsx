import VehicleThumb from '../shared/VehicleThumb.jsx';
import {useState} from 'react';import {useNavigate,useLocation} from 'react-router-dom';
import {useI18n,fmtPhone,validPhone} from '../../i18n.jsx';import {useStore} from '../../store.jsx';import {COURIERS,PARCELS,dist,fare,mins,DRIVERS} from '../../data.js';
import PlaceInput from '../PlaceInput.jsx';import MapPanel from '../MapPanel.jsx';import useRoute from '../useRoute.js';import {Btn,Field,Input,ErrorBox,Flag} from '../ui.jsx';
const Phone=({label,value,onChange,error})=><Field label={label} error={error}><div className="flex"><span className="flex items-center gap-1 rounded-l-xl border border-r-0 bg-ink/5 px-3 text-sm"><Flag className="h-3 w-5"/>+244</span><Input className="!rounded-l-none" error={error} inputMode="tel" placeholder="9XX XXX XXX" value={value} onChange={e=>onChange(fmtPhone(e.target.value))}/></div></Field>;
export default function DeliveryForm(){const st=useLocation().state||{};
const {t,aoa}=useI18n();const {user,addOrder}=useStore();const nav=useNavigate();
const [f,setF]=useState({sn:'',sp:'',rn:'',rp:'',type:PARCELS[1],kg:'1',notes:'',courier:'moto'}),[from,setFrom]=useState(st.from||null),[to,setTo]=useState(st.to||null),[err,setErr]=useState({}),[busy,setBusy]=useState(false),[fail,setFail]=useState('');
const set=k=>v=>setF(s=>({...s,[k]:v}));const ready=from&&to&&from.id!==to.id;const route=useRoute(ready?[from,to]:[]);const km=ready?(route.km||dist(from,to)):0;
const courier=COURIERS.find(c=>c.id===f.courier);

const submit=()=>{const e={},R=t('Required field');if(!f.sn.trim())e.sn=R;if(!validPhone(f.sp))e.sp=t('Invalid phone. Use 9XX XXX XXX.');if(!f.rn.trim())e.rn=R;if(!validPhone(f.rp))e.rp=t('Invalid phone. Use 9XX XXX XXX.');
if(!from)e.from=t('Choose a place in Luanda');if(!to)e.to=t('Choose a place in Luanda');else if(from?.id===to.id)e.to=t('Pickup and destination must differ');
const kg=+f.kg;if(!(kg>0)||kg>courier.max)e.kg=`0 – ${courier.max} kg`;setErr(e);if(Object.keys(e).length)return;
if(!user)return nav('/login');setBusy(true);setFail('');
setTimeout(()=>{setBusy(false);const o=addOrder({type:'delivery',from,to,stops:[],km,route:route.coords,price:fare(courier,km),service:t(courier.name),parcel:f,driver:DRIVERS[2]});nav('/order/'+o.id)},1200)};
return <div className="grid lg:grid-cols-[480px_1fr]"><div className="space-y-4 p-5">
<h1 className="text-3xl font-extrabold">{t('Send a package')}</h1>
<h2 className="font-bold">{t('Sender')}</h2><Field label={t('Full name')} error={err.sn}><Input error={err.sn} value={f.sn} onChange={e=>set('sn')(e.target.value)}/></Field><Phone label={t('Phone')} value={f.sp} onChange={set('sp')} error={err.sp}/>
<PlaceInput label={t('Pickup address')} value={from} onChange={setFrom} error={err.from}/>
<h2 className="pt-2 font-bold">{t('Recipient')}</h2><Field label={t('Full name')} error={err.rn}><Input error={err.rn} value={f.rn} onChange={e=>set('rn')(e.target.value)}/></Field><Phone label={t('Phone')} value={f.rp} onChange={set('rp')} error={err.rp}/>
<PlaceInput label={t('Drop-off address')} value={to} onChange={setTo} error={err.to}/>
<div className="grid grid-cols-2 gap-3"><Field label={t('Parcel type')}><select className="w-full rounded-xl border px-4 py-3" value={f.type} onChange={e=>set('type')(e.target.value)}>{PARCELS.map(p=><option key={p}>{p}</option>)}</select></Field><Field label={t('Weight (kg)')} error={err.kg}><Input type="number" min="0.1" step="0.1" error={err.kg} value={f.kg} onChange={e=>set('kg')(e.target.value)}/></Field></div>
<Field label={t('Notes for courier')}><textarea rows="2" className="w-full rounded-xl border px-4 py-3" value={f.notes} onChange={e=>set('notes')(e.target.value)}/></Field>
<h2 className="font-bold">{t('Choose a courier')}</h2><div role="radiogroup" className="space-y-2">{COURIERS.map(c=><button key={c.id} role="radio" aria-checked={f.courier===c.id} onClick={()=>set('courier')(c.id)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${f.courier===c.id?'border-brand bg-brand-soft':''}`}><VehicleThumb id={c.id}/><span className="flex-1"><b>{t(c.name)}</b><br/><span className="text-sm text-ink/60">{c.desc}</span></span><b>{ready?aoa(fare(c,km)):'—'}</b></button>)}</div>
{fail&&<ErrorBox>{fail}</ErrorBox>}<Btn className="w-full" loading={busy} onClick={submit}>{t('Confirm delivery')}{ready&&` — ${aoa(fare(courier,km))}`}</Btn></div>
<div className="h-[380px] lg:h-auto"><MapPanel points={[from,to].filter(Boolean)} route={route.coords}/></div></div>}