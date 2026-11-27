/* =========================================================
   Spain VTC Tech · Script principal de la web
   ========================================================= */
import { iniciarDemos } from '../../paneles/demo-panel.js';

iniciarDemos(document.getElementById('demos'));

/* Formulario de presupuesto.
   FASE 1: todavía no envía nada (se conecta en la Fase 3).
   Mientras tanto, avisa y ofrece WhatsApp / email. */
const form = document.getElementById('form-presupuesto');
const estado = document.getElementById('form-estado');
if (form && estado) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    estado.textContent = 'El formulario aún no está activo. Escríbeme por WhatsApp o por email, por favor.';
  });
}
