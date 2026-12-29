import axios from 'axios';
import type { Accommodation, Testimonial } from '../data/accommodations';
import type { Language } from '../stores/language';
import { addDays, campingToday, countNights, validDay, type StayDates } from './rentalDates';

// PUBLIC_API_URL is the canonical variable (e.g. https://api.campingarequita.uy/api).
// PUBLIC_API_BASE_URL is kept for backward compatibility.
// In production, set PUBLIC_API_URL as a build arg in Coolify/Docker.
export const API_BASE_URL = (
  import.meta.env.PUBLIC_API_URL ||
  import.meta.env.PUBLIC_API_BASE_URL ||
  'http://localhost:5000/api'
).replace(/\/+$/, '');

const api = axios.create({
  baseURL: API_BASE_URL,
});

function resolveImageUrl(source: string) {
  const pageUrl = typeof window === 'undefined' ? undefined : window.location.href;
  if (source.startsWith('/') && URL.canParse(API_BASE_URL, pageUrl)) {
    return new URL(source, new URL(API_BASE_URL, pageUrl)).href;
  }
  return source;
}

export interface NewsOperation {
  insert: string;
  attributes?: {
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    link?: string;
    header?: 2 | 3;
    blockquote?: boolean;
    list?: 'bullet' | 'ordered';
  };
}

export interface CampingNews {
  title: string;
  desktop_url: string;
  mobile_url: string;
  content?: NewsOperation[];
  published_at?: string;
}

export async function fetchNews(article: boolean, signal: AbortSignal): Promise<CampingNews | null> {
  const { data } = await api.get<CampingNews | null>(article ? '/public/news' : '/public/news/banner', {
    signal, timeout: 10000,
  });
  if (!data) return null;
  if (!data.title || !data.desktop_url || !data.mobile_url ||
    (article && (!data.published_at || !Array.isArray(data.content)))) {
    throw new Error('Novedad incompleta');
  }
  return { ...data, desktop_url: resolveImageUrl(data.desktop_url), mobile_url: resolveImageUrl(data.mobile_url) };
}

export const fetchHeroImages = async (): Promise<string[]> => {
  try {
    const response = await api.get<string[]>('/public/hero-images');
    return Array.isArray(response.data)
      ? response.data.filter((source) => typeof source === 'string' && source.length > 0).map(resolveImageUrl)
      : [];
  } catch (error) {
    console.error('Error fetching hero images:', error);
    return [];
  }
};

export const fetchServices = async (lang: string = 'es', query: string = '', type: string = 'all', signal?: AbortSignal): Promise<Accommodation[]> => {
  const response = await api.get<Accommodation[]>('/public/services', {
    params: { lang, q: query, type },
    timeout: 12000,
    signal,
  });
  if (!Array.isArray(response.data)) throw new Error('Catálogo inválido');
  return response.data.map((service) => ({
    ...service,
    images: (service.images ?? []).map(resolveImageUrl),
  }));
};

export const fetchFeaturedServices = async (lang: string = 'es', signal?: AbortSignal): Promise<Accommodation[]> => {
  const services = await fetchServices(lang, '', 'all', signal);
  const featured = services.filter(s => s.featured);
  // Si no hay destacados, mostrar los primeros 3 para que la sección no quede vacía
  return featured.length > 0 ? featured : services.slice(0, 3);
};

export interface TestimonialsResponse {
  testimonials: Testimonial[];
  total: number;
  pages: number;
  current_page: number;
}

export const fetchTestimonials = async (
  lang: string = 'es', 
  serviceId?: string | number, 
  page: number = 1, 
  perPage: number = 8
): Promise<TestimonialsResponse> => {
  try {
    const response = await api.get('/public/testimonios', {
      params: { lang, service_id: serviceId, page, per_page: perPage },
    });
    
    const rawData = response.data.testimonials || response.data.reviews || [];
    
    // Map backend fields to frontend interface
    const mapped = rawData.map((item: any) => ({
      id: item.id.toString(),
      author: item.author_name,
      avatar: item.image_url,
      date: item.created_at,
      message: item.message,
      accommodation: item.service_name
    }));

    return {
      testimonials: mapped,
      total: response.data.total || mapped.length,
      pages: response.data.pages || 1,
      current_page: response.data.current_page || 1
    };
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return {
      testimonials: [],
      total: 0,
      pages: 1,
      current_page: 1
    };
  }
};

export interface ServiceAvailability {
  service_id: number;
  capacity: number;
  total_units: number;
  bookable_units: number;
  available_units: number;
  price: number;
  currency: string;
  days: { date: string; available_units: number }[];
}

export interface BookingPolicy {
  today: string;
  last_checkout: string | null;
  hold_hours: number | null;
  version?: number;
}

interface Availability {
  services: ServiceAvailability[];
  policy: BookingPolicy;
}

function checkedPolicy(policy: BookingPolicy) {
  if (!policy || !validDay(policy.today)
    || (policy.last_checkout !== null && (!validDay(policy.last_checkout) || policy.last_checkout <= policy.today))
    || (policy.hold_hours !== null && (!Number.isInteger(policy.hold_hours) || policy.hold_hours < 1))
    || policy.version === undefined || !Number.isInteger(policy.version) || policy.version < 0) {
    throw new Error('Plazos de reserva inválidos');
  }
  return policy;
}

