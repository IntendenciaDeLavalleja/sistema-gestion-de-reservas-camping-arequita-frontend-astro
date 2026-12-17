import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { ArrowRight } from 'lucide-react';
import { $language } from '../stores/language';
import { t } from '../i18n/translations';
import type { Accommodation } from '../data/accommodations';
import { fetchFeaturedServices } from '../lib/campingApi';
import AccommodationCard from './AccommodationCard';

export default function FeaturedAccommodations() {
  const lang = useStore($language, { ssr: 'initial' });
  const [featured, setFeatured] = useState<Accommodation[]>([]);

  useEffect(() => {
    let mounted = true;
    fetchFeaturedServices(lang)
      .then((items) => {
        if (mounted) {
          setFeatured(items);
        }
      })
      .catch(() => {
        if (mounted) {
          setFeatured([]);
        }
      });

    return () => {
      mounted = false;
    };
  }, [lang]);

  return (
    <section id="accommodations" className="camp-section" tabIndex={-1}>
      <div className="camp-shell">
        <div className="camp-section-header">
          <div>
            <h2 className="camp-section-title">{t('acc_title', lang)}</h2>
            <p className="camp-section-copy">{t('acc_subtitle', lang)}</p>
          </div>
          <a href="/search" className="camp-action camp-section-link">
            {t('acc_view_all', lang)}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
        {featured.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((acc, index) => (
              <AccommodationCard key={acc.id} accommodation={acc} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
