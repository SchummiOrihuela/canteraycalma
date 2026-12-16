# Worker de captura de correo (cc-lista)

Formulario `#lista` del home → este Worker → guarda en KV + correo de bienvenida (Resend) + aviso a ti.
**Activo** desde 16-dic-2026: Worker `cc-lista` desplegado desde el panel de Cloudflare (https://cc-lista.schummi1987.workers.dev/). Si cambias `index.js` en el repo, pégalo de nuevo en el editor del Worker: no hay despliegue automático.

## Pasos (una sola vez)
1. Resend: crea cuenta, verifica el dominio `canteraycalma.com` (registros DNS en Namecheap) y crea una API key.
2. `cd worker && npx wrangler login`
3. `npx wrangler kv namespace create LISTA` → pega el id en `wrangler.toml`.
4. `npx wrangler secret put RESEND_API_KEY`
5. `npx wrangler secret put AVISO_EMAIL` (tu correo para avisos)
6. `npx wrangler deploy` → copia la URL `https://cc-lista.<cuenta>.workers.dev`
7. Pégala en `CC_LISTA_ENDPOINT` dentro de `index.html`, commit y push.

Exportar la lista: `npx wrangler kv key list --binding LISTA`
