/* Lógica del catálogo. Los datos están en datos.js y las medidas de las fotos en assets/fotos.js */
const I = INMO, P = PROPS;
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)');
const ico = (n, c = '') => `<svg class="ico ${c}" aria-hidden="true"><use href="#${n}"/></svg>`;
const foto = (p, n, s = '') => `assets/fotos/${p.id}/${String(n).padStart(2, '0')}${s}.webp`;
const plata = (n, m) => (m == 'USD' ? 'USD ' : '$ ') + Math.round(n).toLocaleString('es-AR');
const limpio = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const wa = t => `https://wa.me/${I.wa}?text=${encodeURIComponent(t)}`;
const plural = (n, s, p) => `${n} ${n == 1 ? s : p}`;
const expensas = p => p.expensas?.pct ? p.precio * p.expensas.pct / 100 : +p.expensas || 0;
const link = p => `#/propiedad/${p.id}`;
const lugar = p => p.barrio + (p.barrio.includes(p.zona) ? '' : ', ' + p.zona);
const precio = p => `<p class="precio num">${plata(p.precio, p.moneda)}${p.op == 'alquiler' ? '<small>por mes</small>' : ''}${p.antes ? `<s aria-label="antes ${plata(p.antes, p.moneda)}">${plata(p.antes, p.moneda)}</s>` : ''}</p>`;
const chapas = p => `<div class="chapa"><span class="${p.op == 'alquiler' ? 'alq' : ''}">${p.op == 'venta' ? 'En venta' : 'En alquiler'}</span>${p.antes ? '<span class="est">Bajó de precio</span>' : p.estado ? `<span class="est">${p.estado}</span>` : ''}</div>`;

/* ---------- guardadas ---------- */
let fav = [];
try { fav = JSON.parse(localStorage.hh_fav || '[]').filter(i => P.some(p => p.id == i)) } catch { }
const cora = (p, c = 'cora') => `<button class="redondo ${c}" data-fav="${p.id}" aria-pressed="${fav.includes(p.id)}" aria-label="Guardar ${p.titulo}">${ico('cora', 'i-cora')}</button>`;
function pintaFav() {
  const b = $('#verFav b'); b.textContent = fav.length; b.hidden = !fav.length;
  $('#verFav').setAttribute('aria-label', `Ver guardadas (${fav.length})`);
  $$('[data-fav]').forEach(x => x.setAttribute('aria-pressed', fav.includes(x.dataset.fav)));
}
function guarda(id) {
  const ya = fav.includes(id);
  fav = ya ? fav.filter(x => x != id) : [...fav, id];
  try { localStorage.hh_fav = JSON.stringify(fav) } catch { }
  if (F.fav && !actual) pinta();
  pintaFav();
  avisa(ya ? 'La sacamos de tus guardadas' : 'Guardada. La encontrás en el corazón de arriba');
}
let tAviso;
function avisa(t) {
  const a = $('#aviso'); a.textContent = t; a.classList.add('on');
  clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('on'), 2600);
}

/* ---------- tarjetas ---------- */
function datos(p) {
  const d = [];
  if (!p.dorm && p.uso) d.push(['edif', p.uso]);
  if (p.dorm) d.push(['cama', plural(p.dorm, 'dorm.', 'dorm.')]);
  if (p.banos) d.push(['bano', plural(p.banos, 'baño', 'baños')]);
  if (p.cubierta) d.push(['m2', `${p.cubierta} m²`]);
  if (p.cochera) d.push(['auto', p.cochera > 1 ? '2 autos' : 'Cochera']);
  return d.map(([i, t]) => `<li>${ico(i)}${t}</li>`).join('');
}
function tarjeta(p) {
  const n = FOTOS[p.id].length, c = p.portada || 1;
  const orden = [c, ...Array.from({ length: n }, (_, i) => i + 1).filter(i => i != c)].slice(0, 6);
  return `<article class="tarj" data-id="${p.id}"><div class="fotos">
    <div class="pista">${orden.map((f, i) => `<img src="${foto(p, f, '-s')}" alt="${i ? '' : `${p.titulo}, ${p.barrio}`}" loading="lazy" decoding="async">`).join('')}</div>
    ${chapas(p)}${cora(p)}
    <button class="redondo flecha a" data-mov="-1" aria-label="Foto anterior" disabled>${ico('izq')}</button>
    <button class="redondo flecha s" data-mov="1" aria-label="Foto siguiente">${ico('dere')}</button>
    <span class="cuenta num">${n} fotos</span></div>
    <div class="info">${precio(p)}<h3><a class="cubre" href="${link(p)}">${p.titulo}</a></h3>
    <p class="lugar">${lugar(p)}</p><ul class="datos">${datos(p)}</ul></div></article>`;
}

