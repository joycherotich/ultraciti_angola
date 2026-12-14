import Skyline from './Skyline.jsx';
// Drop a real photo at /public/images/<name>.jpg — it covers the skyline fallback automatically.
export default function Hero({img,eyebrow,children,className='min-h-[440px]'}){
return <section className={`relative isolate flex items-center overflow-hidden bg-ink text-white ${className}`}><Skyline/>
<img src={img} alt="" className="absolute inset-0 -z-0 h-full w-full object-cover" onError={e=>e.currentTarget.remove()}/>
<div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-transparent"/>
<div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14">{eyebrow&&<p className="mb-3 text-sm font-semibold tracking-[.3em] text-white/80">{eyebrow}</p>}{children}</div></section>}
