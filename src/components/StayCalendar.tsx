import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { bookingWindowText, rentalCopy } from '../i18n/rental';
import { fetchBookingPolicy, watchAvailability, watchInventory, type BookingPolicy } from '../lib/campingApi';
import AvailabilityNotice from './AvailabilityNotice';
import {
  addDays, campingToday, countNights, EMPTY_STAY, formatDay, MAX_STAY_NIGHTS, monthStart, shiftMonth, weekday, type StayDates,
} from '../lib/rentalDates';
import type { Language } from '../stores/language';

type Props = {
  dates: StayDates;
  onChange: (dates: StayDates) => void;
  lang: Language;
  serviceId?: string;
  onCheckFailed?: (failed: boolean) => void;
  onReady?: (ready: boolean) => void;
  onRetry?: () => void;
};

const weekRows = [0, 1, 2, 3, 4, 5];
const weekdays = [0, 1, 2, 3, 4, 5, 6];

export default function StayCalendar({ dates, onChange, lang, serviceId, onCheckFailed, onReady, onRetry }: Props) {
  const copy = rentalCopy[lang];
  const [policy, setPolicy] = useState<BookingPolicy>();
  const today = policy?.today ?? campingToday();
  const lastCheckout = policy?.last_checkout;
  const [month, setMonth] = useState(() => monthStart(dates.start || today));
  const [focusDay, setFocusDay] = useState(() => dates.start || today);
  const [hoverDay, setHoverDay] = useState('');
  const [twoMonths, setTwoMonths] = useState(false);
  const [unitsByDay, setUnitsByDay] = useState<Record<string, number>>({});
  const [noBookableUnits, setNoBookableUnits] = useState(false);
  const [loadedWindow, setLoadedWindow] = useState('');
  const [failedWindow, setFailedWindow] = useState('');
  const grid = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef(false);
  const calendarId = useId();
  const nextMonth = shiftMonth(month, 1);
  const visibleMonths = twoMonths && (!lastCheckout || nextMonth < lastCheckout) ? [month, nextMonth] : [month];
  const endOfWindow = shiftMonth(month, visibleMonths.length);
  const choosingEnd = Boolean(dates.start && !dates.end);
  const browseStart = month < today ? today : month;
  const startOfQuery = choosingEnd && dates.start < browseStart ? dates.start : browseStart;
  const maximumEnd = addDays(startOfQuery, MAX_STAY_NIGHTS);
  const endOfQuery = endOfWindow > maximumEnd ? maximumEnd : endOfWindow;
  const windowKey = serviceId ? serviceId + '/' + startOfQuery + '/' + endOfQuery : 'search';
  const calendarLoading = loadedWindow !== windowKey && failedWindow !== windowKey;
  const calendarError = failedWindow === windowKey;
  const outside = Boolean(dates.start && (dates.start < today
    || (lastCheckout && (dates.start >= lastCheckout || dates.end > lastCheckout))));

  useEffect(() => {
    if (outside) onChange(EMPTY_STAY);
    if (month < monthStart(today) || (lastCheckout && month >= lastCheckout)) {
      setMonth(monthStart(today));
      setFocusDay(today);
    }
  }, [outside, onChange, month, today, lastCheckout]);

  useEffect(() => {
    onReady?.(!calendarLoading && !calendarError && !outside);
  }, [calendarLoading, calendarError, outside, onReady]);

  useEffect(() => {
    onCheckFailed?.(Boolean(calendarError));
  }, [calendarError, onCheckFailed]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 48rem)');
    const sync = () => setTwoMonths(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (serviceId) return;
    return watchInventory(fetchBookingPolicy, policy => {
      setPolicy(policy);
      setLoadedWindow('search');
      setFailedWindow('');
    }, () => setFailedWindow('search'), true);
  }, [serviceId]);

  useEffect(() => {
    if (!serviceId) return;
    return watchAvailability({ start: startOfQuery, end: endOfQuery }, { lang, serviceId }, ({ services: [service], policy }) => {
      setPolicy(policy);
      setUnitsByDay(Object.fromEntries(service.days.map((day) => [day.date, day.available_units])));
      setNoBookableUnits(service.bookable_units === 0);
      setLoadedWindow(windowKey);
      setFailedWindow('');
    }, () => setFailedWindow(windowKey));
  }, [endOfQuery, lang, serviceId, startOfQuery, windowKey]);

  useEffect(() => {
    if (pendingFocus.current) {
      grid.current?.querySelector<HTMLButtonElement>('[data-day="' + focusDay + '"]')?.focus();
      pendingFocus.current = false;
    }
  }, [focusDay, month]);

  let latestCheckout = dates.start;
  if (serviceId && choosingEnd) {
    const limit = addDays(dates.start, MAX_STAY_NIGHTS);
    while (latestCheckout < limit && unitsByDay[latestCheckout] > 0) {
      latestCheckout = addDays(latestCheckout, 1);
    }
  }

  function available(day: string) {
    if (day < today || calendarLoading || calendarError) return false;
    if (lastCheckout && (day > lastCheckout || (day === lastCheckout && !choosingEnd))) return false;
    if (choosingEnd && day > dates.start) {
      return serviceId ? day <= latestCheckout : countNights(dates.start, day) <= MAX_STAY_NIGHTS;
    }
    return !serviceId || unitsByDay[day] > 0;
  }

  function moveFocus(day: string) {
    if (day < today) day = today;
    if (lastCheckout && day > lastCheckout) day = lastCheckout;
    if (day === focusDay) return;
    const night = day === lastCheckout ? addDays(day, -1) : day;
    if (night < month || night >= endOfWindow) setMonth(monthStart(night));
    pendingFocus.current = true;
    setFocusDay(day);
  }

  function handleDayKey(event: KeyboardEvent<HTMLButtonElement>, day: string) {
    let target: string;
    switch (event.key) {
      case 'ArrowLeft': target = addDays(day, -1); break;
      case 'ArrowRight': target = addDays(day, 1); break;
      case 'ArrowUp': target = addDays(day, -7); break;
      case 'ArrowDown': target = addDays(day, 7); break;
      case 'Home': target = addDays(day, -weekday(day)); break;
      case 'End': target = addDays(day, 6 - weekday(day)); break;
      case 'PageUp': target = shiftMonth(day, event.shiftKey ? -12 : -1); break;
      case 'PageDown': target = shiftMonth(day, event.shiftKey ? 12 : 1); break;
      default: return;
    }
    event.preventDefault();
    moveFocus(target);
  }

  function changeMonth(offset: number) {
    const next = shiftMonth(month, offset);
    if (lastCheckout && next >= lastCheckout) return;
    setMonth(next);
    setFocusDay(next < today ? today : next);
  }

  function chooseDay(day: string) {
    if (!available(day)) return;
    setFocusDay(day);
    setHoverDay('');
    onChange(choosingEnd && day > dates.start ? { ...dates, end: day } : { start: day, end: '' });
  }

  if (calendarError && onRetry) return <AvailabilityNotice lang={lang} onRetry={onRetry} />;

  const status = calendarLoading ? copy.checking : noBookableUnits ? copy.noneEnabled
    : dates.end ? copy.selected : choosingEnd ? copy.pickEnd : copy.pickStart;

  return (
    <div className="rental-calendar" ref={grid} onPointerLeave={() => setHoverDay('')}>
      <div className="rental-calendar-nav">
        <p role="status" className="rental-caption">{status}</p>
        <div className="rental-calendar-arrows">
          <button type="button" className="rental-icon-button" aria-label={copy.previousMonth}
            disabled={month <= monthStart(today)} onClick={() => changeMonth(-1)}>
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button type="button" className="rental-icon-button" aria-label={copy.nextMonth}
            disabled={calendarLoading || Boolean(lastCheckout && endOfWindow >= lastCheckout)} onClick={() => changeMonth(1)}>
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
      {lastCheckout && <p role="status" className="rental-window">{bookingWindowText(lastCheckout, lang)}</p>}
      <div className="rental-months" data-columns={visibleMonths.length}>
        {visibleMonths.map((start) => {
          const monthEnd = shiftMonth(start, 1);
          const firstCell = addDays(start, -weekday(start));
          const labelId = calendarId + start;
          const inView = focusDay >= month && (focusDay < endOfWindow || (focusDay === lastCheckout && focusDay === endOfWindow));
          const activeTabDay = inView ? focusDay : month < today ? today : month;
          return (
            <div key={start}>
              <h2 id={labelId} className="rental-month-name" aria-live="polite">
                {formatDay(start, lang, { month: 'long', year: 'numeric' })}
              </h2>
              <table role="grid" aria-labelledby={labelId}>
                <thead>
                  <tr>
                    {weekdays.map((weekdayIndex) => {
                      const example = addDays('2026-11-23', weekdayIndex);
                      return (
                        <th key={weekdayIndex} scope="col" abbr={formatDay(example, lang, { weekday: 'long' })}>
                          {formatDay(example, lang, { weekday: 'short' }).replace(/\.$/, '')}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {weekRows.map((week) => (
                    <tr key={week}>
                      {weekdays.map((weekdayIndex) => {
                        const day = addDays(firstCell, week * 7 + weekdayIndex);
                        // El 1.º del mes cerrado completa la última semana solo como salida.
                        const checkoutOnly = day === lastCheckout && day === monthEnd;
                        if (day < start || (day >= monthEnd && !checkoutOnly)) return <td key={day} />;
                        const isStart = day === dates.start;
                        const isEnd = day === dates.end;
                        const selected = isStart || isEnd;
                        const rangeEnd = dates.end || hoverDay;
                        const isBetween = day > dates.start && day < rangeEnd;
                        const blocked = !available(day);
                        const soldOut = !checkoutOnly && !isEnd && unitsByDay[day] === 0 && blocked;
                        const dayLabel = formatDay(day, lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
                        const dateLabel = checkoutOnly ? dayLabel + ', ' + copy.checkoutOnly : isEnd ? dayLabel + ', ' + copy.end
                          : isStart ? dayLabel + ', ' + copy.start : soldOut ? dayLabel + ', ' + copy.occupied : dayLabel;
                        return (
                          <td key={day} aria-selected={selected} data-range={isStart ? 'start' : isEnd ? 'end' : isBetween ? 'mid' : undefined}
                            data-interval={Boolean(rangeEnd)}>
                            <button type="button" data-day={day} data-sold-out={soldOut || undefined}
                              tabIndex={day === activeTabDay ? 0 : -1}
                              aria-current={day === today ? 'date' : undefined}
                              aria-disabled={blocked || undefined}
                              aria-label={dateLabel}
                              onClick={() => chooseDay(day)}
                              onKeyDown={(event) => handleDayKey(event, day)}
                              onPointerEnter={(event) => {
                                if (event.pointerType === 'mouse' && choosingEnd) setHoverDay(!blocked && day > dates.start ? day : '');
                              }}
                            >
                              {checkoutOnly ? <span className="rental-checkout-only">1<small>{formatDay(day, lang, { month: 'short' })}</small></span> : Number(day.slice(-2))}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
      {serviceId && (
        <div className="rental-calendar-legend">
          <span><i aria-hidden="true" />{copy.available}</span>
          <span><i aria-hidden="true" />{copy.occupied}</span>
        </div>
      )}
      {!serviceId && dates.start && (
        <p className="rental-search-selection" aria-live="polite">
          {formatDay(dates.start, lang, { day: 'numeric', month: 'short', year: 'numeric' })}
          {dates.end && ' – ' + formatDay(dates.end, lang, { day: 'numeric', month: 'short', year: 'numeric' })}
        </p>
      )}
    </div>
  );
}