/* ---------- filtros ---------- */
const VACIO = { op: '', q: '', tipo: '', zona: '', dorm: '', max: '', fav: false };
let F = { ...VACIO };
const TOPES = { venta: [230000, 300000, 350000], alquiler: [400000, 600000, 800000] };
const zonas = [...new Set(P.map(p => p.zona))].map(z => ({ z, n: P.filter(p => p.zona == z).length })).sort((a, b) => b.n - a.n);
$('#ftipo').innerHTML = '<option value="">Tipo</option>' + [...new Set(P.map(p => p.tipo))].map(t => `<option>${t}</option>`).join('');
$('#fzona').innerHTML = '<option value="">Zona</option>' + zonas.map(o => `<option>${o.z}</option>`).join('');
$('#sugerencias').innerHTML = [...zonas.map(o => o.z), 'Casa', 'Departamento', 'Oficina', 'Piscina', ...new Set(P.map(p => p.barrio))].map(x => `<option value="${x}">`).join('');

const indice = new Map(P.map(p => [p, limpio([p.titulo, p.barrio, p.zona, p.tipo, p.claves || '', p.resumen, ...Object.values(p.grupos).flat()].join(' '))]));
const IGNORA = new Set(['de', 'en', 'la', 'el', 'con', 'y', 'a', 'al', 'un', 'una', 'los', 'las', 'del', 'para']);
const SINONIMO = { depto: 'departamento', dpto: 'departamento', pileta: 'piscina', dormitorio: 'dorm', local: 'comercial', garage: 'cochera', garaje: 'cochera', uni: 'universidad' };
const palabras = q => limpio(q).split(/[^a-z0-9]+/).filter(w => w && !IGNORA.has(w)).map(w => { w = w.length > 4 ? w.replace(/s$/, '') : w; w = w == 'depto' || w == 'deptos' ? 'depto' : w; return SINONIMO[w] || w });
const pasa = (p, f = F) =>
  (!f.fav || fav.includes(p.id)) && (!f.op || p.op == f.op) && (!f.tipo || p.tipo == f.tipo) && (!f.zona || p.zona == f.zona) &&
  (!f.dorm || (p.dorm || 0) >= +f.dorm) && (!f.max || p.precio <= +f.max) && palabras(f.q).every(w => indice.get(p).includes(w));

