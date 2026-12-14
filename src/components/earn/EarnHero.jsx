import {Car, Bike, ArrowRight} from 'lucide-react';
import {useI18n} from '../../i18n.jsx';
import {Btn} from '../ui.jsx';

const IMG = '/images/earn.jpeg';

function Panel({n, title, sub, onClick, aspect, size, pos, className = ''}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative block overflow-hidden rounded-2xl text-left shadow-2xl ring-1 ring-white/25 transition duration-500 hover:-translate-y-1 hover:ring-brand ${className}`}
      style={{aspectRatio: aspect}}
    >
      <div
        className="absolute inset-0 transition duration-700 group-hover:scale-105"
        style={{backgroundImage: `url(${IMG})`, backgroundSize: size, backgroundPosition: pos, backgroundRepeat: 'no-repeat'}}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1b1838]/90 via-[#1b1838]/10 to-transparent"/>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <div>
          <span className="text-xs font-bold tracking-[0.25em] text-brand">0{n}</span>
          <div className="text-lg font-extrabold leading-tight text-white">{title}</div>
          <div className="text-xs text-white/75">{sub}</div>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-white transition group-hover:translate-x-1">
          <ArrowRight size={18}/>
        </span>
      </div>
    </button>
  );
}

export default function EarnHero({onPick}) {
  const {t} = useI18n();

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#14122b] via-[#1b1838] to-[#2a2048] text-white">
      {/* ghost watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-4 select-none text-[clamp(7rem,22vw,20rem)] font-black leading-none tracking-tighter"
        style={{color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,.07)'}}
      >
        LUANDA
      </div>
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/25 blur-3xl"/>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div>
          <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            <span className="h-px w-10 bg-brand"/>
            Luanda, Angola
          </div>
          <h1 className="text-5xl font-extrabold leading-[1.05] sm:text-6xl">
            {t('Earn with')}
            <br/>
            <span className="text-brand">Ultraciti</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/85">
            {t('Turn your vehicle, motorcycle or bicycle into earnings. Join Ultraciti and be part of a safer, smarter and more connected Luanda.')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn onClick={() => onPick('car')}>
              <Car size={20}/>{t('Become a driver')}<ArrowRight size={18}/>
            </Btn>
            <Btn
              variant="ghost"
              className="!border-white/40 !bg-white !text-ink"
              onClick={() => onPick('bike')}
            >
              <Bike size={20}/>{t('Become a courier')}<ArrowRight size={18}/>
            </Btn>
          </div>
        </div>

        {/* triptych */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <Panel
            n={1}
            title={t('Drivers')}
            sub={t('Use your car to give rides across Luanda.')}
            onClick={() => onPick('car')}
            aspect="2.6 / 1"
            size="130%"
            pos="50% 0%"
            className="col-span-2 bg-white"
          />
          <Panel
            n={2}
            title={t('Riders')}
            sub={t('Deliver people and parcels on a motorcycle.')}
            onClick={() => onPick('bike')}
            aspect="1.9 / 1"
            size="200%"
            pos="0% 100%"
          />
          <Panel
            n={3}
            title={t('Cyclists')}
            sub={t('Make fast, efficient deliveries by bicycle.')}
            onClick={() => onPick('bike')}
            aspect="1.9 / 1"
            size="205%"
            pos="100% 100%"
          />
        </div>
      </div>
    </section>
  );
}