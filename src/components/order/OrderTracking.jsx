import {useEffect,useState} from 'react';import {useParams} from 'react-router-dom';
import {useI18n} from '../../i18n.jsx';import {useStore} from '../../store.jsx';import MapView from '../MapView.jsx';import {Btn,Empty,LinkBtn} from '../ui.jsx';
const STEPS=['Order confirmed','Driver on the way','On trip','Arrived'];
export default function OrderTracking(){
const {id}=useParams();const {t,aoa}=useI18n();const {orders,cancel}=useStore();const o=orders.find(x=>x.id===id);const [p,setP]=useState(0);
useEffect(()=>{if(!o||o.status==='cancelled')return;const h=setInterval(()=>setP(x=>Math.min(1,x+.02)),700);return()=>clearInterval(h)},[o?.id,o?.status]);
if(!o)return <div className="mx-auto max-w-xl p-8"><Empty icon="🔍" title={t('Order not found')} action={<LinkBtn to="/">{t('Back home')}</LinkBtn>}/></div>;
const step=o.status==='cancelled'?-1:p<.1?0:p<.35?1:p<1?2:3;const pts=[o.from,...o.stops.filter(Boolean),o.to];
return <div className="grid lg:grid-cols-[400px_1fr]"><div className="space-y-4 p-5">
<h1 className="text-3xl font-extrabold">#{o.id}</h1><p className="text-ink/70">{o.service} · {o.km} km · <b>{aoa(o.price)}</b></p>
<ol className="space-y-3">{STEPS.map((s,i)=><li key={s} className={`flex items-center gap-3 ${i<=step?'font-semibold':'text-ink/40'}`}><span className={`grid h-7 w-7 place-items-center rounded-full text-sm ${i<=step?'bg-brand text-white':'bg-ink/10'}`}>{i<step||step===3?'✓':i+1}</span>{t(s==='Arrived'&&o.type==='delivery'?'Delivered':s)}</li>)}</ol>
{o.status==='cancelled'&&<p className="rounded-xl bg-red-50 p-3 text-red-700">{t('Cancel order')} ✓</p>}
<div className="rounded-2xl border p-4"><b>{o.driver.name}</b> ⭐ {o.driver.rating}<br/><span className="text-sm text-ink/60">{o.driver.car} · {o.driver.plate}</span></div>
<p className="text-sm">📍 {o.from.name} → {o.to.name}</p>
{step>=0&&step<2&&<Btn variant="ghost" onClick={()=>cancel(o.id)}>{t('Cancel order')}</Btn>}<LinkBtn to="/dashboard" variant="ghost">{t('Dashboard')}</LinkBtn></div>
<div className="h-[420px] lg:h-[calc(100vh-64px)]"><MapView points={pts} route={o.route} progress={step>=0?p:null}/></div></div>}