function vacio() {
  if (F.fav) return `<div class="vacio"><h3>Todavía no guardaste ninguna</h3><p>Tocá el corazón de las propiedades que te gusten y las vas a tener juntas acá para consultarlas de una sola vez.</p><button class="btn btn-v" data-limpia>Ver propiedades</button></div>`;
  const busco = (F.op == 'venta' ? 'comprar' : F.op == 'alquiler' ? 'alquilar' : 'una propiedad') + (F.tipo ? `: ${F.tipo.toLowerCase()}` : '') + (F.dorm ? `, ${F.dorm} o más dormitorios` : '') + (F.zona ? `, en ${F.zona}` : '') + (F.q ? ` (${F.q})` : '');
  return `<div class="vacio"><h3>No hay propiedades con esa búsqueda</h3><p>Probá con menos filtros, o contale a Pablo qué estás buscando.</p><a class="btn btn-v" target="_blank" rel="noopener" href="${wa(`Hola Pablo, busco ${busco}. ¿Tenés algo?`)}">${ico('wa')}Contarle qué busco</a></div>`;
}
function pinta() {
  const r = P.filter(p => pasa(p)), hay = Object.keys(VACIO).some(k => F[k] !== VACIO[k]);
  $('#seg').innerHTML = [['', 'Todas'], ['venta', 'Comprar'], ['alquiler', 'Alquilar']].map(([v, t]) => `<button data-seg="${v}" aria-pressed="${F.op == v}">${t}<i class="num">${P.filter(p => !v || p.op == v).length}</i></button>`).join('');
  $('#cPrecio').hidden = !F.op;
  if (F.op) $('#fprecio').innerHTML = '<option value="">Precio máximo</option>' + TOPES[F.op].map(n => `<option value="${n}">Hasta ${plata(n, F.op == 'venta' ? 'USD' : 'ARS')}</option>`).join('');
  if ($('#fq').value != F.q) $('#fq').value = F.q;
  $('#ftipo').value = F.tipo; $('#fzona').value = F.zona; $('#fdorm').value = F.dorm; $('#fprecio').value = F.max;
  $('#tituloCat').textContent = F.fav ? 'Tus guardadas' : 'Propiedades disponibles';
  $('#res').innerHTML = `<span><b class="num">${r.length}</b> ${r.length == 1 ? 'propiedad' : 'propiedades'}</span>` + (hay ? '<button class="limpia" data-limpia>Ver todas</button>' : '') +
    (F.fav && r.length ? `<a class="btn btn-o" target="_blank" rel="noopener" href="${wa(`Hola Pablo, me interesan estas propiedades de la web:\n${r.map(p => `• ${p.titulo}, ${p.barrio} (${plata(p.precio, p.moneda)})`).join('\n')}\n¿Me pasás más información?`)}">${ico('wa')}Consultar por ${r.length == 1 ? 'esta' : 'estas ' + r.length}</a>` : '');
  const g = $('#grilla'); g.classList.toggle('mixta', !hay);
  g.innerHTML = r.map(tarjeta).join('') || vacio();
}
function filtra(c, baja) {
  F = { ...F, ...c }; if ('op' in c && !('max' in c)) F.max = '';
  pinta(); if (baja) aSeccion('propiedades');
}
function aSeccion(id) {
  const va = () => document.getElementById(id).scrollIntoView();
  if (actual && id != 'quien') { yInicio = 0; location.hash = '#/'; setTimeout(va, 60) } else va();
}

/* ---------- zonas ---------- */
const FOTO_ZONA = { 'San Luis Capital': ['edificio-miro', 1], 'La Florida': ['rifugio-piscina', 1], 'Juana Koslay': ['aires-de-fatima', 1], 'Los Quebrachos': ['los-quebrachos', 3] };
$('#mosaico').innerHTML = zonas.map(({ z, n }) => {
  const [id, f] = FOTO_ZONA[z] || [], p = P.find(p => p.id == id) || P.find(p => p.zona == z);
  return `<button class="zona" data-zona="${z}"><img src="${foto(p, f || 1)}" alt="" loading="lazy"><span><strong>${z}</strong>${plural(n, 'propiedad', 'propiedades')}</span></button>`;
}).join('');

/* ---------- ficha ---------- */
const DIA = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], DIAL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function dias() { const r = [], d = new Date(); while (r.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay()) r.push(new Date(d)) } return r }
const ref = p => `"${p.titulo}", ${p.barrio} (${plata(p.precio, p.moneda)})`;
const consulta = p => `Hola Pablo, vi en la web ${ref(p)}. ¿Sigue disponible?`;

