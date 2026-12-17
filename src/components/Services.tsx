import { useStore } from '@nanostores/react';
import { Waves, Umbrella, Baby, Zap, TreePine, Flame, Wifi, Car } from 'lucide-react';
import { $language } from '../stores/language';
import { t } from '../i18n/translations';

const services = [
  { key: 'pool_open', icon: Waves },
  { key: 'pool_covered', icon: Umbrella },
  { key: 'playground', icon: Baby },
  { key: 'electricity', icon: Zap },
  { key: 'parks', icon: TreePine },
  { key: 'bbq', icon: Flame },
  { key: 'wifi', icon: Wifi },
  { key: 'parking', icon: Car },
] as const;

export type ServiceKey = (typeof services)[number]['key'];

export type ServiceImage = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

export default function Services({ images }: { images: Record<ServiceKey, ServiceImage> }) {
  const lang = useStore($language, { ssr: 'initial' });

  return (
    <section id="services" className="camp-section camp-section-tint" tabIndex={-1}>
      <div className="camp-shell">
        <div className="camp-section-header">
          <div>
            <h2 className="camp-section-title">{t('svc_title', lang)}</h2>
            <p className="camp-section-copy">{t('svc_subtitle', lang)}</p>
          </div>
        </div>

        <div className="camp-service-grid">
          {services.map(({ key, icon: Icon }, index) => (
            <article key={key} className="camp-card camp-service-card">
              <div className="camp-service-media">
                <img
                  {...images[key]}
                  alt=""
                  loading="lazy"
                  sizes={index < 2
                    ? '(min-width: 1440px) 632px, (min-width: 640px) 46vw, 92vw'
                    : '(min-width: 1440px) 416px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw'}
                />
                <span className="camp-service-icon"><Icon size={21} aria-hidden="true" /></span>
              </div>
              <div className="camp-service-details">
                <h3>{t(`svc_${key}`, lang)}</h3>
                <p>{t(`svc_${key}_desc`, lang)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
