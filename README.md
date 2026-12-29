# Camping Arequita · Frontend

Portal público del Camping Arequita en Astro y React. Consulta el catálogo y la disponibilidad por noche. Recepción confirma el pago. En **Reservas → Plazos de reservas** se pueden configurar las horas de retención del cupo o desactivar el vencimiento automático. El valor inicial es de 24 horas. Cada pre-reserva conserva su plazo original.

El calendario web admite un límite de meses adicionales al actual, según la fecha de Uruguay. Con 0 se habilita solo el mes en curso. El primer día del mes siguiente al último habilitado se admite únicamente como salida. Por defecto el calendario queda abierto sin límite. El backend valida las fechas al reservar.

## Novedades de portada

Desde **Más opciones → Novedades** se gestiona un único banner entre la portada y Alojamientos. La web elige la imagen de celular (800 × 400 px) hasta 767 px de ancho y la de escritorio (1920 × 480 px) desde 768 px. El banner lleva a `/novedades/`, donde se muestra la nota completa. Sin publicación, el banner se oculta. Consultá el [manual del panel](https://github.com/IntendenciaDeLavalleja/sistema-gestion-de-reservas-camping-arequita-backend-flask/blob/main/Manual%20De%20Administrador.md#publicar-una-novedad) y el [despliegue con la migración aditiva `9d73ac1be602`](https://github.com/IntendenciaDeLavalleja/sistema-gestion-de-reservas-camping-arequita-backend-flask#novedades-de-portada).

## Desarrollo

Usá Node.js 24 LTS e instalá las dependencias del archivo de bloqueo.

```bash
npm ci
npm run dev
```

Configurá `PUBLIC_API_URL` en `.env` con la URL del backend y el sufijo `/api`. Para el desarrollo local, usá `http://localhost:5000/api`.

## Compilación y despliegue

```bash
npm run build
```

Pasá `PUBLIC_API_URL` como variable de compilación o argumento del Dockerfile. La imagen sirve el sitio estático con Nginx. El [repositorio del backend](https://github.com/IntendenciaDeLavalleja/sistema-gestion-de-reservas-camping-arequita-backend-flask) documenta la puesta en marcha, la migración y la verificación de la API.

## Control de disponibilidad del sitio publicado

Desde el proyecto del frontend, con Node.js 24, ejecutá el control con la URL pública de la API y el origen del sitio. Solo realiza consultas de lectura.

```bash
npm run check:availability -- https://mapi.campingarequita.uy/api https://campingarequita.uy
```

El comando verifica la preparación de la base, el acceso del navegador desde el origen del portal, el catálogo, la búsqueda y el calendario individual para la noche actual en Uruguay. Un cupo de cero es válido. Un error HTTP o una diferencia de inventario interrumpe la comprobación. Si el inventario cambió durante la consulta, repetila.

Si `/health` devuelve 200 y tanto `/ready` como `/api/public/availability` devuelven 404, revisá qué imagen de Flask está recibiendo el tráfico y a qué servicio apunta el dominio. Si `/ready` devuelve 503, revisá la conexión y la revisión de base de datos. Evitá volver a ejecutar una limpieza de reservas para resolver un fallo de rutas.
