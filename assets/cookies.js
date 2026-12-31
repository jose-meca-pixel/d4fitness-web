// Aviso de cookies (31/12/2026): Poptin, la herramienta de avisos emergentes, solo se carga si la persona pulsa «Aceptar».
// Rechazar o no contestar = no se carga y se borra lo que Poptin hubiera guardado antes. «Cookies», al pie, abre otra vez el aviso.
(function () {
  var CLAVE = 'd4_cookies', PIXEL = 'https://cdn.popt.in/pixel.js?id=746d485413b10';
  function lee() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guarda(v) { try { localStorage.setItem(CLAVE, v); } catch (e) { /* sin almacenamiento: se vuelve a preguntar */ } }
  function carga() {
    if (document.getElementById('pixel-script-poptin')) return;
    var s = document.createElement('script');
    s.id = 'pixel-script-poptin'; s.src = PIXEL; s.async = true;
    document.head.appendChild(s);
  }
  function limpia() {
    var base = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^poptin_/.test(n)) return;
      ['', '; domain=' + location.hostname, '; domain=.' + base].forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
    ['localStorage', 'sessionStorage'].forEach(function (a) {
      try { Object.keys(window[a]).forEach(function (k) { if (/^poptin_/.test(k)) window[a].removeItem(k); }); } catch (e) { /* bloqueado */ }
    });
  }
  function pregunta() {
    var css = document.createElement('style');
    css.textContent = '.d4ck{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;max-width:520px;margin:0 auto;padding:16px;background:#121216;color:#f4f4f5;border:1px solid #3a3a43;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.55);font:400 14px/1.45 Inter,system-ui,sans-serif}'
      + '.d4ck p{margin:0 0 12px}.d4ck a{color:#f4f4f5;text-decoration:underline}.d4ck div{display:flex;gap:10px}'
      + '.d4ck button{flex:1;min-height:44px;border:1px solid #8a8a92;border-radius:10px;background:transparent;color:#f4f4f5;font:600 15px/1 Inter,system-ui,sans-serif;cursor:pointer}.d4ck button:hover{background:#1d1d23}@media(min-width:900px){.d4ck{left:auto;right:20px;bottom:20px;width:400px;margin:0}}';
    document.head.appendChild(css);
    var caja = document.createElement('section');
    caja.className = 'd4ck'; caja.setAttribute('aria-label', 'Aviso de cookies');
    caja.innerHTML = '<p>Usamos Poptin para enseñarte avisos en esta web. Si aceptas, guarda cookies con un identificador, tu IP, tu país y las páginas que visitas aquí. <a href="/privacy.html#cookies">Más información</a></p>'
      + '<div><button type="button" data-v="no">Rechazar</button><button type="button" data-v="si">Aceptar</button></div>';
    caja.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      guarda(v); caja.remove();
      if (v === 'si') carga(); else limpia();
    });
    document.body.appendChild(caja);
  }
  var antes = lee(), otraVez = /[?&]cookies\b/.test(location.search);
  if (antes === 'si' && !otraVez) return carga();
  limpia();
  if (antes === 'no' && !otraVez) return;
  pregunta();
})();
