import {useMemo} from 'react';
const ROADS={r1:'M520 60C560 180 640 230 600 330S470 540 420 700 360 820 330 900',r2:'M600 330C800 330 950 260 1150 300S1400 360 1600 330',r3:'M420 700C700 640 900 560 1150 600S1450 700 1600 650',
r4:'M900 0C880 200 960 300 1150 300',r5:'M1150 300C1120 450 1180 520 1150 600',r6:'M690 335C700 500 760 650 740 900',r7:'M600 140C850 150 1100 90 1350 0',r8:'M1150 600C1200 750 1300 820 1450 900'};
const V=[['r2',16,0,'car'],['r2',20,-8,'car',1],['r1',18,-3,'car'],['r3',22,-5,'car',1],['r4',9,-2,'moto'],['r5',8,-4,'moto',1],['r6',14,-6,'moto'],['r7',17,-9,'bike'],['r8',12,-1,'bike',1],['r1',24,-12,'moto',1],['r3',26,-15,'car'],['r6',18,-2,'car',1]];
const Shape=({k})=>k==='car'?<g><rect x="-17" y="-8" width="34" height="16" rx="7" fill="#fff"/><rect x="-4" y="-6" width="10" height="12" rx="3" fill="#141B2D"/><rect x="11" y="-6" width="3" height="12" rx="1" fill="#FF5A00"/></g>
:k==='moto'?<g><rect x="-11" y="-3.5" width="22" height="7" rx="3.5" fill="#FF5A00"/><rect x="-14" y="-7" width="8" height="14" rx="3" fill="#fff"/><circle cx="7" cy="0" r="3" fill="#141B2D"/></g>
:<g><circle cx="-8" cy="0" r="5" fill="none" stroke="#fff" strokeWidth="2"/><circle cx="8" cy="0" r="5" fill="none" stroke="#fff" strokeWidth="2"/><rect x="-6" y="-3" width="12" height="6" rx="3" fill="#FF5A00"/></g>;
export default function HeroMap(){
const bits=useMemo(()=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const b=[],m=[];
for(let i=0;i<300;i++){const y=r()*900,x=560-y*.3+r()*1100+30,w=5+r()*16;b.push({x,y,w,h:5+r()*14,o:.06+r()*.22,lit:r()>.93})}
for(let i=0;i<16;i++){const x=520+r()*1000,y=r()*900;m.push(`M${x} ${y}q${(r()-.5)*260} ${(r()-.5)*260} ${(r()-.5)*400} ${(r()-.5)*300}`)}
return {b,m}},[]);
return <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".35" stopColor="#0a0f1e" stopOpacity="0"/><stop offset="1" stopColor="#0a0f1e" stopOpacity=".85"/></radialGradient>
{Object.entries(ROADS).map(([k,d])=><path key={k} id={k} d={d}/>)}</defs>
<rect width="1600" height="900" fill="#0a0f1e"/>
<path d="M0 0H520C480 150 640 220 560 330 500 420 420 520 380 620S300 800 260 900H0Z" fill="#0b1b36"/>
<path d="M520 70C420 40 300 60 190 150c-30 25-40 50-20 55C260 130 380 100 520 120Z" fill="#121a30" stroke="#FF5A00" strokeOpacity=".5" strokeWidth="2"/>
{[0,1,2,3,4].map(i=><path key={i} d={`M${40+i*60} ${280+i*70}q60-20 120 0t120 0`} stroke="#2b5d99" strokeOpacity=".25" fill="none"/>)}
{bits.b.map((b,i)=><rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="1.5" fill={b.lit?'#ffd2b3':'#FF5A00'} opacity={b.lit?.8:b.o}/>)}
<g fill="none" stroke="#FF5A00" strokeOpacity=".16" strokeWidth="2">{bits.m.map((d,i)=><path key={i} d={d}/>)}</g>
<g fill="none" strokeLinecap="round">{Object.values(ROADS).map((d,i)=><g key={i}><path d={d} stroke="#FF5A00" strokeOpacity=".22" strokeWidth="9" filter="url(#glow)"/><path d={d} stroke="#ff8a47" strokeWidth="2.2"/><path d={d} stroke="#fff" strokeWidth="3" className="flow" style={{animationDelay:`${-i*1.3}s`}} filter="url(#glow)"/></g>)}</g>
{V.map(([road,dur,begin,k,rev],i)=><g key={i} filter="url(#glow)"><animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" rotate="auto" {...(rev?{keyPoints:'1;0',keyTimes:'0;1',calcMode:'linear'}:{})}><mpath href={`#${road}`}/></animateMotion><Shape k={k}/></g>)}
{[[330,880,'Talatona',1],[1150,300,'Aeroporto',0],[255,160,'Ilha de Luanda',1],[600,330,'Maianga',0]].map(([x,y,n],i)=><g key={n} transform={`translate(${x} ${y})`}><circle r="8" fill="#FF5A00"><animate attributeName="r" values="8;22;8" dur="3s" begin={`${i*.7}s`} repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0;.7" dur="3s" begin={`${i*.7}s`} repeatCount="indefinite"/></circle><circle r="6" fill="#fff" stroke="#FF5A00" strokeWidth="3"/><text x="14" y="-12" fill="#fff" fontSize="20" fontWeight="600" opacity=".85">{n}</text></g>)}
<rect width="1600" height="900" fill="url(#vig)"/></svg>}
