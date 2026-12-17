import type { Language } from '../stores/language';

type TranslationKeys = {
  // Navbar
  nav_home: string;
  nav_accommodations: string;
  nav_services: string;
  nav_reviews: string;
  nav_contact: string;
  nav_primary: string;
  nav_skip: string;
  nav_search: string;
  nav_language: string;
  nav_menu: string;
  nav_theme_dark: string;
  nav_theme_light: string;
  nav_search_placeholder: string;
  nav_guide: string;
  hero_guide_cta: string;

  // Hero
  hero_title: string;
  hero_subtitle: string;
  hero_cta: string;
  hero_secondary_cta: string;
  hero_image_controls: string;
  hero_pause_images: string;
  hero_play_images: string;
  hero_show_image: string;

  // Accommodations
  acc_title: string;
  acc_subtitle: string;
  acc_cabins: string;
  acc_motorhome: string;
  acc_camping: string;
  acc_per_night: string;
  acc_available: string;
  acc_persons: string;
  acc_book_now: string;
  acc_view_all: string;
  acc_promo: string;
  acc_from: string;
  acc_amenities: string;
  acc_description: string;
  acc_close: string;
  acc_prev_photo: string;
  acc_next_photo: string;
  acc_full_photo: string;
  acc_favorite: string;
  acc_view_details: string;
  acc_no_vacancies: string;
  acc_filters: string;
  acc_type: string;
  acc_price_range: string;
  acc_all_types: string;
  acc_sort_by: string;
  acc_sort_price_low: string;
  acc_sort_price_high: string;
  acc_results: string;
  acc_no_results: string;

  // Services
  svc_title: string;
  svc_subtitle: string;
  svc_pool_open: string;
  svc_pool_open_desc: string;
  svc_pool_covered: string;
  svc_pool_covered_desc: string;
  svc_playground: string;
  svc_playground_desc: string;
  svc_electricity: string;
  svc_electricity_desc: string;
  svc_parks: string;
  svc_parks_desc: string;
  svc_bbq: string;
  svc_bbq_desc: string;
  svc_wifi: string;
  svc_wifi_desc: string;
  svc_parking: string;
  svc_parking_desc: string;

  // Reviews
  rev_title: string;
  rev_subtitle: string;
  rev_total: string;

  // Suggestions
  sug_title: string;
  sug_subtitle: string;
  sug_name: string;
  sug_email: string;
  sug_confirm_email: string;
  sug_category: string;
  sug_cat_general: string;
  sug_cat_services: string;
  sug_cat_facilities: string;
  sug_cat_activities: string;
  sug_message: string;
  sug_submit: string;
  sug_success: string;

  // Footer
  footer_desc: string;
  footer_links: string;
  footer_contact: string;
  footer_rights: string;
  footer_managed: string;

  // Search
  search_title: string;
  search_results_for: string;
  search_clear: string;

  // Reservations
  res_from: string;
  res_to: string;
  res_guests: string;
  res_submit: string;
  res_full_name: string;
  res_phone: string;
  res_email: string;
  res_confirm_email: string;
  res_notes: string;
  res_notes_placeholder: string;

  // Sentí Lavalleja (Landing Page)
  sl_seo_title: string;
  sl_seo_desc: string;
  sl_hero_badge: string;
  sl_hero_title_1: string;
  sl_hero_title_2: string;
  sl_hero_tagline: string;
  sl_hero_p1: string;
  sl_hero_cta_book: string;
  sl_hero_cta_explore: string;
  sl_exp1_badge: string;
  sl_exp1_title: string;
  sl_exp1_p1: string;
  sl_exp1_p2: string;
  sl_exp1_li1: string;
  sl_exp1_li2: string;
  sl_exp1_li3: string;
  sl_exp1_li4: string;
  sl_exp1_cta: string;
  sl_exp1_geopark: string;
  sl_exp2_badge: string;
  sl_exp2_title: string;
  sl_exp2_p1: string;
  sl_exp2_li1: string;
  sl_exp2_li2: string;
  sl_exp2_li3: string;
  sl_exp2_li4: string;
  sl_exp2_cta: string;
  sl_exp3_badge: string;
  sl_exp3_title: string;
  sl_exp3_p1: string;
  sl_exp3_card1: string;
  sl_exp3_card2: string;
  sl_exp3_card3: string;
  sl_exp3_card4: string;
  sl_exp4_badge: string;
  sl_exp4_title: string;
  sl_exp4_p1: string;
  sl_footer_title_1: string;
  sl_footer_title_2: string;
  sl_footer_p1: string;
  sl_footer_location: string;
  sl_footer_cta: string;
  sl_alt_hero: string;
  sl_alt_hiking: string;
  sl_alt_river: string;
  sl_alt_camping: string;
  sl_alt_cabin: string;
  sl_alt_pool: string;
  sl_alt_motorhome: string;
  sl_alt_forest: string;

  // Common
  loading: string;
  error: string;
};

