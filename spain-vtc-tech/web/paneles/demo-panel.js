/* =========================================================
   Vista previa de los paneles demo.
   Un solo código dibuja las dos demos a partir de demo-data.js.
   Las métricas de arriba se calculan con los datos y los
   filtros por estado funcionan de verdad.
   ========================================================= */
import { DEMOS } from './demo-data.js';

const FILTROS = ['Todas', 'Pendiente', 'Confirmada', 'En curso', 'Completada'];
const ETIQUETA_FILTRO = { Todas: 'Todas', Pendiente: 'Pendientes', Confirmada: 'Confirmadas', 'En curso': 'En curso', Completada: 'Completadas' };

const euros = (n) => `${n.toLocaleString('es-ES')} €`;
const claseEstado = (estado) => 'badge--' + estado.toLowerCase().replace(/\s+/g, '-');

/* Crea un elemento de forma segura (sin innerHTML con datos). */
function el(tag, attrs = {}, ...hijos) {
  const nodo = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') nodo.className = v;
    else if (k === 'text') nodo.textContent = v;
    else nodo.setAttribute(k, v);
  }
  for (const h of hijos) if (h != null) nodo.append(h);
  return nodo;
}

/* Columnas posibles: cabecera + cómo pintar la celda. */
const COLUMNAS = {
  hora:      { th: 'Hora',      td: (f) => el('td', { class: 'strong', text: f.hora }) },
  cliente:   { th: 'Cliente',   td: (f) => el('td', { text: f.cliente }) },
  pasajero:  { th: 'Pasajero',  td: (f) => el('td', { text: f.cliente }) },
  vuelo:     { th: 'Vuelo',     td: (f) => el('td', {}, f.vuelo || '—',
                 f.retrasoMin ? el('span', { class: 'delay', text: `Retraso ${f.retrasoMin} min` }) : null) },
  recorrido: { th: 'Recorrido', td: (f) => el('td', { text: f.recorrido }) },
  conductor: { th: 'Conductor', td: (f) => f.conductor ? el('td', { text: f.conductor }) : el('td', { class: 'muted', text: 'Sin asignar' }) },
  chofer:    { th: 'Chófer',    td: (f) => f.conductor ? el('td', { text: f.conductor }) : el('td', { class: 'muted', text: 'Sin asignar' }) },
  vehiculo:  { th: 'Vehículo',  td: (f) => f.vehiculo ? el('td', { text: f.vehiculo }) : el('td', { class: 'muted', text: '—' }) },
  estado:    { th: 'Estado',    td: (f) => el('td', {}, el('span', { class: `badge ${claseEstado(f.estado)}`, text: f.estado })) },
  importe:   { th: 'Importe',   td: (f) => el('td', { class: 'num', text: euros(f.importe) }), thClass: 'num' }
};

/* Métricas calculadas a partir de los datos del día. */
function calcularKpis(filas) {
  const activas = filas.filter((f) => f.estado !== 'Cancelada');
  return {
    total: activas.length,
    pendientes: activas.filter((f) => f.estado === 'Pendiente' || !f.conductor).length,
    conductores: new Set(activas.filter((f) => f.conductor).map((f) => f.conductor)).size,
    ingresos: activas.reduce((s, f) => s + f.importe, 0)
  };
}

function pintarTabla(tbody, demo, filtro) {
  const filas = filtro === 'Todas' ? demo.filas : demo.filas.filter((f) => f.estado === filtro);
  tbody.replaceChildren();
  if (!filas.length) {
    tbody.append(el('tr', {}, el('td', { class: 'empty', colspan: String(demo.columnas.length), text: 'No hay servicios con este estado.' })));
    return;
  }
  for (const f of filas) tbody.append(el('tr', {}, ...demo.columnas.map((c) => COLUMNAS[c].td(f))));
}

export function crearPanelDemo(demo) {
  const k = calcularKpis(demo.filas);

  const menu = el('ul', { class: 'panel-nav' },
    ...demo.menu.map((item, i) => el('li', { class: i === 0 ? 'is-active' : '', text: item })));

  const lateral = el('div', { class: 'panel-side' },
    el('div', { class: 'panel-brand' },
      el('div', { class: 'panel-brand-name', text: 'Spain VTC Tech' }),
      el('div', { class: 'panel-brand-tag', text: 'Panel demo' })),
    menu,
    el('div', { class: 'panel-company' }, 'Empresa de ejemplo:', el('br'), demo.empresa));

  const kpi = (etiqueta, valor, oscuro) => el('div', { class: oscuro ? 'kpi kpi--dark' : 'kpi' },
    el('div', { class: 'kpi-label', text: etiqueta }),
    el('div', { class: 'kpi-value', text: valor }));

  const tbody = el('tbody');
  const thead = el('thead', {}, el('tr', {},
    ...demo.columnas.map((c) => el('th', { scope: 'col', class: COLUMNAS[c].thClass || '', text: COLUMNAS[c].th }))));

  const filtros = el('div', { class: 'filters', role: 'group', 'aria-label': 'Filtrar por estado' });
  for (const f of FILTROS) {
    const b = el('button', { type: 'button', class: 'chip', 'aria-pressed': String(f === 'Todas'), text: ETIQUETA_FILTRO[f] });
    b.addEventListener('click', () => {
      filtros.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      pintarTabla(tbody, demo, f);
    });
    filtros.append(b);
  }
  pintarTabla(tbody, demo, 'Todas');

  const principal = el('div', { class: 'panel-main' },
    el('div', { class: 'panel-head' },
      el('div', { class: 'panel-head-text' },
        el('h3', { class: 'panel-title', text: demo.titulo }),
        el('div', { class: 'panel-date', text: demo.fecha })),
      el('button', { type: 'button', class: 'btn btn--dark', 'aria-disabled': 'true', title: 'Disponible en el panel real', text: demo.botonNuevo })),
    el('div', { class: 'kpis' },
      kpi(demo.kpis.total, String(k.total)),
      kpi('Pendientes de asignar', String(k.pendientes)),
      kpi(demo.kpis.conductores, String(k.conductores)),
      kpi('Ingresos previstos hoy', euros(k.ingresos), true)),
    el('div', { class: 'panel-list' },
      filtros,
      el('div', { class: 'table-wrap', tabindex: '0', role: 'region', 'aria-label': `Tabla: ${demo.titulo}` },
        el('table', { class: 'data-table' }, thead, tbody)),
      el('div', { class: 'panel-note', text: 'Boceto con datos de ejemplo. Empresa, conductores y clientes ficticios.' })));

  return el('div', { class: 'demo-frame' },
    el('div', { class: 'demo-url', text: demo.url }),
    el('div', { class: 'panel' }, lateral, principal));
}

/* Pestañas Demo 1 / Demo 2 de la web principal. */
export function iniciarDemos(contenedor) {
  if (!contenedor) return;
  const pestañas = contenedor.querySelectorAll('[data-demo]');
  const vista = contenedor.querySelector('[data-demo-view]');
  const cache = {};

  const mostrar = (clave) => {
    cache[clave] ??= crearPanelDemo(DEMOS[clave]);
    vista.replaceChildren(cache[clave]);
    pestañas.forEach((p) => p.setAttribute('aria-selected', String(p.dataset.demo === clave)));
  };

  pestañas.forEach((p) => p.addEventListener('click', () => mostrar(p.dataset.demo)));
  mostrar('reservas');
}
