import { useStore } from '@nanostores/react';
import { MapPin, Phone, Mail, Heart } from 'lucide-react';
import { campingAddress } from '../data/campingAddress';
import { $language } from '../stores/language';
import { t } from '../i18n/translations';
import WhatsAppLink from './WhatsAppLink';

const { streetAddress, addressLocality, addressRegion } = campingAddress;
const mapQuery = encodeURIComponent(`Camping Arequita, ${streetAddress}, ${addressLocality}, ${addressRegion}, Uruguay`);

export default function Footer({ logoSrc }: { logoSrc: string }) {
  const lang = useStore($language, { ssr: 'initial' });

  const links = [
    { href: '/', label: t('nav_home', lang) },
    { href: '/search', label: t('nav_accommodations', lang) },
    { href: '/#services', label: t('nav_services', lang) },
    { href: '/#testimonials', label: t('nav_reviews', lang) },
    { href: '/#contact', label: t('nav_contact', lang) },
  ];
  const locationTitle = { es: 'Ubicación', en: 'Location', pt: 'Localização', zh: '位置' }[lang];

  return (
    <footer className="camp-footer">
      <div className="camp-shell grid gap-9 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <a href="/" className="camp-brand">
            <span className="camp-brand-icon"><img src={logoSrc} width={31} height={31} alt="" loading="lazy" /></span>
            <span className="camp-brand-type">Arequita<span>Camping</span></span>
          </a>
          <p>{t('footer_desc', lang)}</p>
        </div>

        <div>
          <h2>{t('footer_links', lang)}</h2>
          <ul className="space-y-2.5">
            {links.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h2>{t('footer_contact', lang)}</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <MapPin size={16} aria-hidden="true" />
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">
                {streetAddress}<br />
                {addressRegion}, Uruguay
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} aria-hidden="true" />
              <a href="tel:+59844402503">+598 4440 2503</a>
            </li>
            <li><WhatsAppLink /></li>
            <li className="flex items-start gap-2">
              <Mail size={16} aria-hidden="true" />
              <a href="mailto:info@campingarequita.uy">info@campingarequita.uy</a>
            </li>
          </ul>
        </div>

        <div>
          <h2>{locationTitle}</h2>
          <iframe
            title={locationTitle + ' · Camping Arequita'}
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="h-36 w-full rounded-xl border-0"
            loading="lazy"
          />
        </div>
      </div>

      <div className="camp-shell camp-footer-bottom">
        <p>&copy; {new Date().getFullYear()} Camping Arequita. {t('footer_rights', lang)}</p>
        <p className="flex items-center gap-1.5">
          {t('footer_managed', lang)}
          <Heart size={13} aria-hidden="true" />
        </p>
      </div>
    </footer>
  );
}
