# Camping Arequita · Frontend

Portal público del Camping Arequita en Astro y React. Consulta el catálogo y la disponibilidad por noche. Las pre-reservas retienen cupo durante 24 horas y Recepción confirma el pago.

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