function cuentas(p) {
  const f = [], e = expensas(p);
  if (p.op == 'alquiler') {
    if (p.expensas) {
      f.push(['Alquiler', plata(p.precio, p.moneda)]);
      f.push(['Expensas' + (p.expensas.pct ? ` (${p.expensas.pct}% del alquiler)` : ''), p.expensas == 'consultar' ? 'A consultar' : plata(e, p.moneda) + (p.expensasAprox ? ' aprox.' : '')]);
    }
    if (e) f.push([p.expensasAprox ? 'Total aprox. por mes' : 'Total por mes', plata(p.precio + e, p.moneda), 1]);
    if (p.ajuste) f.push(['Ajuste', p.ajuste]);
  } else {
    if (p.financia) f.push(['Financiación', `Hasta ${plata(p.precio * p.financia, p.moneda)} (${p.financia * 100}%)`]);
    if (p.permuta) f.push(['Permuta', 'Se recibe']);
    if (p.financiaConsultar) f.push(['Financiación', 'Posible, a consultar']);
    if (p.estado) f.push(['Estado', p.estado]);
  }
  return f.map(([a, b, t]) => `<div class="${t ? 'tot' : ''}"><dt>${a}</dt><dd class="num">${b}</dd></div>`).join('');
}
function claves(p) {
  return [
    ['Dormitorios', p.dorm], ['Baños', p.banos && p.banos + (p.toilette ? ' y toilette' : '')],
    [p.cubiertaTotal ? 'Cubiertos y semicubiertos' : 'Cubiertos', p.cubierta && p.cubierta + ' m²'],
    ['Semicubiertos', p.semi && p.semi + ' m²'], ['Terreno', p.terreno && p.terreno + ' m²'],
    ['Cochera', p.cochera && (p.cochera > 1 ? 'Doble' : '1 vehículo')], ['Ubicación', p.piso], ['Espacios', p.ambientes],
  ].filter(x => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd class="num">${v}</dd></div>`).join('');
}
function ficha(p) {
  const n = FOTOS[p.id].length, cel = innerWidth < 720;
  const parecido = x => (x.op == p.op) * 4 + (x.tipo == p.tipo) * 2 + (x.zona == p.zona);
  const otras = P.filter(x => x != p).sort((a, b) => parecido(b) - parecido(a)).slice(0, 3);
  $('#ficha').innerHTML = `<div class="wrap">
  <div class="ficha-top"><a class="volver" href="#/">${ico('izq')}Volver a propiedades</a><div><button class="redondo" data-comparte aria-label="Compartir">${ico('comp')}</button>${cora(p, '')}</div></div>
  <div class="galeria ${n < 5 ? 'tres' : ''}"><ul>${Array.from({ length: n }, (_, i) => `<li><button class="foto" data-ver="${i}" aria-label="Ampliar foto ${i + 1} de ${n}"><img src="${foto(p, i + 1, !i || cel ? '' : '-s')}" alt="" ${i > (cel ? 1 : 4) ? 'loading="lazy"' : ''}></button></li>`).join('')}</ul>
    <button class="btn todas num" data-ver="0">Ver las ${n} fotos</button></div>
  <div class="ficha-cuerpo"><div>
    ${chapas(p)}<h1 tabindex="-1">${p.titulo}</h1><p class="lugar">${ico('pin')}${lugar(p)}</p>
    <dl class="claves">${claves(p)}</dl><p class="resumen">${p.resumen}</p>
    <div class="grupos">${Object.entries(p.grupos).map(([g, l]) => `<section><h2>${g}</h2><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>
    ${p.avisos ? `<h2 class="sub">A tener en cuenta</h2><ul class="avisos">${p.avisos.map(a => `<li>${a}</li>`).join('')}</ul>` : ''}
    <div class="mapa"><h2 class="sub">Dónde está</h2><iframe title="Mapa de ${p.barrio}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(p.mapa)}&z=15&output=embed"></iframe><p>Ubicación aproximada.</p></div>
  </div>
  <aside class="panel">${precio(p)}<dl class="cuentas">${cuentas(p)}</dl>
    <form id="visita"><fieldset class="visita"><legend>¿Qué día te queda bien para visitarla?</legend>
      <div class="dias">${dias().map((d, i) => `<label><input type="radio" name="dia" value="${DIAL[d.getDay()]} ${d.getDate()} de ${MESL[d.getMonth()]}" ${i ? '' : 'checked'}>${DIA[d.getDay()]}<b class="num">${d.getDate()}</b>${MES[d.getMonth()]}</label>`).join('')}</div>
      <div class="turnos"><label><input type="radio" name="turno" value="a la mañana" checked>Mañana</label><label><input type="radio" name="turno" value="a la tarde">Tarde</label></div></fieldset>
      <button class="btn btn-o">${ico('wa')}Pedir visita</button><a class="btn btn-l" target="_blank" rel="noopener" href="${wa(consulta(p))}">Hacer una consulta</a></form>
    <p class="nota">${I.martillero}, martillero público. ${I.matricula}.</p></aside></div>
  <section class="otras"><h2>También te puede interesar</h2><div class="grilla">${otras.map(tarjeta).join('')}</div></section></div>
  <div class="barra">${precio(p)}<a class="btn btn-o" target="_blank" rel="noopener" href="${wa(consulta(p))}">${ico('wa')}Consultar</a></div>`;
  if (p.expensas) $('.barra small').textContent = 'por mes + expensas';
  $('#visita').onsubmit = e => {
    e.preventDefault(); const d = new FormData(e.target);
    open(wa(`Hola Pablo, quiero visitar ${ref(p)}. ¿Puede ser el ${d.get('dia')} ${d.get('turno')}?`), '_blank', 'noopener');
  };
}

/* ---------- visor de fotos ---------- */
const V = $('#visor'), vp = $('#vPista'); let vN = 0;
const vi = () => Math.round(vp.scrollLeft / (vp.clientWidth || 1));
function vPinta() { const i = vi(); $('#vCuenta').textContent = `${i + 1} de ${vN}`; $('.flecha.a', V).disabled = !i; $('.flecha.s', V).disabled = i >= vN - 1 }
function ver(i) {
  vN = FOTOS[actual.id].length;
  vp.innerHTML = FOTOS[actual.id].map((_, k) => `<div><img src="${foto(actual, k + 1)}" alt="${actual.titulo}, foto ${k + 1}" ${Math.abs(k - i) > 1 ? 'loading="lazy"' : ''}></div>`).join('');
  V.showModal(); document.documentElement.style.overflow = 'hidden';
  vp.scrollTo({ left: i * vp.clientWidth, behavior: 'instant' }); vPinta(); vp.focus({ preventScroll: true });
}
const vMueve = d => vp.scrollTo({ left: (vi() + d) * vp.clientWidth, behavior: quieto.matches ? 'instant' : 'smooth' });
vp.addEventListener('scroll', vPinta, { passive: true });
$('.flecha.a', V).onclick = () => vMueve(-1); $('.flecha.s', V).onclick = () => vMueve(1); $('#vCerrar').onclick = () => V.close();
V.addEventListener('close', () => document.documentElement.style.overflow = '');
V.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); vMueve(d) } });

