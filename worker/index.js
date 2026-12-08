// Cloudflare Worker: recibe correos del formulario #lista de canteraycalma.com
// Guarda en KV (LISTA) y avisa a Schummi + envía bienvenida vía Resend.
const ORIGEN = ['https://www.canteraycalma.com', 'https://canteraycalma.com'];
const cors = (o) => ({
  'Access-Control-Allow-Origin': ORIGEN.includes(o) ? o : ORIGEN[0],
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
});
export default {
  async fetch(req, env) {
    const h = cors(req.headers.get('Origin') || '');
    if (req.method === 'OPTIONS') return new Response(null, { headers: h });
    if (req.method !== 'POST') return new Response('Método no permitido', { status: 405, headers: h });
    let d; try { d = await req.json(); } catch { return new Response('JSON inválido', { status: 400, headers: h }); }
    if (d.website) return new Response('ok', { headers: h }); // honeypot anti-bots
    const email = String(d.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
      return new Response('Correo inválido', { status: 400, headers: h });
    const ya = await env.LISTA.get(email);
    if (!ya) await env.LISTA.put(email, JSON.stringify({ fecha: new Date().toISOString(), page: String(d.page || '').slice(0, 200) }));
    const send = (to, subject, html) => fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.FROM_EMAIL, to, subject, html }),
    });
    if (!ya) {
      await send(email, 'Tu guía de Malinalco · Cantera & Calma',
        `<p>¡Gracias por sumarte!</p><p>Aquí tu guía: <a href="${env.GUIA_URL}">${env.GUIA_URL}</a></p>
         <p>Si reservas directo, escríbenos por WhatsApp al 55 6251 3258 y menciona que vienes de la lista.</p>
         <p>— Schummi, Cantera &amp; Calma</p>`);
      await send(env.AVISO_EMAIL, 'Nuevo correo en la lista', `<p>${email} desde ${String(d.page || '').replace(/[<>&"]/g, '')}</p>`);
    }
    return new Response('ok', { headers: h });
  },
};
