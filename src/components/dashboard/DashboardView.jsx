import {Link} from 'react-router-dom';import {useI18n} from '../../i18n.jsx';import {useStore} from '../../store.jsx';import {Empty,LinkBtn} from '../ui.jsx';
export default function DashboardView(){const {t,aoa}=useI18n();const {user,orders}=useStore();
return <div className="mx-auto max-w-3xl space-y-6 px-4 py-10"><div><h1 className="text-3xl font-extrabold">{user.name}</h1><p className="text-ink/60">+244 {user.phone||'—'} · {user.email}</p></div>
<div className="flex gap-3"><LinkBtn to="/ride">{t('Ride')}</LinkBtn><LinkBtn to="/delivery" variant="ghost">{t('Delivery')}</LinkBtn></div>
<h2 className="text-xl font-bold">{t('My trips')}</h2>
{!orders.length?<Empty title={t('No orders yet')} action={<LinkBtn to="/ride">{t('Book your first ride')}</LinkBtn>}/>:
<ul className="space-y-3">{orders.map(o=><li key={o.id}><Link to={'/order/'+o.id} className="flex items-center justify-between rounded-2xl border p-4 hover:border-brand"><span><b>{o.type==='ride'?'🚗':'📦'} {o.from.name.split(',')[0]} → {o.to.name.split(',')[0]}</b><br/><small className="text-ink/60">#{o.id} · {new Date(o.created).toLocaleString()} · {o.status}</small></span><b>{aoa(o.price)}</b></Link></li>)}</ul>}</div>}
