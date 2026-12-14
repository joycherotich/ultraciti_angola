import {MapPin} from 'lucide-react';
import {useI18n} from '../../i18n.jsx';

const MAP_SRC = 'https://www.google.com/maps?q=Angola&hl=en&output=embed';

export default function LaunchMarkets() {
  const {t} = useI18n();

  return (
    <div className="grid overflow-hidden rounded-3xl bg-[#232834] text-white sm:grid-cols-2">
      <div className="border-l-4 border-brand p-7">
        <h2 className="text-3xl font-bold">{t('Launch Markets')}</h2>
        <p className="mt-3 text-white/75">
          {t('We are launching in Luanda, Angola, with plans to expand to more cities across the region.')}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <MapPin className="text-brand"/>
          <b className="text-xl">Luanda, Angola</b>
          <span className="rounded-md bg-brand/30 px-3 py-1 text-sm text-orange-200">
            {t('Launching now')}
          </span>
        </div>
      </div>

      <div className="h-72 w-full p-3 sm:h-full sm:min-h-[340px]">
        <iframe
          title="Map of Angola"
          src={MAP_SRC}
          className="h-full w-full rounded-2xl border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}