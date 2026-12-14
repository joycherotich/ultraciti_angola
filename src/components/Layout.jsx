import {useState} from 'react';import {Link,NavLink,Outlet} from 'react-router-dom';
import {useI18n} from '../i18n.jsx';import {useStore} from '../store.jsx';import {Logo,Flag,LinkBtn,Btn} from './ui.jsx';
const NAV=[['/ride','Ride'],['/delivery','Delivery'],['/earn','Earn'],['/business','Business'],['/company','Company']];
export default function Layout(){
const {t,lang,setLang}=useI18n();const {user,setUser}=useStore();const [open,setOpen]=useState(false);
const link=({isActive})=>`px-3 py-2 font-medium ${isActive?'text-brand border-b-2 border-brand':'hover:text-brand'}`;
return <div className="flex min-h-screen flex-col">
<header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
<Link to="/" aria-label="Ultraciti"><Logo/></Link>
<nav className="hidden gap-2 lg:flex">{NAV.map(([to,l])=><NavLink key={to} to={to} className={link}>{t(l)}</NavLink>)}</nav>
<div className="hidden items-center gap-3 lg:flex">
<span className="flex items-center gap-2 text-sm font-medium"><Flag/>Luanda, Angola</span>
<select aria-label={t('Language')} value={lang} onChange={e=>setLang(e.target.value)} className="rounded-lg border px-2 py-1"><option value="pt">PT</option><option value="en">EN</option></select>
{user?<><LinkBtn to="/dashboard" variant="ghost" className="!py-2">{user.name.split(' ')[0]}</LinkBtn><Btn variant="ghost" className="!py-2" onClick={()=>setUser(null)}>{t('Log out')}</Btn></>
:<><LinkBtn to="/login" variant="ghost" className="!py-2">{t('Log in')}</LinkBtn><LinkBtn to="/register" className="!py-2">{t('Sign up')}</LinkBtn></>}</div>
<button className="rounded-lg border p-2 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>☰</button></div>
{open&&<div className="space-y-1 border-t bg-white px-4 py-3 lg:hidden" onClick={()=>setOpen(false)}>
{NAV.map(([to,l])=><NavLink key={to} to={to} className="block rounded-lg px-3 py-2 font-medium hover:bg-brand-soft">{t(l)}</NavLink>)}
<div className="flex gap-2 pt-2">{user?<LinkBtn to="/dashboard" className="flex-1">{t('Dashboard')}</LinkBtn>:<><LinkBtn to="/login" variant="ghost" className="flex-1">{t('Log in')}</LinkBtn><LinkBtn to="/register" className="flex-1">{t('Sign up')}</LinkBtn></>}
<select aria-label={t('Language')} value={lang} onChange={e=>setLang(e.target.value)} onClick={e=>e.stopPropagation()} className="rounded-lg border px-2"><option value="pt">PT</option><option value="en">EN</option></select></div></div>}
</header>
<main className="flex-1"><Outlet/></main>
<footer className="bg-ink text-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-4 px-4 py-6"><Logo className="text-white"/><span className="italic text-white/70">{t('Moving Luanda forward')}.</span>
<nav className="flex flex-wrap gap-5 text-sm sm:ml-auto">{NAV.map(([to,l])=><NavLink key={to} to={to} className={({isActive})=>isActive?'text-brand':'hover:text-brand'}>{t(l)}</NavLink>)}</nav>
<div className="flex gap-2">{['in','IG','YT'].map(x=><a key={x} href="#" aria-label={x} className="grid h-8 w-8 place-items-center rounded-lg border border-white/40 text-xs font-bold hover:border-brand hover:text-brand">{x}</a>)}</div></div></footer></div>}
