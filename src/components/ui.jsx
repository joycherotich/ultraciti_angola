import {Link} from 'react-router-dom';
export const Btn=({as:A='button',variant='primary',loading,className='',children,...p})=>{
const v={primary:'bg-brand text-white hover:bg-brand-dark',ghost:'border border-ink/20 hover:bg-ink/5',dark:'bg-ink text-white hover:bg-ink/90'}[variant];
return <A {...p} disabled={loading||p.disabled} className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition disabled:opacity-60 ${v} ${className}`}>{loading&&<Spinner/>}{children}</A>};
export const LinkBtn=p=><Btn as={Link} {...p}/>;
export const Spinner=()=><span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" role="status" aria-label="loading"/>;
export const Field=({label,error,children,className=''})=><label className={`block ${className}`}><span className="mb-1 block text-sm font-medium text-ink/70">{label}</span>{children}{error&&<span role="alert" className="mt-1 block text-sm text-red-600">{error}</span>}</label>;
export const Input=({error,...p})=><input {...p} className={`w-full rounded-xl border bg-white px-4 py-3 outline-none focus:border-brand ${error?'border-red-500':'border-ink/15'}`}/>;
export const Empty=({icon='📭',title,action})=><div className="rounded-2xl border border-dashed border-ink/20 p-10 text-center"><div className="text-4xl">{icon}</div><p className="mt-2 font-semibold">{title}</p><div className="mt-4">{action}</div></div>;
export const ErrorBox=({children})=><div role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{children}</div>;
export const Logo=({className=''})=><span className={`inline-flex items-center gap-1 text-2xl font-semibold tracking-tight ${className}`}><svg width=".9em" height="1em" viewBox="0 0 26 30"><path d="M4 8v10a9 9 0 0 0 18 0" fill="none" stroke="#FF5A00" strokeWidth="5" strokeLinecap="round"/><circle cx="18" cy="5" r="4" fill="#FF5A00"/></svg><span>ultra<span className="text-brand">citi</span></span></span>;
export const Flag=({className='h-4 w-6'})=><svg viewBox="0 0 30 20" className={`rounded-[2px] ${className}`} role="img" aria-label="Angola"><rect width="30" height="10" fill="#CC092F"/><rect y="10" width="30" height="10" fill="#000"/>
<g fill="#FFCB00" transform="translate(15 10.6)"><path d="M-3.4 0A3.4 3.4 0 0 1 3.4 0H2.3A2.3 2.3 0 0 0 -2.3 0Z"/>{[...Array(9)].map((_,i)=><rect key={i} x="-.45" y="-4.5" width=".9" height="1.3" transform={`rotate(${-90+i*22.5})`}/>)}
<path d="M-4.6-4.6C-1.5-6.4 3.4-3.6 4.4 1.2L3.4 1.6C2.2-2.4-1.8-4.4-4.2-3.7Z"/><path d="M3.4 1.2 4.9 2.8 3.9 3.5 2.8 2Z"/><path transform="translate(-.4 -3.4)" d="M0-1.9.5-.6 1.9-.6.8.3 1.2 1.6 0 .8-1.2 1.6-.8.3-1.9-.6-.5-.6Z"/></g></svg>;
