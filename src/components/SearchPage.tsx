import { useState, useMemo, useEffect, useId, useRef } from 'react';
import { useStore } from '@nanostores/react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Search, SlidersHorizontal, X } from 'lucide-react';
import { $language } from '../stores/language';
import { t } from '../i18n/translations';
import type { AccommodationType } from '../data/accommodations';
import type { Accommodation } from '../data/accommodations';
import { watchAvailability, watchInventory, fetchServices, type ServiceAvailability } from '../lib/campingApi';
import { campingToday, countNights, EMPTY_STAY, formatDay, MAX_STAY_NIGHTS, validDay, type StayDates } from '../lib/rentalDates';
import { bookingWindowText, rentalCopy } from '../i18n/rental';
import AccommodationCard from './AccommodationCard';
import StayCalendar from './StayCalendar';
import AvailabilityNotice from './AvailabilityNotice';

export default function SearchPage() {
  const lang = useStore($language, { ssr: 'initial' });
  const copy = rentalCopy[lang];
  const datesDialog = useRef<HTMLDialogElement>(null);
  const datesTitle = useId();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<AccommodationType | 'all'>('all');
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high'>('price-low');
  const [priceLimit, setPriceLimit] = useState<number>();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [services, setServices] = useState<Accommodation[]>([]);
  const [catalogStatus, setCatalogStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');
  const [catalogRetry, setCatalogRetry] = useState(0);
  const maxPrice = Math.max(10000, ...services.map(item => Math.ceil(item.price / 100) * 100));
  const priceRange = useMemo(() => [0, priceLimit ?? maxPrice], [maxPrice, priceLimit]);
  const [dates, setDates] = useState<StayDates>(EMPTY_STAY);
  const [draftDates, setDraftDates] = useState<StayDates>(EMPTY_STAY);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarReady, setCalendarReady] = useState(false);
  const [calendarAttempt, setCalendarAttempt] = useState(0);
  const [availability, setAvailability] = useState<{ key: string; results?: ServiceAvailability[]; lastCheckout?: string | null }>();
  const [availabilityRetry, setAvailabilityRetry] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get('q') ?? '');
    const start = params.get('start_date') ?? '';
    const end = params.get('end_date') ?? '';
    if (validDay(start) && validDay(end) && start >= campingToday() && end > start && countNights(start, end) <= MAX_STAY_NIGHTS) {
      setDates({ start, end });
    }
  }, []);

  const availabilityKey = dates.start + '/' + dates.end + '/' + lang + '/' + availabilityRetry;
  const openSlots = availability?.key === availabilityKey ? availability : undefined;

  useEffect(() => {
    if (!dates.end) return;
    return watchAvailability(dates, { lang },
      ({ services: results, policy }) => setAvailability({ key: availabilityKey, results, lastCheckout: policy.last_checkout }),
      () => setAvailability({ key: availabilityKey }),
    );
  }, [availabilityKey, dates, lang]);

  function applyDates(selection: StayDates) {
    setDates(selection);
    const url = new URL(window.location.href);
    if (selection.end) {
      url.searchParams.set('start_date', selection.start);
      url.searchParams.set('end_date', selection.end);
    } else {
      url.searchParams.delete('start_date');
      url.searchParams.delete('end_date');
    }
    window.history.replaceState(window.history.state, '', url);
    datesDialog.current?.close();
  }

  useEffect(() => {
    setCatalogStatus('loading');
    return watchInventory(
      signal => fetchServices(lang, '', 'all', signal),
      apiServices => {
        setServices(apiServices);
        setCatalogStatus('loaded');
      },
      () => setCatalogStatus('failed'),
    );
  }, [lang, catalogRetry]);

  const types: { value: AccommodationType | 'all'; label: string }[] = [
    { value: 'all', label: t('acc_all_types', lang) },
    { value: 'cabin', label: t('acc_cabins', lang) },
    { value: 'motorhome', label: t('acc_motorhome', lang) },
    { value: 'camping', label: t('acc_camping', lang) },
  ];

  const filtered = useMemo(() => {
    let results = [...services];

    // Text search
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      results = results.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.type.toLowerCase().includes(q)
      );
    }

    // Type filter
    if (typeFilter !== 'all') {
      results = results.filter((a) => a.type === typeFilter);
    }

    // Price range
    results = results.filter((a) => a.price >= priceRange[0] && a.price <= priceRange[1]);

    if (dates.end && openSlots?.results) {
      const units = new Map(openSlots.results.map((service) => [String(service.service_id), service.available_units]));
      results = results.flatMap((service) => {
        const available = units.get(String(service.id)) ?? 0;
        return available > 0 ? [{ ...service, available }] : [];
      });
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        results.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        results.sort((a, b) => b.price - a.price);
        break;
    }

    return results;
  }, [query, typeFilter, sortBy, priceRange, services, dates.end, openSlots]);

  const formatSearchDay = (day: string) => formatDay(day, lang, { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="camp-section min-h-[70svh]">
      <div className="camp-shell">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="camp-section-header"
        >
          <div>
            <h1 className="camp-section-title">{t('search_title', lang)}</h1>
            {query.trim() && (
              <p className="camp-section-copy">
                {t('search_results_for', lang)}: <span className="font-semibold text-primary">"{query.trim()}"</span>
              </p>
            )}
          </div>
        </motion.header>

        {/* Search + Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="camp-card mb-8 p-4 sm:p-5"
        >
          {/* Search Input */}
          <div className="flex gap-3 items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-(--camp-muted)" aria-hidden="true" />
              <input
                type="text"
                aria-label={t('nav_search_placeholder', lang)}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('nav_search_placeholder', lang)}
                className="input h-12 w-full rounded-full border-(--camp-line) bg-(--camp-paper) pl-12 pr-10"
              />
              {query && (
                <button
                  type="button"
                  aria-label={t('search_clear', lang)}
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-circle btn-xs"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setFiltersOpen(!filtersOpen)}
              aria-label={t('acc_filters', lang)}
              aria-expanded={filtersOpen}
              className={`btn h-12 shrink-0 rounded-full gap-2 ${filtersOpen ? 'btn-primary' : 'btn-outline border-(--camp-line) text-primary'}`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="hidden sm:inline">{t('acc_filters', lang)}</span>
            </motion.button>
          </div>

          <div className="rental-search-row">
            <button type="button" aria-haspopup="dialog" className="rental-text-button rental-search-trigger"
              onClick={() => {
                setDraftDates(dates);
                setCalendarReady(false);
                setCalendarOpen(true);
                datesDialog.current?.showModal();
              }}>
              <CalendarDays size={18} aria-hidden="true" />
              {dates.end ? copy.change : copy.dateFilter}
            </button>
            {dates.end && (
              <>
                <span>{formatSearchDay(dates.start)} – {formatSearchDay(dates.end)}</span>
                <button type="button" className="rental-text-button" onClick={() => applyDates(EMPTY_STAY)}>{copy.clear}</button>
              </>
            )}
          </div>

          {/* Expandable Filters */}
          <AnimatePresence>
            {filtersOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-(--camp-line) grid sm:grid-cols-3 gap-4">
                  {/* Type Filter */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium text-sm">{t('acc_type', lang)}</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {types.map((type) => (
                        <button
                          key={type.value}
                          onClick={() => setTypeFilter(type.value)}
                          aria-pressed={typeFilter === type.value}
                          className={`btn btn-sm rounded-full ${
                            typeFilter === type.value
                              ? 'btn-primary'
                              : 'btn-ghost bg-base-200'
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sort */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium text-sm">{t('acc_sort_by', lang)}</span>
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                      className="select select-bordered w-full rounded-xl select-sm h-10"
                    >
                      <option value="price-low">{t('acc_sort_price_low', lang)}</option>
                      <option value="price-high">{t('acc_sort_price_high', lang)}</option>
                    </select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium text-sm">
                        {t('acc_price_range', lang)}: ${priceRange[0]} - ${priceRange[1]}
                      </span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max={maxPrice}
                      aria-label={t('acc_price_range', lang)}
                      step="100"
                      value={priceRange[1]}
                      onChange={(e) => setPriceLimit(Number(e.target.value))}
                      className="range range-primary range-sm"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {catalogStatus !== 'loaded' ? (
          <div className="rental-search-status" role="status">
            <p>{catalogStatus === 'failed' ? copy.connection : t('loading', lang)}</p>
            {catalogStatus === 'failed' && <button type="button" className="rental-text-button" onClick={() => setCatalogRetry(value => value + 1)}>{copy.retry}</button>}
          </div>
        ) : dates.end && !openSlots ? (
          <div className="rental-search-status" role="status">
            <p>{copy.checking}</p>
          </div>
        ) : openSlots?.lastCheckout && dates.end > openSlots.lastCheckout ? (
          <p className="rental-search-status" role="status">{bookingWindowText(openSlots.lastCheckout, lang)}</p>
        ) : <>
        {dates.end && !openSlots?.results && (
          <AvailabilityNotice lang={lang} showCatalog onRetry={() => setAvailabilityRetry(value => value + 1)} />
        )}
        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6 flex items-center justify-between"
        >
          <h2 className="text-(--camp-muted)">
            <span className="font-bold text-base-content text-lg">{filtered.length}</span>{' '}
            {t('acc_results', lang)}
          </h2>
        </motion.div>

        {/* Results Grid */}
        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((acc, i) => (
              <AccommodationCard key={acc.id} accommodation={acc} index={i} stayDates={dates.end ? dates : undefined}
                datesVerified={Boolean(dates.end && openSlots?.results)} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="camp-card grid justify-items-center gap-3 px-5 py-12 text-center"
          >
            <Search size={28} className="text-primary" aria-hidden="true" />
            <h3 className="camp-heading">
              {t('acc_no_results', lang)}
            </h3>
            <p className="text-(--camp-muted)">
              {lang === 'es'
                ? 'Intenta con otros filtros o términos de búsqueda'
                : lang === 'en'
                ? 'Try different filters or search terms'
                : lang === 'pt'
                ? 'Tente com outros filtros ou termos de busca'
                : '请尝试其他筛选条件或搜索词'}
            </p>
          </motion.div>
        )}
        </>}
      </div>

      <dialog ref={datesDialog} className="rental-dialog rental-dialog-compact" aria-labelledby={datesTitle}
        onClose={() => setCalendarOpen(false)}>
        <header className="rental-dialog-head">
          <h1 id={datesTitle}>{copy.dates}</h1>
          <button type="button" className="rental-icon-button" aria-label={copy.close}
            onClick={() => datesDialog.current?.close()}><X size={20} aria-hidden="true" /></button>
        </header>
        <div className="rental-dialog-content">
          {calendarOpen && <StayCalendar key={calendarAttempt} dates={draftDates} onChange={setDraftDates} lang={lang}
            onReady={setCalendarReady} onRetry={() => setCalendarAttempt(value => value + 1)} />}
        </div>
        <footer className="rental-dialog-actions">
          <button type="button" className="rental-text-button" onClick={() => setDraftDates(EMPTY_STAY)} disabled={!draftDates.start}>{copy.clear}</button>
          <button type="button" className="rental-primary" disabled={!calendarReady || !draftDates.end} onClick={() => applyDates(draftDates)}>{copy.apply}</button>
        </footer>
      </dialog>
    </div>
  );
}
