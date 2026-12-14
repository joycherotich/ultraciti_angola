import {useI18n} from '../../i18n.jsx';

export default function VehicleShowcase() {
  const {t} = useI18n();

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <h2 className="mb-6 text-center text-3xl font-bold">{t('Choose how you earn')}</h2>
      <img
        src="/images/vehicle.jpeg"
        alt="Ultraciti branded car, motorcycle courier and bicycle courier"
        className="w-full rounded-3xl object-cover shadow-lg"
        loading="lazy"
      />
    </section>
  );
}