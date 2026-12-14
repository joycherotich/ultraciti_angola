import {useState} from 'react';import {Car,Bike,Truck,Zap} from 'lucide-react';
const IC={go:Car,comfort:Car,xl:Truck,bike:Bike,moto:Zap,car:Car,van:Truck};
// Real vehicle photo (transparent PNG, 3/4 view) at /public/images/vehicles/<id>.png; icon until it exists.
export default function VehicleThumb({id,className='h-14 w-20'}){const [ok,setOk]=useState(true);const I=IC[id]||Car;
return <span className={`grid shrink-0 place-items-center ${className}`}>{ok?<img src={`/images/vehicles/${id}.png`} alt="" className="h-full w-full object-contain" loading="lazy" onError={()=>setOk(false)}/>:<I size={32} className="text-brand"/>}</span>}
