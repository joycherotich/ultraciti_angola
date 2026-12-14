import {useEffect,useRef,useState} from 'react';import {Users,MapPin,ShieldCheck} from 'lucide-react';import {useI18n} from '../../i18n.jsx';
const S=[[Users,500,'K+','Happy users'],[MapPin,20,'+','Cities'],[ShieldCheck,99,'%','Safe & reliable']]; // placeholder numbers: replace with real stats
function Count({to,suffix}){const r=useRef(),[n,setN]=useState(0);
useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return setN(to);let t0;const f=t=>{t0??=t;const p=Math.min(1,(t-t0)/1400);setN(Math.round(to*(1-Math.pow(1-p,3))));p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)});o.observe(r.current);return()=>o.disconnect()},[to]);
return <span ref={r}>{n}{suffix}</span>}
export default function StatsCounter(){const {t}=useI18n();return <div className="grid grid-cols-3 gap-4">{S.map(([I,n,s,l])=><div key={l} className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-3"><I className="text-brand" size={34}/><div><b className="text-2xl sm:text-3xl"><Count to={n} suffix={s}/></b><p className="text-sm text-ink/65">{t(l)}</p></div></div>)}</div>}
