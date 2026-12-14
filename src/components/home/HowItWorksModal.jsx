import {useEffect} from 'react';import {MapPin,Car,Navigation,X} from 'lucide-react';import {useI18n} from '../../i18n.jsx';
const S=[[MapPin,'Set your route','Choose pickup and destination anywhere in Luanda.'],[Car,'Pick your ride','Compare Go, Comfort and XL, or a courier for parcels.'],[Navigation,'Track it live','Watch your driver or courier arrive in real time.']];
export default function HowItWorksModal({open,onClose}){const {t}=useI18n();
useEffect(()=>{if(!open)return;const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[open]);
if(!open)return null;
return <div className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4" onClick={onClose}><div role="dialog" aria-modal="true" aria-label={t('How it works')} onClick={e=>e.stopPropagation()} className="w-full max-w-lg rounded-3xl bg-white p-7">
<div className="flex items-center justify-between"><h2 className="text-2xl font-extrabold">{t('How it works')}</h2><button aria-label={t('Close')} onClick={onClose} className="rounded-full p-2 hover:bg-ink/5"><X/></button></div>
<ol className="mt-5 space-y-5">{S.map(([I,h,p],i)=><li key={h} className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand text-white"><I/></span><span><b>{i+1}. {t(h)}</b><br/><span className="text-ink/65">{t(p)}</span></span></li>)}</ol></div></div>}
