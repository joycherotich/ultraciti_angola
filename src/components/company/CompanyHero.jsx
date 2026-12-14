import {useI18n} from '../../i18n.jsx';

export default function CompanyHero() {
  const {t} = useI18n();
  const words = t('Moving Luanda forward').split(' ');
  const last = words.pop();

  return (
    <section className="relative isolate min-h-[380px] overflow-hidden bg-[#1b1838] text-white">
      <img
        src="/images/luanda.jpeg"
        alt="Luanda city skyline and bay"
        className="absolute inset-0 h-full w-full origin-[85%_45%] scale-[1.3] object-cover object-[85%_45%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1b1838]/90 via-[#1b1838]/45 to-transparent"/>
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1b1838]/50 to-transparent"/>

      <div className="relative mx-auto flex min-h-[380px] max-w-7xl flex-col justify-center px-6 py-16">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
          {t('THE ULTRACITI COMPANY')}
        </p>
        <h1 className="max-w-xl text-5xl font-extrabold leading-tight sm:text-6xl">
          {words.join(' ')} <span className="text-brand">{last}</span>
        </h1>
        <div className="my-5 h-1 w-16 bg-brand"/>
        <p className="max-w-md text-lg text-white/85">
          {t('Reliable mobility and delivery services for people, businesses and a more connected Luanda.')}
        </p>
      </div>
    </section>
  );
}