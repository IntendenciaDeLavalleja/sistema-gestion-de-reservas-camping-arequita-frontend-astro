import { Phone, RefreshCw } from 'lucide-react';
import { rentalCopy } from '../i18n/rental';
import type { Language } from '../stores/language';

interface Props {
  lang: Language;
  onRetry: () => void;
  showCatalog?: boolean;
}

export default function AvailabilityNotice({ lang, onRetry, showCatalog }: Props) {
  const copy = rentalCopy[lang];
  return (
    <div className="rental-offline">
      <div role="status">
        <strong>{copy.datesOffline}</strong>
        {showCatalog && <p>{copy.unfiltered}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a className="rental-primary" href="tel:+59844402503">
          <Phone size={16} aria-hidden="true" />{copy.call}
        </a>
        <button className="rental-text-button" type="button" onClick={onRetry}>
          <RefreshCw size={15} aria-hidden="true" />{copy.retry}
        </button>
      </div>
    </div>
  );
}
