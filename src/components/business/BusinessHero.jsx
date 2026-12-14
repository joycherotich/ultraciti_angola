import {Briefcase, ArrowRight} from 'lucide-react';
import {useI18n} from '../../i18n.jsx';
import {Btn} from '../ui.jsx';

export default function BusinessHero({onStart}) {
  const {t} = useI18n();

  return (
    <section className="relative isolate min-h-[480px] overflow-hidden bg-[#1b1838] text-white lg:min-h-[540px]">
      <img
        src="/images/luanda.jpeg"
        alt="Luanda city skyline and bay"
        className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1b1838]/90 via-[#1b1838]/40 to-transparent"/>
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1b1838]/50 to-transparent"/>

      <div className="relative mx-auto flex min-h-[480px] max-w-7xl flex-col justify-center px-6 py-16 lg:min-h-[540px]">
        <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-bold">
          <Briefcase size={18}/>{t('Ultraciti Business')}
        </span>
        <h1 className="max-w-xl text-5xl font-extrabold leading-tight sm:text-6xl">
          {t('Move your')}
          <br/>
          <span className="text-brand">{t('business forward')}</span>
        </h1>
        <p className="mt-5 max-w-lg text-lg text-white/90">
          {t('Reliable corporate transport and delivery solutions for people, goods and everyday business operations across Luanda.')}
        </p>
        <div className="mt-7">
          <Btn onClick={onStart}>
            {t('Get started')}<ArrowRight size={18}/>
          </Btn>
        </div>
      </div>
    </section>
  );
}