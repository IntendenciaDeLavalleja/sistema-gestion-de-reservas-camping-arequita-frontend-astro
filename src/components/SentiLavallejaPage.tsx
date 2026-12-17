import { useStore } from '@nanostores/react';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { $language } from '../stores/language';
import { t } from '../i18n/translations';
import headerImage from '../img/senti-lavalleja/Header.webp';
import picoImage from '../img/senti-lavalleja/Pico.webp';
import kayacImage from '../img/senti-lavalleja/Kayac.webp';
import bosqueImage from '../img/senti-lavalleja/Bosque.webp';
import parcelasImage from '../img/senti-lavalleja/Parcelas.webp';
import cabanasImage from '../img/senti-lavalleja/Cabanas.webp';
import piscinaImage from '../img/senti-lavalleja/Piscina.webp';
import motorhomeImage from '../img/senti-lavalleja/Motorhome.webp';

const guideCards = [
  { photo: parcelasImage, alt: 'sl_alt_camping', title: 'sl_exp3_card1' },
  { photo: cabanasImage, alt: 'sl_alt_cabin', title: 'sl_exp3_card2' },
  { photo: piscinaImage, alt: 'sl_alt_pool', title: 'sl_exp3_card3' },
  { photo: motorhomeImage, alt: 'sl_alt_motorhome', title: 'sl_exp3_card4' },
] as const;

export default function SentiLavallejaPage() {
  const lang = useStore($language, { ssr: 'initial' });

  return (
    <article aria-labelledby="senti-lavalleja-title">
      <section className="camp-hero camp-page-hero">
        <div className="camp-hero-media">
          <img
            src={headerImage.src}
            width={headerImage.width}
            height={headerImage.height}
            alt={t('sl_alt_hero', lang)}
            className="camp-hero-image"
            fetchPriority="high"
          />
        </div>
        <div className="camp-shell camp-hero-layout">
          <div className="camp-hero-main">
            <p className="camp-hero-place"><MapPin size={17} aria-hidden="true" />{t('sl_hero_badge', lang)}</p>
            <h1 id="senti-lavalleja-title" className="camp-hero-title">
              {t('sl_hero_title_1', lang)} <em>{t('sl_hero_title_2', lang)}</em>
            </h1>
            <p className="camp-hero-copy font-semibold">{t('sl_hero_tagline', lang)}</p>
            <p className="camp-hero-copy mt-3">{t('sl_hero_p1', lang)}</p>
            <div className="camp-actions">
              <a href="/search" className="camp-action camp-action-primary">
                {t('sl_hero_cta_book', lang)}<ArrowRight size={19} aria-hidden="true" />
              </a>
              <a href="#experiencias" className="camp-action camp-action-guide">
                {t('sl_hero_cta_explore', lang)}<ArrowDown size={19} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="experiencias" className="camp-section" tabIndex={-1}>
        <div className="camp-shell grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div>
            <p className="camp-eyebrow">{t('sl_exp1_badge', lang)}</p>
            <h2 className="camp-section-title">{t('sl_exp1_title', lang)}</h2>
            <p className="camp-section-copy">{t('sl_exp1_p1', lang)}</p>
            <p className="camp-section-copy">{t('sl_exp1_p2', lang)}</p>
            <ul className="mt-5 list-disc space-y-2 ps-5 text-(--camp-muted) marker:text-(--camp-accent)">
              <li>{t('sl_exp1_li1', lang)}</li>
              <li>{t('sl_exp1_li2', lang)}</li>
              <li>{t('sl_exp1_li3', lang)}</li>
              <li>{t('sl_exp1_li4', lang)}</li>
            </ul>
            <div className="camp-actions">
              <a href="/search" className="camp-action camp-action-primary">{t('sl_exp1_cta', lang)}</a>
              <a href="https://manantialesserranos.uy/" target="_blank" rel="noopener noreferrer" className="camp-action camp-section-link">
                {t('sl_exp1_geopark', lang)}
              </a>
            </div>
          </div>
          <div className="camp-card overflow-hidden">
            <img
              src={picoImage.src}
              width={picoImage.width}
              height={picoImage.height}
              alt={t('sl_alt_hiking', lang)}
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="camp-section camp-section-tint">
        <div className="camp-shell grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div className="md:order-2">
            <p className="camp-eyebrow">{t('sl_exp2_badge', lang)}</p>
            <h2 className="camp-section-title">{t('sl_exp2_title', lang)}</h2>
            <p className="camp-section-copy">{t('sl_exp2_p1', lang)}</p>
            <ul className="mt-5 list-disc space-y-2 ps-5 text-(--camp-muted) marker:text-(--camp-accent)">
              <li>{t('sl_exp2_li1', lang)}</li>
              <li>{t('sl_exp2_li2', lang)}</li>
              <li>{t('sl_exp2_li3', lang)}</li>
              <li>{t('sl_exp2_li4', lang)}</li>
            </ul>
            <div className="camp-actions">
              <a href="/search" className="camp-action camp-section-link">{t('sl_exp2_cta', lang)}</a>
            </div>
          </div>
          <div className="camp-card overflow-hidden md:order-1">
            <img
              src={kayacImage.src}
              width={kayacImage.width}
              height={kayacImage.height}
              alt={t('sl_alt_river', lang)}
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="camp-section">
        <div className="camp-shell">
          <header className="camp-section-header">
            <div>
              <p className="camp-eyebrow">{t('sl_exp3_badge', lang)}</p>
              <h2 className="camp-section-title">{t('sl_exp3_title', lang)}</h2>
              <p className="camp-section-copy">{t('sl_exp3_p1', lang)}</p>
            </div>
          </header>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {guideCards.map(({ photo, alt, title }) => (
              <article key={title} className="camp-card camp-service-card">
                <div className="camp-service-media">
                  <img src={photo.src} width={photo.width} height={photo.height} alt={t(alt, lang)} loading="lazy" />
                </div>
                <div className="camp-service-details"><h3>{t(title, lang)}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="camp-section camp-section-tint">
        <div className="camp-shell">
          <div className="camp-hero overflow-hidden rounded-(--camp-radius) px-6 py-16 sm:px-12 sm:py-24">
            <div className="camp-hero-media">
              <img
                src={bosqueImage.src}
                width={bosqueImage.width}
                height={bosqueImage.height}
                alt={t('sl_alt_forest', lang)}
                className="camp-hero-image"
                loading="lazy"
              />
            </div>
            <p className="camp-hero-place">{t('sl_exp4_badge', lang)}</p>
            <h2 className="camp-section-title">{t('sl_exp4_title', lang)}</h2>
            <p className="camp-hero-copy">{t('sl_exp4_p1', lang)}</p>
          </div>
        </div>
      </section>

      <section className="camp-section">
        <div className="camp-shell">
          <div className="camp-card px-5 py-12 text-center sm:px-12 sm:py-16">
            <h2 className="camp-section-title">
              {t('sl_footer_title_1', lang)} <span className="block text-(--camp-accent)">{t('sl_footer_title_2', lang)}</span>
            </h2>
            <p className="camp-section-copy mx-auto max-w-2xl">{t('sl_footer_p1', lang)}</p>
            <p className="camp-eyebrow mt-5">{t('sl_footer_location', lang)}</p>
            <div className="camp-actions justify-center">
              <a href="/search" className="camp-action camp-action-primary">
                {t('sl_footer_cta', lang)}<ArrowRight size={19} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
