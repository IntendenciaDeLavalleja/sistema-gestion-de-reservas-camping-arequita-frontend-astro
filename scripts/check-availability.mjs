// Prueba de despliegue de solo lectura. Usar el mismo origen y la misma URL que el portal.
import assert from 'node:assert/strict';

const base = (process.argv[2] || process.env.PUBLIC_API_URL || '').replace(/\/+$/, '');
const origin = process.argv[3] && new URL(process.argv[3]).origin;
assert(/^https?:\/\/.+\/api$/.test(base) && origin,
  'Uso: npm run check:availability -- https://servidor/api https://portal');

const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Montevideo' }).format(new Date());
const tomorrow = new Date(Date.parse(today + 'T00:00:00Z') + 86400000).toISOString().slice(0, 10);
const dates = new URLSearchParams({ start_date: today, end_date: tomorrow, lang: 'es' });

async function read(path) {
  const url = path === '/ready' ? base.slice(0, -4) + path : base + path;
  const response = await fetch(url, {
    headers: { Origin: origin, 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(12000),
  });
  assert.equal(response.status, 200, `${path} devolvió HTTP ${response.status}`);
  if (path !== '/ready') {
    const allowed = response.headers.get('access-control-allow-origin');
    assert(allowed === origin || allowed === '*', `CORS impide consultar ${path} desde ${origin}`);
  }
  assert(response.headers.get('content-type')?.includes('application/json'), `${path} no devolvió JSON`);
  return response.json();
}

async function check() {
  const ready = await read('/ready');
  assert.equal(ready.status, 'ready', 'La base todavía no está lista para las reservas.');
  const catalog = await read('/public/services?lang=es');
  assert(Array.isArray(catalog) && catalog.length, 'No hay alojamientos para comprobar.');
  const search = await read('/public/availability?' + dates);
  assert.equal(search.start_date, today);
  assert.equal(search.end_date, tomorrow);
  assert.deepEqual(search.services.map(s => String(s.service_id)).sort(), catalog.map(s => String(s.id)).sort(),
    'El catálogo y la disponibilidad por fecha contienen alojamientos distintos.');
  for (const item of catalog) {
    const id = String(item.id);
    assert.equal(item.availability_date, today, `El catálogo no indica la fecha de disponibilidad de ${id}.`);
    const calendar = await read('/public/availability?' + dates + '&service_id=' + encodeURIComponent(id));
    assert.equal(calendar.services.length, 1);
    const [single] = calendar.services;
    assert.equal(String(single.service_id), id);
    const result = search.services.find(s => String(s.service_id) === id);
    for (const service of [result, single]) {
      const units = service.available_units;
      assert(Number.isInteger(units) && units >= 0 && units <= service.bookable_units,
        `Unidades inválidas para el alojamiento ${id}.`);
      assert.deepEqual(service.days, [{ date: today, available_units: units }]);
      assert.equal(units, item.available, `El cupo de ${id} cambió entre consultas. Repetí la prueba.`);
    }
    console.log(`${item.name} · ${single.available_units} de ${single.bookable_units} habilitadas`);
  }
  console.log(`Catálogo, búsqueda y calendarios verificados para ${today} desde ${origin}.`);
}

check().catch(error => {
  console.error('No se pudo verificar la disponibilidad.', error.message);
  process.exitCode = 1;
});