/* ---------- rutas: #/ y #/propiedad/<id> ---------- */
let actual = null, yInicio = 0; const TIT = document.title, cab = $('#cab');
const cabecera = () => cab.classList.toggle('fija', !!actual || scrollY > 60);
history.scrollRestoration = 'manual';
function ruta() {
  const id = location.hash.match(/^#\/propiedad\/([\w-]+)/)?.[1], antes = actual;
  if (V.open) V.close();
  actual = P.find(p => p.id == id) || null;
  $('#inicio').hidden = !!actual; $('#ficha').hidden = !actual; document.body.classList.toggle('en-ficha', !!actual);
  if (actual) {
    ficha(actual); document.title = `${actual.titulo}, ${actual.barrio} · ${I.nombre}`;
    scrollTo({ top: 0, behavior: 'instant' }); $('#ficha h1').focus({ preventScroll: true });
  } else {
    $('#ficha').innerHTML = ''; document.title = TIT; if (F.fav) pinta();
    if (antes) scrollTo({ top: yInicio, behavior: 'instant' });
  }
  cabecera(); pintaFav();
}
addEventListener('hashchange', ruta); addEventListener('scroll', cabecera, { passive: true });

/* ---------- eventos ---------- */
document.addEventListener('click', e => {
  const t = s => e.target.closest(s); let b;
  if (b = t('[data-fav]')) return guarda(b.dataset.fav);
  if (b = t('[data-mov]')) { const pi = $('.pista', b.parentElement); return pi.scrollBy({ left: b.dataset.mov * pi.clientWidth, behavior: quieto.matches ? 'instant' : 'smooth' }) }
  if (b = t('.tarj .pista')) { if (!actual) yInicio = scrollY; return location.hash = `#/propiedad/${b.closest('.tarj').dataset.id}` }
  if (b = t('[data-seg]')) return filtra({ op: b.dataset.seg });
  if (t('[data-limpia]')) { F = { ...VACIO }; return pinta() }
  if (b = t('[data-op]')) return $$('.busca [data-op]').forEach(x => x.setAttribute('aria-pressed', x == b));
  if (b = t('[data-zona]')) return filtra({ ...VACIO, zona: b.dataset.zona }, 1);
  if (b = t('[data-ir]')) { e.preventDefault(); const v = b.dataset.ir; return filtra({ ...VACIO, ...(v == 'Comercial' ? { tipo: v } : { op: v }) }, 1) }
  if (b = t('[data-sec]')) { e.preventDefault(); return aSeccion(b.dataset.sec) }
  if (t('#verFav')) return filtra({ ...VACIO, fav: true }, 1);
  if (b = t('[data-ver]')) return ver(+b.dataset.ver);
  if (t('[data-comparte]')) {
    if (navigator.share) navigator.share({ title: document.title, url: location.href }).catch(() => { });
    else navigator.clipboard?.writeText(location.href).then(() => avisa('Enlace copiado'), () => avisa('No se pudo copiar el enlace'));
    return;
  }
  if (t('a.logo')) { yInicio = 0; if (!actual) scrollTo({ top: 0 }) }
  if (t('a[href^="#/propiedad"]') && !actual) yInicio = scrollY;
});
document.addEventListener('scroll', e => {
  const p = e.target; if (!p.classList?.contains('pista')) return;
  const i = Math.round(p.scrollLeft / p.clientWidth), c = p.parentElement;
  $('.flecha.a', c).disabled = !i; $('.flecha.s', c).disabled = i >= p.children.length - 1;
}, { capture: true, passive: true });
$('#fq').oninput = e => filtra({ q: e.target.value });
$('#ftipo').onchange = e => filtra({ tipo: e.target.value }); $('#fzona').onchange = e => filtra({ zona: e.target.value });
$('#fdorm').onchange = e => filtra({ dorm: e.target.value }); $('#fprecio').onchange = e => filtra({ max: e.target.value });
$('#buscaHero').onsubmit = e => {
  e.preventDefault(); const op = $('.busca [aria-pressed=true]').dataset.op, q = e.target.q.value.trim(), f = { ...VACIO, op, q };
  /* si no hay nada en esa operación pero sí en la otra, mostrarlo en vez de dejar la lista vacía */
  if (q && !P.some(p => pasa(p, f)) && P.some(p => pasa(p, { ...f, op: '' }))) { f.op = ''; avisa(`No hay en ${op}, te mostramos lo que tenemos`) }
  filtra(f, 1); e.target.q.blur();
};
$('#ofrece').onsubmit = e => {
  e.preventDefault(); const d = new FormData(e.target);
  open(wa(`Hola Pablo, soy ${d.get('nombre')}. Quiero ${d.get('op').toLowerCase()} una propiedad. Tipo: ${d.get('tipo').toLowerCase()}. Ubicación: ${d.get('lugar')}.`), '_blank', 'noopener');
};

/* ---------- datos fijos y portada ---------- */
$$('[data-wa]').forEach(a => a.href = wa('Hola Pablo, te escribo desde la web de Hábitat Home.'));
$('[data-mail]').href = 'mailto:' + I.mail; $('[data-ig]').href = `https://www.instagram.com/${I.ig}/`;
$$('[data-d]').forEach(x => x.textContent = (x.dataset.d == 'ig' ? '@' : '') + I[x.dataset.d]);
const hE = P.find(p => p.id == I.heroEscritorio), hC = P.find(p => p.id == I.heroCelular), mCel = matchMedia('(max-width:719px)');
$('#heroCel').srcset = foto(hC, 1); $('#heroImg').src = foto(hE, 1);
const pie = () => {
  const p = mCel.matches ? hC : hE, a = $('#pieEsc'); a.href = link(p);
  a.innerHTML = `<span><strong>${p.barrio.replace(/,.*/, '').replace('Barrio privado ', '')}</strong><span class="num">${plata(p.precio, p.moneda)}</span></span>${ico('dere')}`;
};
mCel.onchange = pie; pie(); pinta(); ruta();
