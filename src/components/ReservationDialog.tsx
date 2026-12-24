import { useEffect, useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, ArrowRight, CalendarDays, CircleCheck, Mail, Users, X } from 'lucide-react';
import type { Accommodation } from '../data/accommodations';
import { rentalCopy } from '../i18n/rental';
import { t } from '../i18n/translations';
import { createPreReservation, watchAvailability, isReservationConflict, type BookingPolicy, type BookingReceipt, type ServiceAvailability } from '../lib/campingApi';
import { campingToday, countNights, EMPTY_STAY, formatDay, formatDeadline, formatHours, formatPrice, MAX_STAY_NIGHTS, type StayDates } from '../lib/rentalDates';
import type { Language } from '../stores/language';
import StayCalendar from './StayCalendar';
import WhatsAppLink from './WhatsAppLink';

const contactSchema = z.object({
  full_name: z.string().trim().min(2).max(140),
  phone: z.string().trim().max(40).regex(/^[0-9+(). -]+$/).refine(value => value.replace(/\D/g, '').length >= 6),
  email: z.string().trim().pipe(z.email().max(140)),
  confirm_email: z.string().trim().pipe(z.email().max(140)),
  notes: z.string().trim().max(2000),
}).refine((form) => form.email === form.confirm_email, {
  error: 'email_match',
  path: ['confirm_email'],
});

type Contact = z.infer<typeof contactSchema>;

type Props = {
  accommodation: Accommodation;
  lang: Language;
  initialDates?: StayDates;
  onClose: () => void;
};

type QuoteState = { key: string; result?: ServiceAvailability; policy?: BookingPolicy; error?: true };

