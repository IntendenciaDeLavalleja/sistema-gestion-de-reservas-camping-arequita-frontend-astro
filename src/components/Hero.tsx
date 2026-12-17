import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { ArrowDown, ArrowRight, Compass, MapPin, Pause, Play } from 'lucide-react';
import { $language } from '../stores/language';
import { t } from '../i18n/translations';
import { fetchHeroImages } from '../lib/campingApi';

const stats = [
  { value: '24/7', es: 'Naturaleza', en: 'Nature', pt: 'Natureza', zh: '自然' },
  { value: '500+', es: 'Huéspedes/mes', en: 'Guests/month', pt: 'Hóspedes/mês', zh: '每月访客' },
  { value: '18', es: 'Hectáreas', en: 'Hectares', pt: 'Hectares', zh: '公顷' },
];

export default function Hero() {
  const lang = useStore($language, { ssr: 'initial' });
  const [images, setImages] = useState<string[]>([]);
  const [imageIndex, setImageIndex] = useState(0);
  const [photography, setPhotography] = useState<{ current?: string; previous?: string }>({});
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playback, setPlayback] = useState<'auto' | 'playing' | 'paused'>('auto');
  const [hovered, setHovered] = useState(false);

  const imageSource = images[imageIndex] ?? images[0];
  const rotationEnabled = playback === 'playing' || (playback === 'auto' && motionAllowed);
  const isRotating = rotationEnabled && (!hovered || playback === 'playing');

  useEffect(() => {
    let active = true;
    void fetchHeroImages().then((sources) => {
      if (active) setImages([...new Set(sources)]);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const updatePreference = () => setMotionAllowed(preference.matches);
    updatePreference();
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (!isRotating || images.length < 2) return;
    const timer = window.setInterval(() => {
      setImageIndex((index) => (index + 1) % images.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [images.length, isRotating]);

  useEffect(() => {
    if (!imageSource || imageSource === photography.current) return;

    // Keep the previous photograph visible until the incoming one can be painted.
    let active = true;
    const image = new Image();
    image.fetchPriority = photography.current ? 'low' : 'high';
    image.src = imageSource;
    void image.decode().then(() => {
      if (active) setPhotography(({ current }) => ({ current: imageSource, previous: current }));
    }).catch(() => {
      if (!active) return;
      const remaining = images.filter((src) => src !== imageSource);
      setImages(remaining);
      setImageIndex(0);
    });
    return () => { active = false; };
  }, [imageSource, images, photography.current]);

  const title = t('hero_title', lang);
  const placeName = 'Camping Arequita';
  const rotationLabel = t(rotationEnabled ? 'hero_pause_images' : 'hero_play_images', lang);

  return (
    <section
      className="camp-hero camp-page-hero"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(':focus-visible')) {
          setPlayback((mode) => mode === 'auto' ? 'paused' : mode);
        }
      }}
    >
      <div className="camp-hero-media" aria-hidden="true">
        {[photography.previous, photography.current].filter((src) => src !== undefined).map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            className={photography.previous && src === photography.current
              ? 'camp-hero-image camp-hero-image-extra'
              : 'camp-hero-image'}
            fetchPriority={photography.previous ? undefined : 'high'}
          />
        ))}
      </div>

      <div className="camp-shell camp-hero-layout">
        <div className="camp-hero-main">
          <p className="camp-hero-place"><MapPin size={17} aria-hidden="true" /> Lavalleja, Uruguay</p>
          <h1 className="camp-hero-title">
            {title.endsWith(placeName)
              ? <>{title.slice(0, -placeName.length)}<em>{placeName}</em></>
              : title}
          </h1>
          <p className="camp-hero-copy">{t('hero_subtitle', lang)}</p>
          <div className="camp-actions">
            <a href="/search" className="camp-action camp-action-primary">
              {t('hero_cta', lang)}
              <ArrowRight size={19} aria-hidden="true" />
            </a>
            <a href="/senti-lavalleja" className="camp-action camp-action-guide">
              <Compass size={19} aria-hidden="true" />
              {t('hero_guide_cta', lang)}
            </a>
          </div>
        </div>

        <div className="camp-hero-bottom">
          <a href="/#services" className="camp-hero-services">
            <span><ArrowDown size={16} aria-hidden="true" /></span>
            {t('hero_secondary_cta', lang)}
          </a>
          <dl className="camp-hero-stats">
            {stats.map((stat) => (
              <div key={stat.value}>
                <dt>{stat[lang]}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          {images.length > 1 && (
            <div className="camp-hero-controls" role="group" aria-label={t('hero_image_controls', lang)}>
              <button
                type="button"
                className="camp-hero-playback"
                aria-label={rotationLabel}
                title={rotationLabel}
                onClick={() => setPlayback(rotationEnabled ? 'paused' : 'playing')}
              >
                {rotationEnabled ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  className="camp-hero-marker"
                  aria-label={t('hero_show_image', lang) + ' ' + (index + 1)}
                  aria-current={photography.current === src ? 'true' : undefined}
                  onClick={() => {
                    setImageIndex(index);
                    setPlayback('paused');
                  }}
                >
                  <span aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
