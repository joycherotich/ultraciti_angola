import {useState} from 'react';import {useNavigate,Link} from 'react-router-dom';
import {useI18n,fmtPhone,validPhone} from '../../i18n.jsx';import {useStore} from '../../store.jsx';import {Btn,Field,Input,ErrorBox,Flag,Logo} from '../ui.jsx';
const Shell=({title,children})=><div className="mx-auto max-w-md px-4 py-12"><Logo/><h1 className="mb-6 mt-4 text-3xl font-extrabold">{title}</h1>{children}</div>;
function useForm(register){
const {t}=useI18n();const {setUser}=useStore();const nav=useNavigate();const [v,setV]=useState({name:'',phone:'',email:'',pw:''}),[err,setErr]=useState({}),[busy,setBusy]=useState(false),[fail,setFail]=useState('');
const go=()=>{const e={};if(register&&v.name.trim().length<2)e.name=t('Required field');if(register&&!validPhone(v.phone))e.phone=t('Invalid phone. Use 9XX XXX XXX.');
if(!/^\S+@\S+\.\S+$/.test(v.email))e.email=t('Invalid email');if(v.pw.length<6)e.pw=t('Min. 6 characters');setErr(e);if(Object.keys(e).length)return;
setBusy(true);setFail('');setTimeout(()=>{setBusy(false);setUser({name:v.name||v.email.split('@')[0],email:v.email,phone:v.phone});nav('/dashboard')},900)};
return {v,setV,err,busy,fail,go}}
export function Login(){const {t}=useI18n();const f=useForm(false);
return <Shell title={t('Welcome back')}><form className="space-y-4" onSubmit={e=>{e.preventDefault();f.go()}}>{f.fail&&<ErrorBox>{f.fail}</ErrorBox>}
<Field label={t('Email')} error={f.err.email}><Input type="email" error={f.err.email} value={f.v.email} onChange={e=>f.setV({...f.v,email:e.target.value})}/></Field>
<Field label={t('Password')} error={f.err.pw}><Input type="password" error={f.err.pw} value={f.v.pw} onChange={e=>f.setV({...f.v,pw:e.target.value})}/></Field>
<Btn className="w-full" loading={f.busy}>{t('Log in')}</Btn><p className="text-sm">{t('Sign up')}? <Link className="text-brand" to="/register">{t('Create account')}</Link></p></form></Shell>}
export function Register(){const {t}=useI18n();const f=useForm(true);
return <Shell title={t('Create account')}><form className="space-y-4" onSubmit={e=>{e.preventDefault();f.go()}}>
<Field label={t('Full name')} error={f.err.name}><Input error={f.err.name} value={f.v.name} onChange={e=>f.setV({...f.v,name:e.target.value})}/></Field>
<Field label={t('Phone number')} error={f.err.phone}><div className="flex"><span className="flex items-center gap-1 rounded-l-xl border border-r-0 bg-ink/5 px-3 text-sm"><Flag className="h-3 w-5"/>+244</span><Input className="!rounded-l-none" inputMode="tel" placeholder="9XX XXX XXX" error={f.err.phone} value={f.v.phone} onChange={e=>f.setV({...f.v,phone:fmtPhone(e.target.value)})}/></div></Field>
<Field label={t('Email')} error={f.err.email}><Input type="email" error={f.err.email} value={f.v.email} onChange={e=>f.setV({...f.v,email:e.target.value})}/></Field>
<Field label={t('Password')} error={f.err.pw}><Input type="password" error={f.err.pw} value={f.v.pw} onChange={e=>f.setV({...f.v,pw:e.target.value})}/></Field>
<Btn className="w-full" loading={f.busy}>{t('Create account')}</Btn></form></Shell>}
