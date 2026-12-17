import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { rentalCopy } from '../i18n/rental';
import { t } from '../i18n/translations';
import { watchAvailability } from '../lib/campingApi';
import {
  addDays, campingToday, countNights, formatDay, MAX_STAY_NIGHTS, monthStart, shiftMonth, weekday, type StayDates,
} from '../lib/rentalDates';
import type { Language } from '../stores/language';

type Props = {
  dates: StayDates;
  onChange: (dates: StayDates) => void;
  lang: Language;
  serviceId?: string;
};

const weekRows = [0, 1, 2, 3, 4, 5];
const weekdays = [0, 1, 2, 3, 4, 5, 6];

export default function StayCalendar({ dates, onChange, lang, serviceId }: Props) {
  const copy = rentalCopy[lang];
  const [today] = useState(campingToday);
  const [month, setMonth] = useState(() => monthStart(dates.start || today));
  const [focusDay, setFocusDay] = useState(() => dates.start || today);
  const [hoverDay, setHoverDay] = useState('');
  const [twoMonths, setTwoMonths] = useState(false);
  const [unitsByDay, setUnitsByDay] = useState<Record<string, number>>({});
  const [noBookableUnits, setNoBookableUnits] = useState(false);
  const [loadedWindow, setLoadedWindow] = useState('');
  const [failedWindow, setFailedWindow] = useState('');
  const [retry, setRetry] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef(false);
  const calendarId = useId();
  const visibleMonths = twoMonths ? [month, shiftMonth(month, 1)] : [month];
  const endOfWindow = shiftMonth(month, twoMonths ? 2 : 1);
  const choosingEnd = Boolean(dates.start && !dates.end);
  const browseStart = month < today ? today : month;
  const startOfQuery = choosingEnd && dates.start < browseStart ? dates.start : browseStart;
  const maximumEnd = addDays(startOfQuery, MAX_STAY_NIGHTS);
  const endOfQuery = endOfWindow > maximumEnd ? maximumEnd : endOfWindow;
  const windowKey = startOfQuery + '/' + endOfQuery;
  const calendarLoading = serviceId && loadedWindow !== windowKey && failedWindow !== windowKey;
  const calendarError = serviceId && failedWindow === windowKey;

  useEffect(() => {
    const media = window.matchMedia('(min-width: 48rem)');
    const sync = () => setTwoMonths(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!serviceId) return;
    return watchAvailability({ start: startOfQuery, end: endOfQuery }, { lang, serviceId }, ([service]) => {
      if (!service) {
        setFailedWindow(windowKey);
        return;
      }
      setUnitsByDay((previous) => ({
        ...previous,
        ...Object.fromEntries(service.days.map((day) => [day.date, day.available_units])),
      }));
      setLoadedWindow(windowKey);
      setFailedWindow('');
      setNoBookableUnits(service.bookable_units === 0);
    }, () => setFailedWindow(windowKey));
  }, [endOfQuery, lang, retry, serviceId, startOfQuery, windowKey]);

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
    if (day < today) return false;
    if (choosingEnd && day > dates.start) {
      return serviceId ? day <= latestCheckout : countNights(dates.start, day) <= MAX_STAY_NIGHTS;
    }
    return !serviceId || unitsByDay[day] > 0;
  }

  function moveFocus(day: string) {
    if (day < today) day = today;
    if (day === focusDay) return;
    if (day < month || day >= endOfWindow) setMonth(monthStart(day));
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
    setMonth(next);
    setFocusDay(next < today ? today : next);
  }

  function chooseDay(day: string) {
    if (!available(day)) return;
    setFocusDay(day);
    setHoverDay('');
    onChange(choosingEnd && day > dates.start ? { ...dates, end: day } : { start: day, end: '' });
  }

  const status = calendarError ? copy.connection : calendarLoading ? copy.checking
    : noBookableUnits ? t('acc_no_vacancies', lang)
      : dates.end ? copy.selected : choosingEnd ? copy.pickEnd : copy.pickStart;

  return (
    <div className="rental-calendar" ref={grid} onPointerLeave={() => setHoverDay('')}>
      <div className="rental-calendar-nav">
        <p role="status" className="rental-caption">{status}</p>
        {calendarError && (
          <button type="button" className="rental-text-button" onClick={() => {
            setFailedWindow('');
            setRetry((attempt) => attempt + 1);
          }}>{copy.retry}</button>
        )}
        <div className="rental-calendar-arrows">
          <button type="button" className="rental-icon-button" aria-label={copy.previousMonth}
            disabled={month <= monthStart(today)} onClick={() => changeMonth(-1)}>
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button type="button" className="rental-icon-button" aria-label={copy.nextMonth} onClick={() => changeMonth(1)}>
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="rental-months" data-columns={visibleMonths.length}>
        {visibleMonths.map((start) => {
          const monthEnd = shiftMonth(start, 1);
          const firstCell = addDays(start, -weekday(start));
          const labelId = calendarId + start;
          const activeTabDay = focusDay >= month && focusDay < endOfWindow ? focusDay : month < today ? today : month;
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
                        if (day < start || day >= monthEnd) return <td key={day} />;
                        const isStart = day === dates.start;
                        const isEnd = day === dates.end;
                        const selected = isStart || isEnd;
                        const rangeEnd = dates.end || hoverDay;
                        const isBetween = day > dates.start && day < rangeEnd;
                        const blocked = !available(day);
                        const soldOut = !isEnd && unitsByDay[day] === 0 && blocked;
                        const dayLabel = formatDay(day, lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
                        const dateLabel = isEnd ? dayLabel + ', ' + copy.end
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
                              {Number(day.slice(-2))}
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