export async function fetchBookingPolicy(signal: AbortSignal): Promise<BookingPolicy> {
  try {
    const { data } = await api.get<BookingPolicy>('/public/booking-policy', { signal, timeout: 12000 });
    return checkedPolicy(data);
  } catch (error) {
    // Un backend anterior al despliegue de plazos solo tiene la ruta de disponibilidad.
    if (!axios.isAxiosError(error) || error.response?.status !== 404) throw error;
    const start = campingToday();
    return (await fetchAvailability({ start, end: addDays(start, 1) }, { lang: 'es', signal })).policy;
  }
}

export async function fetchAvailability(dates: StayDates, options: {
  lang: Language;
  serviceId?: string;
  signal?: AbortSignal;
}) {
  const { lang, serviceId, signal } = options;
  const { data } = await api.get<Availability & { start_date: string; end_date: string }>('/public/availability', {
    params: { start_date: dates.start, end_date: dates.end, service_id: serviceId, lang },
    signal, timeout: 12000,
  });
  // Un error de versión, de proxy o una respuesta incompleta no indican que se agotaron los cupos.
  const nights = countNights(dates.start, dates.end);
  const validUnits = (n: number) => Number.isInteger(n) && n >= 0;
  if (data?.start_date !== dates.start || data.end_date !== dates.end || !Array.isArray(data.services)
    || (serviceId != null && (data.services.length !== 1 || String(data.services[0]?.service_id) !== String(serviceId)))
    || data.services.some(service =>
      !Number.isInteger(service.service_id) || !validUnits(service.bookable_units)
      || !validUnits(service.available_units) || !Array.isArray(service.days) || service.days.length !== nights
      || service.days.some((day, i) => day.date !== addDays(dates.start, i)
        || !validUnits(day.available_units) || day.available_units > service.bookable_units)
      || Math.min(...service.days.map(day => day.available_units)) !== service.available_units)) {
    throw new Error('Respuesta de disponibilidad inválida');
  }
  // Mientras se actualiza el backend anterior, la respuesta aún no incluye plazos.
  const policy: BookingPolicy = data.policy === undefined
    ? { today: campingToday(), last_checkout: null, hold_hours: 24 } : checkedPolicy(data.policy);
  return { services: data.services, policy };
}

interface PreReservationRequest {
  request_id?: string;
  expected_rate?: number;
  expected_currency?: string;
  expected_policy_version?: number;
  service_id: number;
  full_name: string;
  email: string;
  phone: string;
  guests: number;
  check_in: string;
  check_out: string;
  notes?: string;
  lang: Language;
}

export const isReservationConflict = (error: unknown) =>
  axios.isAxiosError(error) && error.response?.status === 409;

export interface BookingReceipt {
  estimated_total: number;
  currency: string;
  code: string;
  expires_at: string | null;
  hold_hours?: number | null;
  email_sent: boolean;
  payment_phone: string;
  payment_email: string | null;
}

export const createPreReservation = async (data: PreReservationRequest) => {
  const response = await api.post<BookingReceipt>('/public/pre-reservations', data, { timeout: 30000 });
  return response.data;
};

// Mantener la búsqueda y los calendarios abiertos al día, incluso al volver de otra pestaña.
export function watchAvailability(
  dates: StayDates,
  options: { lang: Language; serviceId?: string },
  onResult: (results: Availability) => void,
  onError: () => void,
) {
  return watchInventory(
    signal => fetchAvailability(dates, { ...options, signal }), onResult, onError, options.serviceId != null,
  );
}

export function watchInventory<T>(
  load: (signal: AbortSignal) => Promise<T>,
  onResult: (result: T) => void,
  onError: () => void,
  insideDialog = false,
) {
  let active: AbortController | undefined;
  // No desmontar la tarjeta que contiene el formulario o el comprobante de una reserva.
  const paused = () => !insideDialog && document.querySelector('dialog.rental-dialog[open]');
  function refresh() {
    if (document.hidden || paused()) return;
    active?.abort();
    const controller = new AbortController();
    active = controller;
    void load(controller.signal)
      .then(results => { if (!controller.signal.aborted && !paused()) onResult(results); })
      .catch(() => { if (!controller.signal.aborted && !paused()) onError(); });
  }
  refresh();
  const timer = window.setInterval(refresh, 30000);
  document.addEventListener('visibilitychange', refresh);
  document.addEventListener('close', refresh, true);
  window.addEventListener('pageshow', refresh);
  return () => {
    active?.abort();
    window.clearInterval(timer);
    document.removeEventListener('visibilitychange', refresh);
    document.removeEventListener('close', refresh, true);
    window.removeEventListener('pageshow', refresh);
  };
}

export const createSuggestion = async (data: any) => {
  const response = await api.post('/public/suggestions', data);
  return response.data;
};

// -------------------------------------------------------
// Aliases semánticos para uso interno y legibilidad
// Las fotos locales se resuelven en el origen de la API.
// Las URLs completas de MinIO se usan tal como las devuelve el backend.
// -------------------------------------------------------

/** Imágenes públicas del carrusel de portada. */
export const getHeroImages = fetchHeroImages;

/** Servicios de tipo cabaña. */
export const getCabins = (lang: string = 'es') =>
  fetchServices(lang, '', 'cabin');

/** Servicios de tipo parcela/camping. */
export const getParcels = (lang: string = 'es') =>
  fetchServices(lang, '', 'camping');