const translations: Record<Language, TranslationKeys> = {
  es: {
    nav_home: 'Inicio',
    nav_accommodations: 'Alojamientos',
    nav_services: 'Servicios',
    nav_reviews: 'Opiniones',
    nav_contact: 'Contacto',
    nav_primary: 'Navegación principal',
    nav_skip: 'Ir al contenido',
    nav_search: 'Buscar alojamientos',
    nav_language: 'Idioma',
    nav_menu: 'Menú',
    nav_theme_dark: 'Activar tema oscuro',
    nav_theme_light: 'Activar tema claro',
    nav_search_placeholder: 'Buscar cabañas, parcelas...',
    nav_guide: 'Guía del Entorno',
    hero_guide_cta: 'Conocé el Arequita',

    hero_title: 'Descubre la magia del Camping Arequita',
    hero_subtitle: 'Un paraíso natural en el corazón de Lavalleja. Cabañas premium, parcelas equipadas y experiencias únicas rodeados de la belleza de las sierras uruguayas.',
    hero_cta: 'Explorar Alojamientos',
    hero_secondary_cta: 'Ver Servicios',
    hero_image_controls: 'Imágenes del camping',
    hero_pause_images: 'Pausar las imágenes',
    hero_play_images: 'Reproducir las imágenes',
    hero_show_image: 'Mostrar imagen',

    acc_title: 'Nuestros Alojamientos',
    acc_subtitle: 'Encuentra el espacio perfecto para tu estadía en plena naturaleza',
    acc_cabins: 'Cabañas',
    acc_motorhome: 'Motorhome',
    acc_camping: 'Parcelas',
    acc_per_night: '/noche',
    acc_available: 'disponibles',
    acc_persons: 'personas',
    acc_book_now: 'Reservar Ahora',
    acc_view_all: 'Ver todos los alojamientos',
    acc_promo: '¡Oferta!',
    acc_from: 'Desde',
    acc_amenities: 'Comodidades',
    acc_description: 'Descripción',
    acc_close: 'Cerrar',
    acc_prev_photo: 'Foto anterior',
    acc_next_photo: 'Foto siguiente',
    acc_full_photo: 'Ver foto completa',
    acc_favorite: 'Favorito',
    acc_view_details: 'Ver detalles',
    acc_no_vacancies: 'En este momento no tenemos vacantes disponibles. Nuestro sistema es on demand: solo podés reservar cuando hay lugares libres. ¡Volvé pronto y animate a asegurar tu lugar!',
    acc_filters: 'Filtros',
    acc_type: 'Tipo',
    acc_price_range: 'Rango de precio',
    acc_all_types: 'Todos',
    acc_sort_by: 'Ordenar por',
    acc_sort_price_low: 'Menor precio',
    acc_sort_price_high: 'Mayor precio',
    acc_results: 'resultados',
    acc_no_results: 'No se encontraron resultados',

    svc_title: 'Servicios & Actividades',
    svc_subtitle: 'Todo lo que necesitas para una estadía inolvidable',
    svc_pool_open: 'Piscina al Aire Libre',
    svc_pool_open_desc: 'Refrescate en nuestra amplia piscina al aire libre rodeada de naturaleza.',
    svc_pool_covered: 'Piscina Techada',
    svc_pool_covered_desc: 'Disfruta de la piscina climatizada cubierta en cualquier época del año.',
    svc_playground: 'Juegos Infantiles',
    svc_playground_desc: 'Área de juegos segura y divertida para los más pequeños.',
    svc_electricity: 'Electricidad',
    svc_electricity_desc: 'Todas las parcelas cuentan con conexión eléctrica incluida.',
    svc_parks: 'Parques y Paseos',
    svc_parks_desc: 'Senderos naturales y paseos por las sierras de Lavalleja.',
    svc_bbq: 'Parrilleros',
    svc_bbq_desc: 'Parrilleros individuales en cada espacio para el clásico asado.',
    svc_wifi: 'Wi-Fi Gratuito',
    svc_wifi_desc: 'Conexión Wi-Fi disponible en todas las áreas comunes.',
    svc_parking: 'Estacionamiento',
    svc_parking_desc: 'Estacionamiento gratuito junto a tu alojamiento.',

    rev_title: 'Opiniones',
    rev_subtitle: 'Experiencias reales de quienes eligieron Camping Arequita',
    rev_total: 'testimonios',

    sug_title: 'Buzón de Sugerencias',
    sug_subtitle: 'Tu opinión nos ayuda a mejorar. Cuéntanos cómo podemos hacer tu experiencia aún mejor.',
    sug_name: 'Tu nombre',
    sug_email: 'Tu email',
    sug_confirm_email: 'Confirmar email',
    sug_category: 'Categoría',
    sug_cat_general: 'General',
    sug_cat_services: 'Servicios',
    sug_cat_facilities: 'Instalaciones',
    sug_cat_activities: 'Actividades',
    sug_message: 'Tu sugerencia',
    sug_submit: 'Enviar Sugerencia',
    sug_success: '¡Gracias por tu sugerencia! La revisaremos pronto.',

    footer_desc: 'Camping municipal administrado por la Intendencia de Lavalleja. Un espacio natural único en las sierras uruguayas.',
    footer_links: 'Enlaces',
    footer_contact: 'Contacto',
    footer_rights: 'Todos los derechos reservados.',
    footer_managed: 'Administrado por la Intendencia de Lavalleja',

    search_title: 'Buscar Alojamientos',
    search_results_for: 'Resultados para',
    search_clear: 'Borrar búsqueda',

    res_from: 'Desde',
    res_to: 'Hasta',
    res_guests: 'Huéspedes',
    res_submit: 'Enviar pre-reserva',
    res_full_name: 'Nombre Completo',
    res_phone: 'Teléfono',
    res_email: 'Email',
    res_confirm_email: 'Confirmar Email',
    res_notes: 'Notas (opcional)',
    res_notes_placeholder: 'Algún pedido o duda especial...',

    sl_seo_title: 'Sentí Lavalleja | Camping Arequita',
    sl_seo_desc: 'Descubrí el Cerro Arequita, la Laguna de los Cuervos y el Camping Municipal Arequita. Naturaleza volcánica, río, aventura y energía ancestral en el corazón de Uruguay.',
    sl_hero_badge: 'Portal de Turismo • Uruguay',
    sl_hero_title_1: 'Sentí',
    sl_hero_title_2: 'Lavalleja',
    sl_hero_tagline: 'Naturaleza volcánica. Agua que da vida. Energía ancestral.',
    sl_hero_p1: 'En el corazón del sur de América, a solo 10 km de Minas, el majestuoso Cerro Arequita se eleva como un gigante de granito volcánico. A sus pies, abrazado por el Río Santa Lucía, el Camping Arequita ofrece una experiencia que no se visita: se siente.',
    sl_hero_cta_book: 'Reservar ahora',
    sl_hero_cta_explore: 'Explorar experiencias',
    sl_exp1_badge: 'Experiencia 1',
    sl_exp1_title: 'Manantiales Serranos',
    sl_exp1_p1: 'Manantiales Serranos es una invitación a vivir Lavalleja desde sus sierras, sus aguas y su historia profunda. Un territorio único donde la naturaleza, la geología y la cultura local se transforman en una experiencia auténtica, serena y memorable.',
    sl_exp1_p2: 'Podés escuchar el agua abrirse paso entre vertientes y saltos, respirar aire puro entre monte nativo y, al caer la noche, dejarte envolver por el cielo estrellado serrano.',
    sl_exp1_li1: 'Contemplar paredones rocosos, valles y cerros antiguos del geoparque',
    sl_exp1_li2: 'Recorrer senderos, grutas, roquedales y caminos rurales',
    sl_exp1_li3: 'Explorar geositios con historias de millones de años',
    sl_exp1_li4: 'Vivir contemplación y astroturismo en la noche serrana',
    sl_exp1_cta: 'Explorar alojamientos',
    sl_exp1_geopark: 'Portal del Geoparque',
    sl_exp2_badge: 'Experiencia 2',
    sl_exp2_title: 'Agua que da Vida',
    sl_exp2_p1: 'En el entorno del Parque Nacional Arequita, la naturaleza y el turismo se encuentran en armonía. A lo largo de la ribera del Río Santa Lucía, cuya naciente se ubica en Cerro Pelado, se despliega un paisaje de enorme valor ambiental, escénico y cultural. Aquí nace el agua que abastece a más de la mitad de la población del Uruguay, convirtiendo a este territorio en un espacio tan vital como memorable. En la Laguna de los Cuervos, un ensanchamiento natural del río, el paisaje se vuelve espejo y el silencio serrano invita a bajar el ritmo. En sus alrededores, diversos emprendimientos privados de alojamiento, gastronomía y actividades recreativas enriquecen la experiencia, impulsando un turismo de naturaleza auténtico, sereno y cercano. Experiencias tentativas',
    sl_exp2_li1: 'Caminatas y senderismo de baja dificultad',
    sl_exp2_li2: 'Avistamiento de aves y observación de flora nativa',
    sl_exp2_li3: 'Picnic y descanso frente río',
    sl_exp2_li4: 'Fotografía de paisajes y atardeceres serranos',
    sl_exp2_cta: 'Descubrir más',
    sl_exp3_badge: 'Experiencia 3',
    sl_exp3_title: 'Naturaleza con Confort',
    sl_exp3_p1: 'Dormí rodeado de naturaleza sin renunciar a la comodidad contemporánea.',
    sl_exp3_card1: 'Parcelas con energía eléctrica y parrillero',
    sl_exp3_card2: 'Cabañas equipadas con aire y cocina',
    sl_exp3_card3: 'Piscinas abiertas y climatizada',
    sl_exp3_card4: 'Zona exclusiva para motorhomes',
    sl_exp4_badge: 'Experiencia 4',
    sl_exp4_title: 'Bosque y Silencio',
    sl_exp4_p1: 'Caminá entre ombúes de formas escultóricas. Escuchá el sonido del viento en los pastizales serranos. Aquí el tiempo no corre: se expande.',
    sl_footer_title_1: 'No es turismo.',
    sl_footer_title_2: 'Es transformación.',
    sl_footer_p1: 'Lavalleja no es un destino saturado. Es un secreto del sur del continente. El Camping Arequita es su puerta de entrada.',
    sl_footer_location: '10 KM DE MINAS • PIE DEL CERRO AREQUITA • RÍO SANTA LUCÍA',
    sl_footer_cta: 'Reservar tu experiencia',
    sl_alt_hero: 'Bosque y Cerro al amanecer',
    sl_alt_hiking: 'Aves sobre un cauce entre sierras',
    sl_alt_river: 'Dos visitantes en el río al pie de las sierras',
    sl_alt_camping: 'Parcelas de camping',
    sl_alt_cabin: 'Cabañas equipadas',
    sl_alt_pool: 'Piscinas',
    sl_alt_motorhome: 'Motorhomes',
    sl_alt_forest: 'Bosque y Silencio',

    loading: 'Cargando...',
    error: 'Ha ocurrido un error',
  },
  en: {
    nav_home: 'Home',
    nav_accommodations: 'Accommodations',
    nav_services: 'Services',
    nav_reviews: 'Testimonials',
    nav_contact: 'Contact',
    nav_primary: 'Main navigation',
    nav_skip: 'Skip to content',
    nav_search: 'Search accommodations',
    nav_language: 'Language',
    nav_menu: 'Menu',
    nav_theme_dark: 'Switch to dark theme',
    nav_theme_light: 'Switch to light theme',
    nav_search_placeholder: 'Search cabins, plots...',
    nav_guide: 'Area Guide',
    hero_guide_cta: 'Discover Arequita',

    hero_title: 'Discover the magic of Camping Arequita',
    hero_subtitle: 'A natural paradise in the heart of Lavalleja. Premium cabins, equipped plots, and unique experiences surrounded by the beauty of the Uruguayan sierras.',
    hero_cta: 'Explore Accommodations',
    hero_secondary_cta: 'View Services',
    hero_image_controls: 'Campsite images',
    hero_pause_images: 'Pause the images',
    hero_play_images: 'Play the images',
    hero_show_image: 'Show image',

    acc_title: 'Our Accommodations',
    acc_subtitle: 'Find the perfect space for your stay in the heart of nature',
    acc_cabins: 'Cabins',
    acc_motorhome: 'Motorhome',
    acc_camping: 'Camping Plots',
    acc_per_night: '/night',
    acc_available: 'available',
    acc_persons: 'persons',
    acc_book_now: 'Book Now',
    acc_view_all: 'View all accommodations',
    acc_promo: 'Deal!',
    acc_from: 'From',
    acc_amenities: 'Amenities',
    acc_description: 'Description',
    acc_close: 'Close',
    acc_prev_photo: 'Previous photo',
    acc_next_photo: 'Next photo',
    acc_full_photo: 'View full photo',
    acc_favorite: 'Favorite',
    acc_view_details: 'View details',
    acc_no_vacancies: 'No vacancies available at the moment. Our system is on demand: you can only book when spots are open. Check back soon and secure your place!',
    acc_filters: 'Filters',
    acc_type: 'Type',
    acc_price_range: 'Price range',
    acc_all_types: 'All',
    acc_sort_by: 'Sort by',
    acc_sort_price_low: 'Lowest price',
    acc_sort_price_high: 'Highest price',
    acc_results: 'results',
    acc_no_results: 'No results found',

    svc_title: 'Services & Activities',
    svc_subtitle: 'Everything you need for an unforgettable stay',
    svc_pool_open: 'Outdoor Pool',
    svc_pool_open_desc: 'Cool off in our spacious outdoor pool surrounded by nature.',
    svc_pool_covered: 'Indoor Pool',
    svc_pool_covered_desc: 'Enjoy the heated indoor pool any time of year.',
    svc_playground: 'Playground',
    svc_playground_desc: 'Safe and fun play area for the little ones.',
    svc_electricity: 'Electricity',
    svc_electricity_desc: 'All plots include electrical connection.',
    svc_parks: 'Parks & Trails',
    svc_parks_desc: 'Natural trails and walks through the sierras of Lavalleja.',
    svc_bbq: 'BBQ Grills',
    svc_bbq_desc: 'Individual BBQ grills at each space for the classic cookout.',
    svc_wifi: 'Free Wi-Fi',
    svc_wifi_desc: 'Wi-Fi connection available in all common areas.',
    svc_parking: 'Parking',
    svc_parking_desc: 'Free parking next to your accommodation.',

    rev_title: 'Opinions',
    rev_subtitle: 'Real experiences from those who chose Camping Arequita',
    rev_total: 'testimonials',

    sug_title: 'Suggestion Box',
    sug_subtitle: 'Your opinion helps us improve. Tell us how we can make your experience even better.',
    sug_name: 'Your name',
    sug_email: 'Your email',
    sug_confirm_email: 'Confirm email',
    sug_category: 'Category',
    sug_cat_general: 'General',
    sug_cat_services: 'Services',
    sug_cat_facilities: 'Facilities',
    sug_cat_activities: 'Activities',
    sug_message: 'Your suggestion',
    sug_submit: 'Send Suggestion',
    sug_success: 'Thank you for your suggestion! We will review it soon.',

    footer_desc: 'Municipal camping managed by the Intendencia de Lavalleja. A unique natural space in the Uruguayan sierras.',
    footer_links: 'Links',
    footer_contact: 'Contact',
    footer_rights: 'All rights reserved.',
    footer_managed: 'Managed by Intendencia de Lavalleja',

    search_title: 'Search Accommodations',
    search_results_for: 'Results for',
    search_clear: 'Clear search',

    res_from: 'From',
    res_to: 'To',
    res_guests: 'Guests',
    res_submit: 'Send pre-reservation',
    res_full_name: 'Full Name',
    res_phone: 'Phone',
    res_email: 'Email',
    res_confirm_email: 'Confirm Email',
    res_notes: 'Notes (optional)',
    res_notes_placeholder: 'Any special request...',

    sl_seo_title: 'Feel Lavalleja | Camping Arequita',
    sl_seo_desc: 'Discover Cerro Arequita, Laguna de los Cuervos and Camping Municipal Arequita. Volcanic nature, river, adventure and ancestral energy in the heart of Uruguay.',
    sl_hero_badge: 'Tourism Portal • Uruguay',
    sl_hero_title_1: 'Feel',
    sl_hero_title_2: 'Lavalleja',
    sl_hero_tagline: 'Volcanic nature. Water that gives life. Ancestral energy.',
    sl_hero_p1: 'In the heart of South America, just 10 km from Minas, the majestic Cerro Arequita rises like a giant of volcanic granite. At its feet, embraced by the Santa Lucía River, Camping Arequita offers an experience that is not visited: it is felt.',
    sl_hero_cta_book: 'Book now',
    sl_hero_cta_explore: 'Explore experiences',
    sl_exp1_badge: 'Experience 1',
    sl_exp1_title: 'Manantiales Serranos',
    sl_exp1_p1: 'Manantiales Serranos is an invitation to experience Lavalleja through its hills, waterways and deep history. It is a unique place where nature, geology and local culture offer an authentic, peaceful and memorable experience.',
    sl_exp1_p2: 'Listen to the water flowing through springs and waterfalls, breathe the fresh air in native woodland and take in a starry night in the hills.',
    sl_exp1_li1: 'Take in the cliffs, valleys and ancient hills of the geopark',
    sl_exp1_li2: 'Follow trails and country roads through caves and rocky terrain',
    sl_exp1_li3: 'Explore geosites with a history millions of years old',
    sl_exp1_li4: 'Go stargazing in the hills',
    sl_exp1_cta: 'Explore accommodations',
    sl_exp1_geopark: 'Geopark website',
    sl_exp2_badge: 'Experience 2',
    sl_exp2_title: 'Water that Gives Life',
    sl_exp2_p1: 'Nature and tourism come together around Arequita National Park. The Santa Lucía River rises at Cerro Pelado and flows through a landscape of environmental, scenic and cultural importance. Its waters supply more than half of Uruguay’s population. At Laguna de los Cuervos, a natural widening of the river, the still water reflects the hills and invites you to slow down. Local businesses offer accommodation, food and recreation nearby. Possible activities include:',
    sl_exp2_li1: 'Easy walks and hikes',
    sl_exp2_li2: 'Birdwatching and observing native plants',
    sl_exp2_li3: 'Picnics and time by the river',
    sl_exp2_li4: 'Photographing landscapes and sunsets in the hills',
    sl_exp2_cta: 'Discover more',
    sl_exp3_badge: 'Experience 3',
    sl_exp3_title: 'Nature with Comfort',
    sl_exp3_p1: 'Sleep surrounded by nature without giving up contemporary comfort.',
    sl_exp3_card1: 'Plots with electric power and grill',
    sl_exp3_card2: 'Cabins equipped with AC and kitchen',
    sl_exp3_card3: 'Open and heated pools',
    sl_exp3_card4: 'Exclusive area for motorhomes',
    sl_exp4_badge: 'Experience 4',
    sl_exp4_title: 'Forest and Silence',
    sl_exp4_p1: 'Walk among ombúes of sculptural shapes. Listen to the sound of the wind in the highland grasslands. Here time does not run: it expands.',
    sl_footer_title_1: "It's not tourism.",
    sl_footer_title_2: "It's transformation.",
    sl_footer_p1: 'Lavalleja is not a saturated destination. It is a secret of the south of the continent. Camping Arequita is its gateway.',
    sl_footer_location: '10 KM FROM MINAS • FOOT OF CERRO AREQUITA • SANTA LUCÍA RIVER',
    sl_footer_cta: 'Book your experience',
    sl_alt_hero: 'Forest and Hill at dawn',
    sl_alt_hiking: 'Birds flying over a stream between hills',
    sl_alt_river: 'Two visitors in the river at the foot of the hills',
    sl_alt_camping: 'Camping plots',
    sl_alt_cabin: 'Equipped cabins',
    sl_alt_pool: 'Swimming pools',
    sl_alt_motorhome: 'Motorhomes',
    sl_alt_forest: 'Forest and Silence',

    loading: 'Loading...',
    error: 'An error occurred',
  },
  pt: {
    nav_home: 'Início',
    nav_accommodations: 'Acomodações',
    nav_services: 'Serviços',
    nav_reviews: 'Depoimentos',
    nav_contact: 'Contato',
    nav_primary: 'Navegação principal',
    nav_skip: 'Pular para o conteúdo',
    nav_search: 'Buscar acomodações',
    nav_language: 'Idioma',
    nav_menu: 'Menu',
    nav_theme_dark: 'Ativar tema escuro',
    nav_theme_light: 'Ativar tema claro',
    nav_guide: 'Guia do Entorno',
    hero_guide_cta: 'Conheça o Arequita',
    nav_search_placeholder: 'Buscar cabanas, parcelas...',

    hero_title: 'Descubra a magia do Camping Arequita',
    hero_subtitle: 'Um paraíso natural no coração de Lavalleja. Cabanas premium, parcelas equipadas e experiências únicas cercadas pela beleza das serras uruguaias.',
    hero_cta: 'Explorar Acomodações',
    hero_secondary_cta: 'Ver Serviços',
    hero_image_controls: 'Imagens do camping',
    hero_pause_images: 'Pausar as imagens',
    hero_play_images: 'Reproduzir as imagens',
    hero_show_image: 'Mostrar imagem',

    acc_title: 'Nossas Acomodações',
    acc_subtitle: 'Encontre o espaço perfeito para sua estadia em plena natureza',
    acc_cabins: 'Cabanas',
    acc_motorhome: 'Motorhome',
    acc_camping: 'Parcelas',
    acc_per_night: '/noite',
    acc_available: 'disponíveis',
    acc_persons: 'pessoas',
    acc_book_now: 'Reservar Agora',
    acc_view_all: 'Ver todas as acomodações',
    acc_promo: 'Oferta!',
    acc_from: 'A partir de',
    acc_amenities: 'Comodidades',
    acc_description: 'Descrição',
    acc_close: 'Fechar',
    acc_prev_photo: 'Foto anterior',
    acc_next_photo: 'Próxima foto',
    acc_full_photo: 'Ver foto completa',
    acc_favorite: 'Favorito',
    acc_view_details: 'Ver detalhes',
    acc_no_vacancies: 'Não há vagas disponíveis no momento. Nosso sistema é on demand: só é possível reservar quando há lugares livres. Volte em breve e garanta o seu lugar!',
    acc_filters: 'Filtros',
    acc_type: 'Tipo',
    acc_price_range: 'Faixa de preço',
    acc_all_types: 'Todos',
    acc_sort_by: 'Ordenar por',
    acc_sort_price_low: 'Menor preço',
    acc_sort_price_high: 'Maior preço',
    acc_results: 'resultados',
    acc_no_results: 'Nenhum resultado encontrado',

    svc_title: 'Serviços & Atividades',
    svc_subtitle: 'Tudo o que você precisa para uma estadia inesquecível',
    svc_pool_open: 'Piscina ao Ar Livre',
    svc_pool_open_desc: 'Refresque-se em nossa ampla piscina ao ar livre cercada pela natureza.',
    svc_pool_covered: 'Piscina Coberta',
    svc_pool_covered_desc: 'Aproveite a piscina coberta aquecida em qualquer época do ano.',
    svc_playground: 'Playground',
    svc_playground_desc: 'Área de jogos segura e divertida para os pequenos.',
    svc_electricity: 'Eletricidade',
    svc_electricity_desc: 'Todas as parcelas incluem conexão elétrica.',
    svc_parks: 'Parques e Trilhas',
    svc_parks_desc: 'Trilhas naturais e passeios pelas serras de Lavalleja.',
    svc_bbq: 'Churrasqueiras',
    svc_bbq_desc: 'Churrasqueiras individuais em cada espaço para o clássico churrasco.',
    svc_wifi: 'Wi-Fi Gratuito',
    svc_wifi_desc: 'Conexão Wi-Fi disponível em todas as áreas comuns.',
    svc_parking: 'Estacionamento',
    svc_parking_desc: 'Estacionamento gratuito ao lado da sua acomodação.',

    rev_title: 'Opiniões',
    rev_subtitle: 'Experiências reais de quem escolheu o Camping Arequita',
    rev_total: 'depoimentos',

    sug_title: 'Caixa de Sugestões',
    sug_subtitle: 'Sua opinião nos ajuda a melhorar. Conte-nos como podemos tornar sua experiência ainda melhor.',
    sug_name: 'Seu nome',
    sug_email: 'Seu e-mail',
    sug_confirm_email: 'Confirmar e-mail',
    sug_category: 'Categoria',
    sug_cat_general: 'Geral',
    sug_cat_services: 'Serviços',
    sug_cat_facilities: 'Instalações',
    sug_cat_activities: 'Atividades',
    sug_message: 'Sua sugestão',
    sug_submit: 'Enviar Sugestão',
    sug_success: 'Obrigado pela sua sugestão! Vamos analisá-la em breve.',

    footer_desc: 'Camping municipal administrado pela Intendência de Lavalleja. Um espaço natural único nas serras uruguaias.',
    footer_links: 'Links',
    footer_contact: 'Contato',
    footer_rights: 'Todos os direitos reservados.',
    footer_managed: 'Administrado pela Intendência de Lavalleja',

    search_title: 'Buscar Acomodações',
    search_results_for: 'Resultados para',
    search_clear: 'Limpar busca',

    res_from: 'Desde',
    res_to: 'Até',
    res_guests: 'Hóspedes',
    res_submit: 'Enviar pré-reserva',
    res_full_name: 'Nome Completo',
    res_phone: 'Telefone',
    res_email: 'Email',
    res_confirm_email: 'Confirmar Email',
    res_notes: 'Notas (opcional)',
    res_notes_placeholder: 'Algum pedido especial...',

    sl_seo_title: 'Sinta Lavalleja | Camping Arequita',
    sl_seo_desc: 'Descubra o Cerro Arequita, a Laguna de los Cuervos e o Camping Municipal Arequita. Natureza vulcânica, rio, aventura e energia ancestral no coração do Uruguai.',
    sl_hero_badge: 'Portal de Turismo • Uruguai',
    sl_hero_title_1: 'Sinta',
    sl_hero_title_2: 'Lavalleja',
    sl_hero_tagline: 'Natureza vulcânica. Água que dá vida. Energia ancestral.',
    sl_hero_p1: 'No coração do sul da América, a apenas 10 km de Minas, o majestoso Cerro Arequita se eleva como um gigante de granito vulcânico. Aos seus pés, abraçado pelo Rio Santa Lucía, o Camping Arequita oferece uma experiência que não se visita: se sente.',
    sl_hero_cta_book: 'Reservar agora',
    sl_hero_cta_explore: 'Explorar experiências',
    sl_exp1_badge: 'Experiência 1',
    sl_exp1_title: 'Manantiales Serranos',
    sl_exp1_p1: 'Manantiales Serranos é um convite a conhecer Lavalleja por suas serras, águas e história. É um território único onde a natureza, a geologia e a cultura local proporcionam uma experiência autêntica, serena e memorável.',
    sl_exp1_p2: 'Escute a água correr entre nascentes e cachoeiras, respire o ar puro da mata nativa e, ao anoitecer, contemple o céu estrelado das serras.',
    sl_exp1_li1: 'Contemplar paredões rochosos, vales e morros antigos do geoparque',
    sl_exp1_li2: 'Percorrer trilhas, grutas, rochedos e estradas rurais',
    sl_exp1_li3: 'Explorar sítios geológicos com milhões de anos de história',
    sl_exp1_li4: 'Contemplar o céu e praticar astroturismo nas serras',
    sl_exp1_cta: 'Explorar acomodações',
    sl_exp1_geopark: 'Portal do Geoparque',
    sl_exp2_badge: 'Experiência 2',
    sl_exp2_title: 'Água que dá Vida',
    sl_exp2_p1: 'No entorno do Parque Nacional Arequita, natureza e turismo convivem em harmonia. O Rio Santa Lucía nasce no Cerro Pelado e atravessa uma paisagem de grande valor ambiental, cênico e cultural. Suas águas abastecem mais da metade da população do Uruguai. Na Laguna de los Cuervos, um alargamento natural do rio, as águas refletem as serras e a tranquilidade convida a desacelerar. Empreendimentos locais oferecem hospedagem, gastronomia e lazer nos arredores. Algumas atividades possíveis:',
    sl_exp2_li1: 'Caminhadas e trilhas de baixa dificuldade',
    sl_exp2_li2: 'Observação de aves e da flora nativa',
    sl_exp2_li3: 'Piquenique e descanso à beira do rio',
    sl_exp2_li4: 'Fotografia de paisagens e do pôr do sol nas serras',
    sl_exp2_cta: 'Descobrir mais',
    sl_exp3_badge: 'Experiência 3',
    sl_exp3_title: 'Natureza com Conforto',
    sl_exp3_p1: 'Durma cercado pela natureza sem abrir mão do conforto contemporâneo.',
    sl_exp3_card1: 'Parcelas com energia elétrica e churrasqueira',
    sl_exp3_card2: 'Cabanas equipadas com ar e cozinha',
    sl_exp3_card3: 'Piscinas abertas e climatizada',
    sl_exp3_card4: 'Zona exclusiva para motorhomes',
    sl_alt_hero: 'Bosque e Cerro ao amanhecer',
    sl_alt_hiking: 'Aves sobre um curso de água entre serras',
    sl_alt_river: 'Dois visitantes no rio ao pé das serras',
    sl_alt_camping: 'Parcelas de camping',
    sl_alt_cabin: 'Cabanas equipadas',
    sl_alt_pool: 'Piscinas',
    sl_alt_motorhome: 'Motorhomes',
    sl_alt_forest: 'Bosque e Silêncio',
    sl_exp4_badge: 'Experiência 4',
    sl_exp4_title: 'Bosque e Silêncio',
    sl_exp4_p1: 'Caminhe entre ombúes de formas escultóricas. Ouça o som do vento nas pastagens serranas. Aqui o tempo não corre: ele se expande.',
    sl_footer_title_1: 'Não é turismo.',
    sl_footer_title_2: 'É transformação.',
    sl_footer_p1: 'Lavalleja não é um destino saturado. É um segredo do sul do continente. O Camping Arequita é a sua porta de entrada.',
    sl_footer_location: '10 KM DE MINAS • PÉ DO CERRO AREQUITA • RIO SANTA LUCÍA',
    sl_footer_cta: 'Reservar sua experiência',

    loading: 'Carregando...',
    error: 'Ocorreu um erro',
  },
  zh: {
    nav_home: '首页',
    nav_accommodations: '住宿',
    nav_services: '服务',
    nav_reviews: '评价',
    nav_contact: '联系',
    nav_primary: '主导航',
    nav_skip: '跳转到正文',
    nav_search: '搜索住宿',
    nav_language: '语言',
    nav_menu: '菜单',
    nav_theme_dark: '切换到深色主题',
    nav_theme_light: '切换到浅色主题',
    nav_search_placeholder: '搜索木屋、营位...',
    nav_guide: '周边指南',
    hero_guide_cta: '探索阿雷基塔',

    hero_title: '发现阿雷基塔露营地的魅力',
    hero_subtitle: '拉瓦列哈中心的自然天堂。高品质木屋、配套营位与独特体验，环绕在乌拉圭山地的自然之美中。',
    hero_cta: '浏览住宿',
    hero_secondary_cta: '查看服务',
    hero_image_controls: '营地图片',
    hero_pause_images: '暂停播放图片',
    hero_play_images: '播放图片',
    hero_show_image: '显示图片',

    acc_title: '我们的住宿',
    acc_subtitle: '在自然之中找到最适合你停留的空间',
    acc_cabins: '木屋',
    acc_motorhome: '房车',
    acc_camping: '营位',
    acc_per_night: '/晚',
    acc_available: '可用',
    acc_persons: '人',
    acc_book_now: '立即预订',
    acc_view_all: '查看全部住宿',
    acc_promo: '优惠！',
    acc_from: '起价',
    acc_amenities: '设施',
    acc_description: '描述',
    acc_close: '关闭',
    acc_prev_photo: '上一张照片',
    acc_next_photo: '下一张照片',
    acc_full_photo: '查看完整照片',
    acc_favorite: '收藏',
    acc_view_details: '查看详情',
    acc_no_vacancies: '目前暂无可用空位。我们的系统按需开放预订：仅在有名额时才可预约。请稍后再来，抓住您的机会！',
    acc_filters: '筛选',
    acc_type: '类型',
    acc_price_range: '价格范围',
    acc_all_types: '全部',
    acc_sort_by: '排序方式',
    acc_sort_price_low: '价格从低到高',
    acc_sort_price_high: '价格从高到低',
    acc_results: '条结果',
    acc_no_results: '未找到结果',

    svc_title: '服务与活动',
    svc_subtitle: '你需要的一切，打造难忘旅程',
    svc_pool_open: '露天泳池',
    svc_pool_open_desc: '在自然环绕中畅享宽敞露天泳池。',
    svc_pool_covered: '室内泳池',
    svc_pool_covered_desc: '全年都可享受恒温室内泳池。',
    svc_playground: '儿童游乐区',
    svc_playground_desc: '为小朋友打造安全有趣的游乐空间。',
    svc_electricity: '电力供应',
    svc_electricity_desc: '所有营位均提供电力连接。',
    svc_parks: '公园与步道',
    svc_parks_desc: '探索拉瓦列哈山地自然步道与散步路线。',
    svc_bbq: '烧烤区',
    svc_bbq_desc: '每个区域都配有独立烧烤设施。',
    svc_wifi: '免费 Wi-Fi',
    svc_wifi_desc: '公共区域均提供无线网络。',
    svc_parking: '停车',
    svc_parking_desc: '住宿旁可免费停车。',

    rev_title: '评价',
    rev_subtitle: '选择阿雷基塔露营地游客的真实体验',
    rev_total: '条评价',

    sug_title: '建议箱',
    sug_subtitle: '你的意见帮助我们不断改进。告诉我们如何让你的体验更好。',
    sug_name: '你的姓名',
    sug_email: '你的邮箱',
    sug_confirm_email: '确认邮箱',
    sug_category: '类别',
    sug_cat_general: '通用',
    sug_cat_services: '服务',
    sug_cat_facilities: '设施',
    sug_cat_activities: '活动',
    sug_message: '你的建议',
    sug_submit: '提交建议',
    sug_success: '感谢你的建议！我们会尽快查看。',

    footer_desc: '由拉瓦列哈市政府管理的市政露营地。乌拉圭山地中的独特自然空间。',
    footer_links: '链接',
    footer_contact: '联系',
    footer_rights: '保留所有权利。',
    footer_managed: '由拉瓦列哈市政府管理',

    search_title: '搜索住宿',
    search_results_for: '搜索结果：',
    search_clear: '清除搜索',

    res_from: '从',
    res_to: '到',
    res_guests: '住客',
    res_submit: '提交预订申请',
    res_full_name: '姓名',
    res_phone: '电话',
    res_email: '邮箱',
    res_confirm_email: '确认邮箱',
    res_notes: '备注（可选）',
    res_notes_placeholder: '任何特殊需求...',

    sl_seo_title: '感受拉瓦列哈 | 阿雷基塔露营地',
    sl_seo_desc: '探索阿雷基塔山、乌鸦潟湖与阿雷基塔市政露营地。在乌拉圭中心体验火山自然、河流、冒险与古老能量。',
    sl_hero_badge: '旅游门户 • 乌拉圭',
    sl_hero_title_1: '感受',
    sl_hero_title_2: '拉瓦列哈',
    sl_hero_tagline: '火山自然，生命之水，古老能量。',
    sl_hero_p1: '在南美洲南部中心，距离米纳斯仅 10 公里，雄伟的阿雷基塔山如火山花岗岩巨人般耸立。山脚下被圣卢西亚河环抱的阿雷基塔露营地，带来一种“不是参观，而是感受”的体验。',
    sl_hero_cta_book: '立即预订',
    sl_hero_cta_explore: '探索体验',
    sl_exp1_badge: '体验 1',
    sl_exp1_title: 'Manantiales Serranos',
    sl_exp1_p1: 'Manantiales Serranos 邀请您通过山地、水域和悠久历史认识拉瓦列哈。这里的自然、地质和地方文化相融，带来真实、宁静而难忘的体验。',
    sl_exp1_p2: '聆听泉水和瀑布的声音，在原生林中呼吸清新的空气，夜幕降临时欣赏山间星空。',
    sl_exp1_li1: '欣赏地质公园的岩壁、山谷和古老丘陵',
    sl_exp1_li2: '探访步道、洞穴、岩地和乡间道路',
    sl_exp1_li3: '探索拥有数百万年历史的地质遗迹',
    sl_exp1_li4: '在山间静观星空',
    sl_exp1_cta: '浏览住宿',
    sl_exp1_geopark: '地质公园网站',
    sl_exp2_badge: '体验 2',
    sl_exp2_title: '生命之水',
    sl_exp2_p1: '阿雷基塔国家公园周围，自然与旅游和谐共存。圣卢西亚河发源于塞罗佩拉多，沿岸具有丰富的生态、景观和文化价值。河水为乌拉圭过半人口提供用水。乌鸦潟湖是河道自然变宽的地方，平静水面倒映群山，让人放慢脚步。附近的当地商家提供住宿、美食和休闲活动。可体验的活动包括：',
    sl_exp2_li1: '散步和低难度徒步',
    sl_exp2_li2: '观鸟和观察原生植物',
    sl_exp2_li3: '在河边野餐和休息',
    sl_exp2_li4: '拍摄山地风光和落日',
    sl_exp2_cta: '了解更多',
    sl_exp3_badge: '体验 3',
    sl_exp3_title: '自然与舒适',
    sl_exp3_p1: '被自然环绕入眠，同时保有现代舒适。',
    sl_exp3_card1: '配电与烧烤设施的营位',
    sl_exp3_card2: '配有空调与厨房的木屋',
    sl_exp3_card3: '室外与恒温泳池',
    sl_exp3_card4: '房车专属区域',
    sl_exp4_badge: '体验 4',
    sl_exp4_title: '森林与宁静',
    sl_exp4_p1: '漫步于雕塑般形态的翁布树之间，聆听山地草原中的风声。在这里，时间不是流逝，而是舒展开来。',
    sl_footer_title_1: '这不只是旅游。',
    sl_footer_title_2: '而是蜕变。',
    sl_footer_p1: '拉瓦列哈不是拥挤热门景点，而是南美南部的一处秘境。阿雷基塔露营地是进入它的大门。',
    sl_footer_location: '距米纳斯 10 公里 • 阿雷基塔山脚 • 圣卢西亚河',
    sl_footer_cta: '预订你的体验',
    sl_alt_hero: '黎明时的森林与山丘',
    sl_alt_hiking: '飞过群山间溪流的鸟',
    sl_alt_river: '两位游客在山脚的河水中',
    sl_alt_camping: '露营营位',
    sl_alt_cabin: '配套木屋',
    sl_alt_pool: '泳池',
    sl_alt_motorhome: '房车区域',
    sl_alt_forest: '森林与宁静',

    loading: '加载中...',
    error: '发生错误',
  },
};

export function t(key: keyof TranslationKeys, lang: Language): string {
  return translations[lang]?.[key] || translations.es[key] || key;
}
