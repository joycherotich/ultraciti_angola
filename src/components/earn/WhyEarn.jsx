import {Coins, CalendarClock, ShieldCheck, Smartphone, Users} from 'lucide-react';
import {useI18n} from '../../i18n.jsx';
import IconCard from '../shared/IconCard.jsx';

const L = [
  [Coins, 'Good earnings', 'Earn competitively with flexible work hours.'],
  [CalendarClock, 'Work on your terms', 'Drive, ride or deliver when it suits you.'],
  [ShieldCheck, 'Safer and supported', 'Safety tools, trip support and a dedicated team.'],
  [Smartphone, 'A simple app', 'Get requests, manage earnings and track your performance easily.'],
  [Users, 'Be part of a growing team', 'Join a trusted brand building smarter mobility and delivery in Luanda.'],
];

export default function WhyEarn() {
  const {t} = useI18n();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="mb-8 text-center text-3xl font-bold">{t('Why earn with Ultraciti?')}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {L.map(([i, h, p]) => (
          <IconCard key={h} icon={i} title={t(h)} text={t(p)} className="flex-col"/>
        ))}
      </div>
    </section>
  );
}