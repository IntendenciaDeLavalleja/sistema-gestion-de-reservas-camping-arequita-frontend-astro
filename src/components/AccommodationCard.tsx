import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useStore } from '@nanostores/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, MapPin, Heart, ChevronLeft, ChevronRight,
  X, Tag, Check, Search, MessageSquare
} from 'lucide-react';
import { $language } from '../stores/language';
import { t } from '../i18n/translations';
import type { Accommodation, Testimonial } from '../data/accommodations';
import { fetchTestimonials } from '../lib/campingApi';
import { rentalCopy } from '../i18n/rental';
import cabinPhoto from '../img/senti-lavalleja/Cabanas.webp';
import campingPhoto from '../img/senti-lavalleja/Parcelas.webp';
import motorhomePhoto from '../img/senti-lavalleja/Motorhome.webp';
import { campingToday, formatPrice, type StayDates } from '../lib/rentalDates';
import ReservationDialog from './ReservationDialog';

interface Props {
  accommodation: Accommodation;
  index?: number;
  stayDates?: StayDates;
  datesVerified?: boolean;
}

export default function AccommodationCard({ accommodation, index = 0, stayDates, datesVerified = false }: Props) {
  const lang = useStore($language, { ssr: 'initial' });
  const testimonialsLang = lang === 'zh' ? 'es' : lang;
  const [imageIndex, setImageIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const detailsButton = useRef<HTMLButtonElement>(null);
  const closeDetailsButton = useRef<HTMLButtonElement>(null);
  const fullscreenButton = useRef<HTMLButtonElement>(null);
  const closeFullscreenButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!modalOpen) return;
    closeDetailsButton.current?.focus();
    return () => detailsButton.current?.focus();
  }, [modalOpen]);

  useEffect(() => {
    if (!isFullscreen) return;
    closeFullscreenButton.current?.focus();
    return () => fullscreenButton.current?.focus();
  }, [isFullscreen]);

  useEffect(() => {
    if (!modalOpen || bookingOpen) return;
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (isFullscreen) setIsFullscreen(false);
      else setModalOpen(false);
    };
    document.addEventListener('keydown', dismissOnEscape);
    return () => document.removeEventListener('keydown', dismissOnEscape);
  }, [isFullscreen, modalOpen, bookingOpen]);

  useEffect(() => {
    if (modalOpen) {
      setLoadingReviews(true);
      fetchTestimonials(testimonialsLang, accommodation.id, 1, 20)
        .then(res => setTestimonials(res.testimonials))
        .finally(() => setLoadingReviews(false));
    }
  }, [modalOpen, testimonialsLang, accommodation.id]);

  const fallback = { cabin: cabinPhoto.src, camping: campingPhoto.src, motorhome: motorhomePhoto.src }[accommodation.type] ?? campingPhoto.src;
  const acc = accommodation.images.length ? accommodation : { ...accommodation, images: [fallback] };
  const availabilityLabel = acc.available === 1 && (lang === 'es' || lang === 'pt')
    ? (lang === 'es' ? 'disponible' : 'disponível') : t('acc_available', lang);
  const copy = rentalCopy[lang];
  const period = datesVerified ? '' : acc.availability_date === campingToday() ? copy.today : copy.general;
  const stock = acc.available > 0 ? `${acc.available} ${availabilityLabel}` : copy.occupied;
  const availabilityText = period ? `${period} · ${stock}` : stock;
  const priceLabel = formatPrice(acc.price, acc.currency, lang);
  function handlePhotoError(image: HTMLImageElement) {
    if (image.getAttribute('src') !== fallback) image.src = fallback;
  }
  const discount = acc.originalPrice
    ? Math.round(((acc.originalPrice - acc.price) / acc.originalPrice) * 100)
    : 0;

  const typeLabels: Record<string, string> = {
    cabin: t('acc_cabins', lang),
    motorhome: t('acc_motorhome', lang),
    camping: t('acc_camping', lang),
  };

  const nextImage = (e: MouseEvent) => {
    e.stopPropagation();
    setImageIndex((prev) => (prev + 1) % acc.images.length);
  };

  const prevImage = (e: MouseEvent) => {
    e.stopPropagation();
    setImageIndex((prev) => (prev - 1 + acc.images.length) % acc.images.length);
  };

  const openDetails = () => {
    setModalImageIndex(0);
    setModalOpen(true);
  };

  return (
    <>
      {/* Card */}
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ delay: Math.min(index, 3) * 0.06, duration: 0.35, ease: 'easeOut' }}
        whileHover={{ y: -8 }}
        className="camp-card group overflow-hidden transition-shadow duration-300 hover:shadow-lg cursor-pointer"
        onClick={openDetails}
      >
        {/* Image Section */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={imageIndex}
              src={acc.images[imageIndex]}
              alt={acc.name}
              loading="lazy"
              onError={event => handlePhotoError(event.currentTarget)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </AnimatePresence>

          {acc.images.length > 1 && <>
          <div className="absolute inset-0 flex items-center justify-between px-3 transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-within:opacity-100">
            <button
              type="button"
              aria-label={t('acc_prev_photo', lang)}
              onClick={prevImage}
              className="rental-icon-button shadow-sm"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t('acc_next_photo', lang)}
              onClick={nextImage}
              className="rental-icon-button shadow-sm"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* Image Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {acc.images.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === imageIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>

          </>}
          {/* Like Button */}
          <motion.button
            type="button"
            aria-label={t('acc_favorite', lang)}
            aria-pressed={liked}
            whileTap={{ scale: 0.8 }}
            onClick={(e) => {
              e.stopPropagation();
              setLiked(!liked);
            }}
            className="rental-icon-button absolute top-3 right-3 shadow-sm"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                liked ? 'text-error fill-error' : 'text-(--camp-muted)'
              }`}
            />
          </motion.button>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {acc.promo && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="badge badge-error text-white gap-1 font-semibold shadow-lg"
              >
                <Tag className="w-3 h-3" />
                {discount > 0 ? `-${discount}%` : t('acc_promo', lang)}
              </motion.div>
            )}
            <div className="badge bg-base-100/90 backdrop-blur-sm border-none text-xs font-medium shadow">
              {typeLabels[acc.type]}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Location */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1 text-(--camp-muted) text-xs">
              <MapPin className="w-3 h-3" />
              Lavalleja
            </div>
          </div>

          {/* Name */}
          <h3 className="camp-heading mb-1 line-clamp-1 text-xl group-hover:text-(--camp-accent) transition-colors">
            {acc.name}
          </h3>

          {/* Capacity & Availability */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-(--camp-muted) mb-3">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {acc.capacity} {t('acc_persons', lang)}
            </span>
            <span className={acc.available > 0 ? 'text-(--camp-accent) font-semibold' : 'font-medium'}>{availabilityText}</span>
          </div>

          {/* Amenities Preview */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {acc.amenities.slice(0, 4).map((amenity) => {
              return (
                <div
                  key={amenity.id}
                  className="tooltip tooltip-top"
                  data-tip={amenity.name}
                >
                  <div className="flex items-center gap-1 bg-base-200 rounded-lg px-2 py-1 text-xs text-(--camp-muted)">
                    <span className="text-sm leading-none">{amenity.icon}</span>
                  </div>
                </div>
              );
            })}
            {acc.amenities.length > 4 && (
              <div className="flex items-center bg-base-200 rounded-lg px-2 py-1 text-xs text-(--camp-muted)">
                +{acc.amenities.length - 4}
              </div>
            )}
          </div>

          {/* Price */}
          <div className="flex flex-wrap items-end justify-between gap-3 border-t border-(--camp-line) pt-3">
            <div>
              <span className="text-xs text-(--camp-muted)">{t('acc_from', lang)}</span>
              <div className="flex items-baseline gap-2">
                {acc.originalPrice && (
                  <span className="text-sm text-(--camp-muted) line-through">
                    ${acc.originalPrice.toLocaleString()}
                  </span>
                )}
                <span className="text-2xl font-bold text-(--camp-accent)">
                  {priceLabel}
                </span>
                <span className="text-sm text-(--camp-muted)">{t('acc_per_night', lang)}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button ref={detailsButton} type="button"
                aria-label={`${t('acc_view_details', lang)}: ${acc.name}`}
                aria-haspopup="dialog" className="btn btn-sm btn-outline rounded-full text-primary"
                onClick={(event) => {
                  event.stopPropagation();
                  openDetails();
                }}>
                {t('acc_view_details', lang)}
              </button>
              <button type="button"
                aria-label={`${rentalCopy[lang].apply}: ${acc.name}`}
                aria-haspopup="dialog" className="btn btn-sm rental-card-action rounded-full"
                onClick={(event) => {
                  event.stopPropagation();
                  setBookingOpen(true);
                }}>
                {rentalCopy[lang].apply}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Detail Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-(--camp-scrim) backdrop-blur-sm" />

            {/* Modal */}
            <motion.div
              role="dialog"
              aria-label={acc.name}
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="camp-card relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto shadow-2xl"
            >
              {/* Header Actions */}
              <div className="absolute top-4 right-4 z-20 flex gap-2">
                <button
                  ref={fullscreenButton}
                  onClick={() => setIsFullscreen(true)}
                  className="rental-icon-button shadow-sm"
                  aria-label={t('acc_full_photo', lang)}
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  ref={closeDetailsButton}
                  onClick={() => setModalOpen(false)}
                  className="rental-icon-button shadow-sm"
                  aria-label={t('acc_close', lang)}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Image Gallery */}
              <div className="relative aspect-video overflow-hidden rounded-t-(--camp-radius) md:aspect-[21/9]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={modalImageIndex}
                    src={acc.images[modalImageIndex]}
                    alt={acc.name} onError={event => handlePhotoError(event.currentTarget)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {acc.images.length > 1 && <>
                <div className="absolute inset-0 flex items-center justify-between px-4">
                  <button
                    aria-label={t('acc_prev_photo', lang)}
                    onClick={() =>
                      setModalImageIndex((prev) => (prev - 1 + acc.images.length) % acc.images.length)
                    }
                    className="rental-icon-button shadow-sm"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    aria-label={t('acc_next_photo', lang)}
                    onClick={() =>
                      setModalImageIndex((prev) => (prev + 1) % acc.images.length)
                    }
                    className="rental-icon-button shadow-sm"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Thumbnails */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {acc.images.map((img, i) => (
                    <button
                      key={i}
                      aria-label={`${t('hero_show_image', lang)} ${i + 1}`}
                      aria-current={i === modalImageIndex ? 'true' : undefined}
                      onClick={() => setModalImageIndex(i)}
                      className={`w-16 h-10 rounded-lg overflow-hidden border-2 transition-all ${
                        i === modalImageIndex
                          ? 'border-(--camp-lime) shadow-lg scale-110'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" onError={event => handlePhotoError(event.currentTarget)} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>

                </>}
                {/* Promo Badge */}
                {acc.promo && (
                  <div className="absolute top-4 left-4 badge badge-lg badge-error text-white gap-1 font-bold shadow-xl">
                    <Tag className="w-4 h-4" />
                    {t('acc_promo', lang)} {discount > 0 && `-${discount}%`}
                  </div>
                )}
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-10">
                <div className="max-w-4xl mx-auto space-y-10">
                  {/* Info Section */}
                  <div className="space-y-8">
                    {/* Header */}
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <div className="badge badge-primary badge-outline font-bold">
                          {typeLabels[acc.type]}
                        </div>
                        <div className="flex items-center gap-1 text-(--camp-accent) font-bold bg-(--camp-tint) px-2 py-1 rounded-lg">
                          {acc.available > 0 && <Check className="w-4 h-4" aria-hidden="true" />}
                          <span>{availabilityText}</span>
                        </div>
                      </div>
                      <h2 className="camp-heading mb-2">
                        {acc.name}
                      </h2>
                      <div className="flex items-center gap-1 text-(--camp-muted)">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">Camping Arequita, Minas, Lavalleja</span>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-primary" />
                        {t('acc_description', lang)}
                      </h3>
                      <p className="camp-section-copy">
                        "{acc.description}"
                      </p>
                    </div>

                    {/* Amenities Grid */}
                    <div>
                      <h3 className="font-bold text-xl mb-4">{t('acc_amenities', lang)}</h3>
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {acc.amenities.map((amenity) => {
                          return (
                            <div
                              key={amenity.id}
                              className="camp-card flex items-center gap-3 p-4"
                            >
                              <div className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-xl">
                                {amenity.icon}
                              </div>
                              <span className="text-sm font-bold text-base-content/80">{amenity.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Price & Primary Action */}
                    <div className="flex flex-wrap items-center justify-between gap-6 rounded-(--camp-radius) border border-(--camp-line) bg-base-200 p-6">
                      <div>
                        <div className="text-(--camp-muted) text-sm">{t('acc_from', lang)}</div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-black text-primary">
                            {priceLabel}
                          </span>
                          <span className="text-(--camp-muted) font-medium">
                            {t('acc_per_night', lang)}
                          </span>
                        </div>
                        <div className="text-xs text-(--camp-muted) mt-1 flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {acc.capacity} {t('acc_persons', lang)} máx.
                        </div>
                      </div>
                      <button type="button" aria-haspopup="dialog" onClick={() => setBookingOpen(true)}
                        className="btn rental-card-action rounded-2xl px-8 h-14 text-lg font-bold">
                        {t('acc_book_now', lang)}
                      </button>
                    </div>
                    {/* Testimonials List */}
                    <div className="pt-10 border-t border-base-200">
                      <div className="flex items-center justify-between mb-8">
                        <div>
                          <h3 className="font-black text-2xl">{t('rev_title', lang)}</h3>
                          <p className="text-sm text-(--camp-muted) mt-1">Lo que opinan otros campistas</p>
                        </div>
                        <div className="bg-base-200 px-4 py-2 rounded-2xl font-bold text-base-content/60">
                          {testimonials.length} {t('rev_total', lang)}
                        </div>
                      </div>

                      {loadingReviews ? (
                        <div className="flex justify-center py-12">
                          <span className="loading loading-spinner loading-lg text-primary"></span>
                        </div>
                      ) : testimonials.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-4">
                          {testimonials.map((testimonial) => (
                            <div key={testimonial.id} className="camp-card group bg-base-200/50 p-6 transition-colors hover:bg-base-100">
                              <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-4">
                                  {testimonial.avatar && !testimonial.avatar.includes('pravatar.cc') ? (
                                    <img
                                      src={testimonial.avatar}
                                      alt={testimonial.author}
                                      className="w-12 h-12 rounded-2xl object-cover ring-4 ring-primary/10 shadow-lg"
                                    />
                                  ) : (
                                    <div className="grid size-12 place-items-center rounded-full bg-primary text-xl font-bold text-primary-content">
                                      {testimonial.author?.[0]?.toUpperCase() || 'U'}
                                    </div>
                                  )}
                                  <div>
                                    <div className="font-bold text-lg text-base-content leading-tight">{testimonial.author}</div>
                                    <div className="text-xs text-(--camp-muted) font-semibold">{testimonial.date}</div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative">
                                <div className="absolute -left-2 -top-1 text-primary/20 text-4xl font-serif">“</div>
                                <p className="text-base-content/70 italic leading-relaxed pl-4">
                                  {testimonial.message}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-base-200/20 rounded-3xl border-2 border-dashed border-base-200">
                          <p className="text-(--camp-muted) font-medium">
                            {testimonialsLang === 'es' ? 'Aún no hay testimonios para este producto.' : testimonialsLang === 'en' ? 'No testimonials for this product yet.' : 'Ainda não há depoimentos para este produto.'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Image Viewer */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            role="dialog"
            aria-label={t('acc_full_photo', lang)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setIsFullscreen(false)}
          >
            <button
              ref={closeFullscreenButton}
              onClick={() => setIsFullscreen(false)}
              className="absolute top-6 right-6 z-[210] btn btn-circle btn-ghost text-white hover:bg-white/10"
              aria-label={t('acc_close', lang)}
            >
              <X className="w-8 h-8" />
            </button>

            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              src={acc.images[modalImageIndex]}
              alt={acc.name} onError={event => handlePhotoError(event.currentTarget)}
              className="max-w-full max-h-full object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
      {bookingOpen && (
        <ReservationDialog accommodation={acc} lang={lang} initialDates={stayDates} onClose={() => setBookingOpen(false)} />
      )}
    </>
  );
}
