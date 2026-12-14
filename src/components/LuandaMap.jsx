import {useRef,useEffect,useState} from 'react';import {PLACES} from '../data.js';
export const routePath=pts=>pts.reduce((d,p,i)=>{if(!i)return`M${p.x} ${p.y}`;const q=pts[i-1],mx=(p.x+q.x)/2-(p.y-q.y)*.15,my=(p.y+q.y)/2+(p.x-q.x)*.15;return d+` Q${mx} ${my} ${p.x} ${p.y}`},'');
export default function LuandaMap({points=[],progress,className=''}){
const ref=useRef(),[v,setV]=useState(null);const d=points.length>1?routePath(points):'';
useEffect(()=>{if(ref.current&&progress!=null){const L=ref.current.getTotalLength();const p=ref.current.getPointAtLength(L*progress);setV(p)}},[progress,d]);
return <svg viewBox="0 0 800 600" className={`h-full w-full bg-[#eef1f4] ${className}`} role="img" aria-label="Map of Luanda">
<path d="M0 0H800V70L690 80 560 120 420 150 330 140 250 110 190 120 150 190 190 250 260 270 300 205 290 160 230 170 170 120 90 150 0 160Z" fill="#a8d3f5" opacity=".001"/>
<path d="M0 0H330L300 60 250 130 215 135 235 160 295 190 255 235 300 290 280 360 250 450 200 520 130 600H0Z" fill="#a9d6f7"/>
<path d="M190 110c30-20 70-5 85 25-25 15-60 20-85-25z" fill="#eef1f4" stroke="#d6dbe0"/>
<g fill="#cfe8c4"><circle cx="560" cy="440" r="40"/><circle cx="430" cy="190" r="22"/><circle cx="700" cy="230" r="36"/></g>
<g stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round"><path d="M300 215 L470 225 L600 270 L650 340"/><path d="M330 240 L330 400 L300 480"/><path d="M385 275 L520 450 L420 500"/><path d="M470 225 L540 190 L660 90"/></g>
<g stroke="#f7d9a8" strokeWidth="4" fill="none"><path d="M300 480 L420 500 L520 450 L650 340"/><path d="M310 330 L470 290 L600 270"/></g>
{PLACES.map(p=><text key={p.id} x={p.x+8} y={p.y+4} fontSize="13" fill="#5b6475" className="select-none">{p.name.split(',')[0].split('(')[0].replace(' Shopping','').replace('Aeroporto Internacional de Luanda','')}</text>)}
<text x="45" y="300" fontSize="15" fill="#4b8dc4" fontStyle="italic">Oceano Atlântico</text>
{d&&<><path d={d} fill="none" stroke="#FF5A00" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><path ref={ref} d={d} fill="none" stroke="none"/></>}
{points.map((p,i)=><g key={i} transform={`translate(${p.x} ${p.y})`}><circle r="10" fill={i===0?'#22c55e':'#FF5A00'} stroke="#fff" strokeWidth="3"/><circle r="3.5" fill="#fff"/></g>)}
{v&&<g transform={`translate(${v.x} ${v.y})`}><circle r="14" fill="#141B2D" stroke="#fff" strokeWidth="3"/><text textAnchor="middle" y="5" fontSize="14">🚗</text></g>}
</svg>}
