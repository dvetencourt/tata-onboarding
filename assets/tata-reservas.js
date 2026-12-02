const RESERVAS_API = "https://sjsnnumwshvtxahpdszq.supabase.co/rest/v1/rpc/tata_offer_event";
const PUBLIC_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNqc25udW13c2h2dHhhaHBkc3pxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEzNTE1MTgsImV4cCI6MjEwNjkyNzUxOH0.3PnzdavX4l2o8Q2Zj1jwwZtEDa3FiZnFGEJgNNREihc";

const form = document.querySelector('[data-reservation]');
const status = document.querySelector('[data-reservation-status]');
const product = document.body.dataset.producto;
const sourceTag = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
const source = ['instagram', 'manychat', 'youtube'].includes(sourceTag) ? sourceTag : 'directo';
const live = location.origin === 'https://soytata.xyz';
const local = location.protocol === 'http:' && location.hostname === '127.0.0.1';
const endpoint = live ? RESERVAS_API : '/__reservas';

function getVisitor() {
  const key = 'soytata.ofertas.visita';
  const newId = crypto.randomUUID();
  try {
    const previous = localStorage.getItem(key);
    if (/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(previous || '')) return previous;
    localStorage.setItem(key, newId);
  } catch {
    // The form can work without persistent browser storage.
  }
  return newId;
}

async function recordEvent(visitor, email = null) {
  const headers = { 'Content-Type': 'application/json' };
  if (live) headers.apikey = PUBLIC_KEY;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers,
    keepalive: email === null,
    signal: AbortSignal.timeout(10000),
    body: JSON.stringify({ p_producto: product, p_visitante: visitor, p_fuente: source, p_correo: email }),
  });
  if (!response.ok || await response.json() !== true) throw new Error('Reserva sin confirmación');
}

if ((live || local) && typeof crypto.randomUUID === 'function') {
  const visitor = getVisitor();
  const submit = form.querySelector('button[type=submit]');
  form.hidden = false;
  recordEvent(visitor).catch(() => {});
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled || form.elements.sitio.value) return;
    submit.disabled = true;
    status.textContent = 'Guardando tu reserva…';
    try {
      await recordEvent(visitor, form.elements.email.value.trim());
      form.reset();
      status.textContent = 'Listo. Tu reserva quedó registrada.';
    } catch {
      status.textContent = 'No pudimos confirmar tu reserva. Revisa tu conexión y vuelve a intentarlo.';
    } finally {
      submit.disabled = false;
    }
  });
} else {
  status.textContent = 'Podrás reservar desde la página pública cuando se habilite.';
}
