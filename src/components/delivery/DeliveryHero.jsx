import {useState} from 'react';
import {useNavigate, Link} from 'react-router-dom';
import {Car, Package, ArrowRight, Zap, ShieldCheck} from 'lucide-react';
import {useI18n} from '../../i18n.jsx';
import PlaceInput from '../PlaceInput.jsx';
import {Btn} from '../ui.jsx';

const IMG = '/images/earn.jpeg';

function Photo({size, pos, label, Icon, className = ''}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/25 ${className}`}
      style={{aspectRatio: '2.5 / 1'}}
    >
      <div
        className="absolute inset-0 transition duration-700 group-hover:scale-105"
        style={{backgroundImage: `url(${IMG})`, backgroundSize: size, backgroundPosition: pos, backgroundRepeat: 'no-repeat'}}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1b1838]/70 via-transparent to-transparent"/>
      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-ink shadow-lg">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-brand/15 text-brand">
          <Icon size={14}/>
        </span>
        {label}
      </div>
    </div>
  );
}

export default function DeliveryHero() {
  const {t} = useI18n();
  const nav = useNavigate();
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#14122b] via-[#1b1838] to-[#2a2048] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-4 select-none text-[clamp(6rem,18vw,16rem)] font-black leading-none tracking-tighter"
        style={{color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,.06)'}}
      >
        DELIVERY
      </div>
      <div className="pointer-events-none absolute -left-28 -top-28 h-96 w-96 rounded-full bg-brand/25 blur-3xl"/>
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-80 w-80 rounded-full bg-brand/10 blur-3xl"/>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-8">
        {/* left: copy + booking card */}
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-brand">
            <Package size={18}/>{t('Delivery')}
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl">
            {t('Send anything across Luanda.').replace('Luanda.', '')}
            <span className="text-brand">Luanda.</span>
          </h1>
          <p className="mt-3 max-w-lg text-base text-white/85 sm:text-lg">
            {t('Fast, safe and reliable delivery for parcels, documents, food, groceries and business orders.')}
          </p>

          <div className="mt-4 max-w-md rounded-3xl bg-white p-4 text-ink shadow-2xl ring-4 ring-white/10">
            <div className="mb-3 grid grid-cols-2 gap-1 rounded-2xl bg-ink/5 p-1 text-center text-sm font-semibold">
              <Link to="/ride" className="flex items-center justify-center gap-2 rounded-xl py-2 text-ink/70 transition hover:bg-white hover:text-ink">
                <Car size={18}/>{t('Ride')}
              </Link>
              <span className="flex items-center justify-center gap-2 rounded-xl bg-white py-2 text-brand shadow">
                <Package size={18}/>{t('Delivery')}
              </span>
            </div>
            <div className="space-y-3">
              <PlaceInput label={t('Pickup location')} value={from} onChange={setFrom}/>
              <PlaceInput label={t('Delivery address')} value={to} onChange={setTo}/>
            </div>
            <Btn className="mt-4 w-full" onClick={() => nav('/delivery/book', {state: {from, to}})}>
              {t('See delivery prices')}<ArrowRight size={18}/>
            </Btn>
          </div>
        </div>

        {/* right: courier photos */}
        <div className="grid gap-4">
          <Photo size="200%" pos="0% 82%" label={t('Fast')} Icon={Zap}/>
          <Photo size="205%" pos="100% 81%" label={t('Safe')} Icon={ShieldCheck} className="hidden sm:block"/>
        </div>
      </div>
    </section>
  );
}