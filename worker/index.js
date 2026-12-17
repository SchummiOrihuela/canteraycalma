// Cloudflare Worker: recibe correos del formulario #lista de canteraycalma.com
// Guarda en KV (LISTA) y avisa al anfitrión + envía bienvenida vía Resend.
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
      await send(email, 'Tu guía de Malinalco · Cantera & Calma', bienvenidaHTML(env.GUIA_URL));
      await send(env.AVISO_EMAIL, 'Nuevo correo en la lista', `<p>${email} desde ${String(d.page || '').replace(/[<>&"]/g, '')}</p>`);
    }
    return new Response('ok', { headers: h });
  },
};

// Correo de bienvenida premium (tablas + estilos en línea para Gmail/Outlook/Apple Mail).
// Paleta de canteraycalma.com: fondo #FBF8F1, arena #F4EEE3, texto #23201B, cantera #8B5E3C, forest #3B6357, gold #B98B4E, wa #2E9E5B.
function bienvenidaHTML(guia) {
  const S = 'https://www.canteraycalma.com';
  const serif = "Fraunces, Georgia, 'Times New Roman', serif";
  const sans = "Inter, 'Helvetica Neue', Arial, sans-serif";
  const wa = 'https://wa.me/525562513258?text=' + encodeURIComponent('Hola, vengo de la lista de Cantera & Calma y quiero reservar directo');
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>Tu guía de Malinalco</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;600&display=swap" rel="stylesheet"></head>
<body style="margin:0;padding:0;background:#F4EEE3;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Tu guía de Malinalco está lista: qué ver, dónde comer y cómo reservar directo.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4EEE3;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FBF8F1;border-radius:14px;overflow:hidden;border:1px solid #E6DCCB;">
<tr><td align="center" style="padding:26px 24px 18px;font-family:${serif};font-size:24px;letter-spacing:1px;color:#23201B;">Cantera <span style="color:#B98B4E;">&amp;</span> Calma
<div style="font-family:${sans};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#8B5E3C;padding-top:6px;">Malinalco · Pueblo Mágico</div></td></tr>
<tr><td><img src="${S}/images/correo/jardin-malinalco.jpg" width="600" alt="Jardín de Cantera &amp; Calma en Malinalco" style="display:block;width:100%;height:auto;border:0;"></td></tr>
<tr><td style="padding:34px 40px 8px;font-family:${sans};color:#23201B;">
<p style="margin:0 0 8px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#3B6357;font-weight:600;">Bienvenido a la lista</p>
<h1 style="margin:0 0 16px;font-family:${serif};font-weight:600;font-size:30px;line-height:1.2;color:#23201B;">Malinalco te espera, y aquí tienes tu guía.</h1>
<p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:#4A443B;">Gracias por sumarte. Reunimos lo que de verdad recomendamos a nuestros huéspedes: qué visitar, dónde comer y los rincones que no salen en las guías de siempre.</p>
</td></tr>
<tr><td align="center" style="padding:14px 40px 30px;">
<a href="${guia}" style="display:inline-block;background:#8B5E3C;color:#FBF8F1;font-family:${sans};font-size:15px;font-weight:600;text-decoration:none;padding:15px 34px;border-radius:999px;">Abrir mi guía de Malinalco</a></td></tr>
<tr><td style="padding:0 40px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4EEE3;border-radius:12px;border-left:4px solid #B98B4E;"><tr><td style="padding:22px 24px;font-family:${sans};color:#23201B;">
<p style="margin:0 0 6px;font-family:${serif};font-size:19px;font-weight:600;">Un beneficio por estar en la lista</p>
<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#4A443B;">Si reservas directo con nosotros, sin pasar por plataformas, escríbenos por WhatsApp y menciona que vienes de la lista. Te atendemos personalmente.</p>
<a href="${wa}" style="display:inline-block;background:#2E9E5B;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:12px 24px;border-radius:999px;">WhatsApp · 55 6251 3258</a>
</td></tr></table></td></tr>
<tr><td style="padding:30px 40px 6px;font-family:${sans};"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td width="33%" align="center" style="padding:6px;font-size:13px;color:#3B6357;"><div style="font-family:${serif};font-size:22px;color:#8B5E3C;">8+</div>años como Superanfitrión</td>
<td width="33%" align="center" style="padding:6px;font-size:13px;color:#3B6357;"><div style="font-family:${serif};font-size:22px;color:#8B5E3C;">1 a 1</div>atención personal del anfitrión</td>
<td width="33%" align="center" style="padding:6px;font-size:13px;color:#3B6357;"><div style="font-family:${serif};font-size:22px;color:#8B5E3C;">Directo</div>sin comisiones de plataforma</td>
</tr></table></td></tr>
<tr><td style="padding:28px 40px 34px;font-family:${sans};color:#23201B;">
<p style="margin:0 0 4px;font-size:15px;color:#4A443B;">Con gusto,</p>
<p style="margin:0;font-family:${serif};font-size:22px;font-style:italic;color:#23201B;">Emmanuel Orihuela</p>
<p style="margin:2px 0 0;font-size:13px;color:#8B5E3C;">Anfitrión · Cantera &amp; Calma</p></td></tr>
<tr><td align="center" style="background:#3B6357;padding:22px 24px;font-family:${sans};font-size:12px;line-height:1.7;color:#E9F0EC;">
<a href="${S}" style="color:#ffffff;text-decoration:none;font-weight:600;">canteraycalma.com</a> · Malinalco, Estado de México<br>
Recibes este correo porque te suscribiste a la guía en nuestro sitio. Si ya no deseas recibir correos, responde con la palabra BAJA.</td></tr>
</table></td></tr></table></body></html>`;
}
