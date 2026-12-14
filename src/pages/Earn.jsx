import {useState} from 'react';import EarnHero from '../components/earn/EarnHero.jsx';import WhyEarn from '../components/earn/WhyEarn.jsx';import ChooseHow from '../components/earn/ChooseHow.jsx';import ApplyForm from '../components/earn/ApplyForm.jsx';
export default function Earn(){const [k,setK]=useState('car');const pick=v=>{setK(v);setTimeout(()=>document.getElementById('apply')?.scrollIntoView({behavior:'smooth'}),50)};
return <><EarnHero onPick={pick}/><WhyEarn/><ChooseHow kind={k} onPick={pick}/><ApplyForm kind={k}/></>}
