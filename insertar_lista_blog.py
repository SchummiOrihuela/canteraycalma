#!/usr/bin/env python3
"""
insertar_lista_blog.py — Inserta (o actualiza) el formulario de suscripción por
correo al final de cada artículo del blog, justo antes de </article>.
Idempotente: reemplaza lo que haya entre los marcadores.
Ejecutar desde la raíz del repo:  python3 insertar_lista_blog.py
"""
import glob, re

INI, FIN = "<!-- LISTA-BLOG-INICIO -->", "<!-- LISTA-BLOG-FIN -->"
BLOQUE = INI + """
    <aside class="cc-lista" aria-labelledby="ccListaTit" style="margin:2.8rem 0 1rem;padding:2rem 1.6rem;background:#F4EEE3;border:1px solid rgba(139,94,60,.22);border-top:3px solid #B98B4E;border-radius:16px;text-align:center;color:#23201B">
      <p style="margin:0 0 .4rem;font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:#8B5E3C;font-weight:700">Carta de Malinalco</p>
      <p id="ccListaTit" style="margin:0 0 .5rem;font-family:'Fraunces','Playfair Display',serif;font-size:1.45rem;font-weight:600;line-height:1.25;color:#3B6357">¿Te gustó esta historia? Recibe la siguiente en tu correo</p>
      <p style="margin:0 auto 1.2rem;max-width:520px;font-size:.95rem;line-height:1.6;color:#3a3630">Fiestas del pueblo, fechas especiales y <strong>tarifa de huésped directo</strong> solo para suscriptores. Un correo de vez en cuando, sin spam.</p>
      <form class="cc-lista-form" style="display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;max-width:500px;margin:0 auto">
        <input type="text" name="website" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true">
        <input type="email" name="email" required placeholder="tu@correo.com" aria-label="Tu correo" style="flex:1 1 230px;padding:.8rem 1.1rem;border-radius:50px;border:1px solid rgba(139,94,60,.35);background:#FBF8F1;color:#23201B;font-size:16px;outline-color:#B98B4E">
        <button type="submit" style="background:#8B5E3C;color:#fff;border:0;border-radius:50px;padding:.8rem 1.6rem;font-size:.95rem;font-weight:700;cursor:pointer;box-shadow:0 5px 15px rgba(139,94,60,.25)">Quiero recibirla</button>
      </form>
      <p style="margin:.8rem 0 0;font-size:.76rem;color:#6b645a">Al enviar aceptas recibir correos de Cantera &amp; Calma. Puedes darte de baja cuando quieras.</p>
      <p class="cc-lista-msg" role="status" style="margin:.5rem 0 0;font-weight:600;color:#3B6357"></p>
    </aside>
    <script>
    (function(){
      var EP='https://cc-lista.schummi1987.workers.dev/';
      document.querySelectorAll('.cc-lista-form').forEach(function(f){
        var m=f.parentNode.querySelector('.cc-lista-msg');
        f.addEventListener('submit',function(e){
          e.preventDefault(); m.style.color='#3B6357'; m.textContent='Enviando…';
          fetch(EP,{method:'POST',headers:{'Content-Type':'application/json'},
            body:JSON.stringify({email:f.email.value.trim(),website:f.website.value,page:location.pathname})})
          .then(function(r){ if(!r.ok) throw 0;
            m.textContent='¡Listo! Revisa tu correo.'; f.reset();
            if(typeof gtag==='function') gtag('event','generate_lead',{method:'lista_correo_blog',page_path:location.pathname});
          }).catch(function(){ m.style.color='#8B5E3C'; m.innerHTML='No se pudo enviar. Escríbenos por <a href="https://wa.me/5215562513258" style="color:#2E9E5B">WhatsApp</a>.'; });
        });
      });
    })();
    </script>
    """ + FIN + "\n"

n = 0
for p in sorted(glob.glob("blog/*/index.html")):
    s = open(p, encoding="utf-8").read()
    if INI in s:
        s = re.sub(re.escape(INI) + r".*?" + re.escape(FIN) + r"\n?", BLOQUE.replace("\\", "\\\\"), s, flags=re.S)
    elif "</article>" in s:
        s = s.replace("</article>", BLOQUE + "  </article>", 1)
    else:
        print("SIN </article>:", p); continue
    open(p, "w", encoding="utf-8").write(s); n += 1
print(f"{n} artículos actualizados")
