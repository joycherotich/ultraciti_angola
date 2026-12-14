import {useState} from 'react';import {ArrowRight,PlayCircle} from 'lucide-react';import {useI18n} from '../../i18n.jsx';import {Btn} from '../ui.jsx';
import HeroVisual from './HeroVisual.jsx';import StoreBadges from './StoreBadges.jsx';import HowItWorksModal from './HowItWorksModal.jsx';
export default function HomeHero(){const {t}=useI18n();const [open,setOpen]=useState(false);
return <section className="relative isolate overflow-hidden bg-[#fafafa]"><div className="relative z-10 mx-auto max-w-7xl px-4 py-12 lg:min-h-[520px] lg:py-16"><div className="max-w-lg">
<h1 className="text-5xl font-extrabold leading-[1.05] sm:text-6xl">{t('Your city.')}<br/><span className="text-brand">{t('Moving with you.')}</span></h1>
<p className="mt-5 max-w-md text-lg text-ink/70">{t('Ultraciti is your all-in-one app for rides, deliveries and everyday essentials — fast, safe and reliable.')}</p>
<div className="mt-7 flex flex-wrap gap-3"><Btn onClick={()=>document.getElementById('app')?.scrollIntoView({behavior:'smooth'})} className="shadow-lg shadow-brand/30">{t('Download the App')}<ArrowRight size={18}/></Btn>
<Btn variant="ghost" className="!border-brand !text-brand hover:!bg-brand-soft" onClick={()=>setOpen(true)}><PlayCircle size={20}/>{t('Watch how it works')}</Btn></div>
<div className="mt-5"><StoreBadges/></div></div></div><HeroVisual/><HowItWorksModal open={open} onClose={()=>setOpen(false)}/></section>}