export default function ReservationDialog({ accommodation, lang, initialDates = EMPTY_STAY, onClose }: Props) {
  const copy = rentalCopy[lang];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageHeading = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const [dates, setDates] = useState(initialDates);
  const [guests, setGuests] = useState('1');
  const [step, setStep] = useState<'dates' | 'contact' | 'sent'>('dates');
  const [quoteState, setQuoteState] = useState<QuoteState | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [calendarOffline, setCalendarOffline] = useState(false);
  const [feedback, setFeedback] = useState<'conflict' | 'sendError' | null>(null);
  const [receipt, setReceipt] = useState<(BookingReceipt & { email: string }) | null>(null);
  const request = useRef<{ key: string; id?: string } | null>(null);
  const {
    register, handleSubmit, formState: { errors, isSubmitting },
  } = useForm<Contact>({ resolver: zodResolver(contactSchema), defaultValues: { notes: '' } });

  const nights = dates.start && dates.end ? countNights(dates.start, dates.end) : 0;
  const hasRange = nights > 0 && nights <= MAX_STAY_NIGHTS && dates.start >= campingToday();
  const quoteKey = dates.start + '/' + dates.end + '/' + lang + '/' + refresh;
  const quote = quoteState?.key === quoteKey ? quoteState : null;
  const rate = quote?.result;
  const maxGuests = rate?.capacity ?? accommodation.capacity;
  const guestCount = Number(guests);
  const validGuests = Number.isInteger(guestCount) && guestCount >= 1 && guestCount <= maxGuests;
  const withinWindow = quote?.policy && dates.start >= quote.policy.today
    && (!quote.policy.last_checkout || dates.end <= quote.policy.last_checkout);
  const canContinue = !calendarOffline && hasRange && withinWindow && Boolean(rate && rate.available_units > 0) && validGuests;

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    contentRef.current?.scrollTo(0, 0);
    if (step !== 'dates') stageHeading.current?.focus();
  }, [step]);

  useEffect(() => {
    if (!hasRange || step !== 'dates') return;
    return watchAvailability(dates, { lang, serviceId: accommodation.id },
      ({ services: [result], policy }) => setQuoteState(result ? { key: quoteKey, result, policy } : { key: quoteKey, error: true }),
      () => setQuoteState({ key: quoteKey, error: true }),
    );
  }, [accommodation.id, dates, hasRange, lang, quoteKey, step]);

  function changeDates(next: StayDates) {
    setDates(next);
    setFeedback(null);
  }

  async function submit(contact: Contact) {
    if (!canContinue || !Number.isInteger(Number(accommodation.id))) return;
    setFeedback(null);
    try {
      const payload = {
        expected_rate: rate?.price, expected_currency: rate?.currency,
        expected_policy_version: quote?.policy?.version,
        service_id: Number(accommodation.id), full_name: contact.full_name, email: contact.email,
        phone: contact.phone, guests: guestCount, check_in: dates.start, check_out: dates.end, notes: contact.notes, lang,
      };
      const key = JSON.stringify(payload);
      if (request.current?.key !== key) request.current = { key, id: crypto.randomUUID?.() };
      const result = await createPreReservation({ ...payload, request_id: request.current.id });
      setReceipt({ ...result, email: contact.email });
      setStep('sent');
    } catch (error) {
      if (isReservationConflict(error)) {
        setFeedback('conflict');
        setRefresh((count) => count + 1);
        setStep('dates');
      } else {
        setFeedback('sendError');
      }
    }
  }

  const contactFields = [
    { name: 'full_name', label: t('res_full_name', lang), type: 'text', autoComplete: 'name', error: copy.nameError },
    { name: 'phone', label: t('res_phone', lang), type: 'tel', autoComplete: 'tel', error: copy.phoneError },
    { name: 'email', label: t('res_email', lang), type: 'email', autoComplete: 'email', error: copy.emailError },
    { name: 'confirm_email', label: t('res_confirm_email', lang), type: 'email', autoComplete: 'off',
      error: errors.confirm_email?.message === 'email_match' ? copy.emailMatch : copy.emailError },
  ] as const;
  const title = step === 'dates' ? copy.dates : step === 'contact' ? copy.contact : copy.sent;
  const price = rate ? formatPrice(rate.price, rate.currency, lang) : formatPrice(accommodation.price, accommodation.currency, lang);
  const total = rate && rate.available_units > 0 ? formatPrice(rate.price * nights, rate.currency, lang) : '';

  return (
    <dialog
      ref={dialogRef}
      className="rental-dialog"
      aria-labelledby={id + '-title'}
      onClose={onClose}
      onCancel={event => { if (isSubmitting) event.preventDefault(); }}
    >
      <header className="rental-dialog-head">
        <div>
          {step !== 'sent' && (
            <ol className="rental-progress">
              <li aria-current={step === 'dates' ? 'step' : undefined}>
                <span aria-hidden="true">1</span>{copy.stepDates}
              </li>
              <li aria-current={step === 'contact' ? 'step' : undefined}>
                <span aria-hidden="true">2</span>{copy.stepContact}
              </li>
            </ol>
          )}
          <h1 id={id + '-title'} ref={stageHeading} tabIndex={-1}>{title}</h1>
        </div>
        <button type="button" className="rental-icon-button" aria-label={copy.close} disabled={isSubmitting}
          onClick={() => dialogRef.current?.close()}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>

      <div className="rental-dialog-content" ref={contentRef}>
        {step === 'sent' && receipt ? (
          <div className="rental-confirmed" role="status">
            <Mail size={31} aria-hidden="true" />
            <strong className="rental-receipt-code">{receipt.code}</strong>
            {typeof receipt.estimated_total === 'number' && <p>{copy.estimate} · {formatPrice(receipt.estimated_total, receipt.currency, lang)}</p>}
            <p>{accommodation.name} · {formatDay(dates.start, lang, { dateStyle: 'medium' })} – {formatDay(dates.end, lang, { dateStyle: 'medium' })}</p>
            <p className="rental-deadline">{receipt.expires_at
              ? copy.deadline.replace('{time}', formatDeadline(receipt.expires_at, lang))
              : copy.noExpiry}</p>
            <p>{receipt.email_sent ? copy.sentHint.replace('{email}', receipt.email) : copy.mailFailed}</p>
            <p>{copy.instructions} <a href={'tel:' + receipt.payment_phone.replaceAll(' ', '')}>{receipt.payment_phone}</a>.</p>
            <div className="grid justify-items-start gap-2">
              <p>{copy.proof}</p>
              {receipt.payment_email && (
                <a href={'mailto:' + receipt.payment_email + '?subject=' + encodeURIComponent(receipt.code)}>{receipt.payment_email}</a>
              )}
              <WhatsAppLink code={receipt.code} />
            </div>
            <button type="button" className="rental-primary" onClick={() => dialogRef.current?.close()}>{copy.done}</button>
          </div>
        ) : (
          <div className="rental-flow">
            <div className="rental-step-panel">
              {step === 'dates' && (
                <>
                  <StayCalendar key={refresh} dates={dates} onChange={changeDates} lang={lang} serviceId={accommodation.id}
                    onCheckFailed={setCalendarOffline} onRetry={() => setRefresh(value => value + 1)} />
                  {!calendarOffline && <div className="rental-guest-row">
                    <label htmlFor={id + '-guests'}>
                      <Users size={20} aria-hidden="true" />
                      <span>{t('res_guests', lang)} <small>{copy.capacity} {maxGuests}</small></span>
                    </label>
                    <input id={id + '-guests'} type="number" min={1} max={maxGuests} step={1}
                      value={guests}
                      onChange={(event) => setGuests(event.target.value)}
                      aria-invalid={!validGuests || undefined}
                      aria-describedby={!validGuests ? id + '-guest-error' : undefined} />
                  </div>}
                  {!calendarOffline && !validGuests && <p id={id + '-guest-error'} className="rental-error">{copy.guestsError}</p>}
                  {feedback === 'conflict' && <p role="alert" className="rental-error">{copy.conflict}</p>}
                </>
              )}

              {step === 'contact' && (
                <form id={id + '-contact'} onSubmit={handleSubmit(submit)} noValidate className="rental-contact-form">
                  <p className="rental-caption">
                    <strong>{quote?.policy?.hold_hours
                      ? copy.hold.replace('{hours}', formatHours(quote.policy.hold_hours, lang))
                      : copy.noExpiry}</strong>{' '}{copy.contactHint}
                  </p>
                  <div className="rental-contact-fields">
                    {contactFields.map(({ name, label, type, autoComplete, error }) => (
                      <div key={name} className="rental-field">
                        <label htmlFor={id + name}>{label}</label>
                        <input id={id + name} type={type} autoComplete={autoComplete} required
                          aria-invalid={Boolean(errors[name]) || undefined}
                          aria-describedby={errors[name] ? id + name + '-error' : undefined}
                          {...register(name)} />
                        {errors[name] && <p className="rental-error" id={id + name + '-error'}>{error}</p>}
                      </div>
                    ))}
                  </div>
                  <div className="rental-field">
                    <label htmlFor={id + '-notes'}>{t('res_notes', lang)}</label>
                    <textarea id={id + '-notes'} rows={3} placeholder={t('res_notes_placeholder', lang)}
                      aria-invalid={Boolean(errors.notes) || undefined}
                      aria-describedby={errors.notes ? id + '-notes-error' : undefined}
                      {...register('notes')} />
                    {errors.notes && <p className="rental-error" id={id + '-notes-error'}>{copy.notesError}</p>}
                  </div>
                  {feedback === 'sendError' && <p role="alert" className="rental-error">{copy.sendError}</p>}
                </form>
              )}
            </div>

            <aside className="rental-summary">
              <div className="rental-summary-place">
                {accommodation.images[0] && <img src={accommodation.images[0]} alt="" />}
                <div>
                  <p>Camping Arequita</p>
                  <h2>{accommodation.name}</h2>
                  <small>{price} {t('acc_per_night', lang)}</small>
                </div>
              </div>
              {(!calendarOffline || dates.start) && <dl className="rental-date-summary">
                {(['start', 'end'] as const).map((side) => (
                  <div key={side}>
                    <dt>{copy[side]}</dt>
                    <dd>{dates[side] ? formatDay(dates[side], lang, { day: 'numeric', month: 'short', year: 'numeric' }) : copy.choose}</dd>
                  </div>
                ))}
              </dl>}
              {!calendarOffline && nights > 0 && (
                <div className="rental-quote" role="status">
                  {!hasRange ? <p className="rental-error">{copy.invalidRange}</p>
                    : quote?.error ? <>
                      <p className="rental-error">{copy.connection}</p>
                      <button type="button" className="rental-text-button" onClick={() => setRefresh((count) => count + 1)}>{copy.retry}</button>
                    </>
                      : !rate ? <p>{copy.checking}</p>
                        : rate.available_units < 1 ? <p className="rental-error">{copy.unavailable}</p>
                          : <>
                            <p className="rental-availability"><CircleCheck size={16} aria-hidden="true" />{copy.ready}</p>
                            <p className="rental-quote-total"><span>{copy.estimate}</span>
                              <strong>{total}</strong></p>
                            <p>{nights} {nights === 1 ? copy.night : copy.nights} · {copy.included}</p>
                          </>}
                </div>
              )}
            </aside>
          </div>
        )}
      </div>

      {step !== 'sent' && !calendarOffline && (
        <footer className="rental-dialog-actions">
          {step === 'dates' ? (
            <>
              <button type="button" className="rental-text-button" disabled={!dates.start} onClick={() => changeDates(EMPTY_STAY)}>{copy.clear}</button>
              {total && <span className="rental-mobile-total"><small>{copy.estimate}</small><strong>{total}</strong></span>}
              <button type="button" className="rental-primary" disabled={!canContinue} onClick={() => setStep('contact')}>
                {copy.continue} <ArrowRight size={18} aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <button type="button" className="rental-text-button" disabled={isSubmitting} onClick={() => setStep('dates')}>
                <ArrowLeft size={18} aria-hidden="true" /> {copy.back}
              </button>
              <button type="submit" form={id + '-contact'} className="rental-primary" disabled={isSubmitting || !canContinue}>
                {isSubmitting ? t('loading', lang) : t('res_submit', lang)} <CalendarDays size={18} aria-hidden="true" />
              </button>
            </>
          )}
        </footer>
      )}
    </dialog>
  );
}
