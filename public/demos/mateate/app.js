(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const CLAVE = "mateate_pedido_v2";
  const pesos = (n) => "$" + Math.round(n).toLocaleString("es-AR");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const porId = Object.fromEntries(PRODUCTOS.map((p) => [p.id, p]));
  const nombreCat = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c.nombre]));
  const ENCUADRE = typeof FOTOS === "object" ? FOTOS : {};

  /* ---------- Fotos ---------- */
  const fotosDe = (id) => {
    const lista = [];
    for (let n = 1; ENCUADRE[`assets/productos/${id}-${n}.webp`]; n++) lista.push(`assets/productos/${id}-${n}.webp`);
    return lista;
  };
  PRODUCTOS.forEach((p) => { p.fotos = fotosDe(p.id); });

  const fotoIndice = (p, vi) => {
    const v = p.variantes?.[vi];
    return v?.foto && p.fotos[v.foto - 1] ? v.foto - 1 : 0;
  };
  const imgHtml = (ruta, alt, carga = "lazy") => ruta
    ? `<img src="${ruta}" alt="${esc(alt)}" class="enc-${ENCUADRE[ruta] || "foto"}" loading="${carga}" decoding="async">`
    : `<span class="sin-imagen"><img src="assets/wordmark-blanco.png" alt=""></span>`;
  const imagen = (p, vi = 0, n = null, carga) => imgHtml(p.fotos[n ?? fotoIndice(p, vi)], p.nombre, carga);

  /* ---------- Precios ---------- */
  const precioDe = (p, vi) => p.variantes?.[vi]?.precio ?? p.precio;
  const preciosVariantes = (p) => [...new Set((p.variantes || []).map((v) => v.precio ?? p.precio))];
  const precioHtml = (p, vi) => {
    if (p.sinStock) return `<span class="agotado">Sin stock</span>`;
    return `${pesos(precioDe(p, vi))}${p.antes ? `<s>${pesos(p.antes)}</s>` : ""}`;
  };

  /* ---------- Estado ---------- */
  const estado = { cat: "todos", q: "", orden: "destacados", sel: {} };
  let pedido = [];
  try { pedido = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { pedido = []; }
  pedido = pedido.filter((i) => porId[i.id] && !porId[i.id].sinStock);
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch {} };

  /* ---------- WhatsApp ---------- */
  const linkWa = (texto) => `https://wa.me/${TIENDA.whatsapp || ""}?text=${encodeURIComponent(texto)}`;
  const abrirWa = (texto) => window.open(linkWa(texto), "_blank", "noopener");

  /* ---------- Cinta, pie y avisos ---------- */
  function armarFijos() {
    const items = TIENDA.cinta.map((t) => `<span>${esc(t)}</span>`).join("");
    $("#cinta").innerHTML = items + items + items + items;
    const aviso = $("#avisoPrecios");
    aviso.hidden = !TIENDA.avisoPrecios;
    aviso.textContent = TIENDA.avisoPrecios || "";
    $("#anio").textContent = new Date().getFullYear();

    const datos = [`<a href="${linkWa("¡Hola Mateate!")}" target="_blank" rel="noopener">WhatsApp ${esc(formatearTel(TIENDA.whatsapp))}</a>`];
    if (TIENDA.instagram) datos.push(`<a href="https://instagram.com/${esc(TIENDA.instagram)}" target="_blank" rel="noopener">Instagram @${esc(TIENDA.instagram)}</a>`);
    if (TIENDA.ciudad) datos.push(`<span>${esc(TIENDA.ciudad)}</span>`);
    $("#pieDatos").innerHTML = datos.join("");

    $("#heroWa").addEventListener("click", (e) => { e.preventDefault(); abrirWa("¡Hola Mateate! Quería hacerles una consulta."); });
    $("#regaloWa").addEventListener("click", (e) => { e.preventDefault(); abrirWa("¡Hola Mateate! Quiero armar un regalo. Es para: … / Presupuesto aproximado: …"); });
    $("#regaloFotos").innerHTML = (TIENDA.regalo || []).filter((id) => porId[id]).map((id) => {
      const p = porId[id];
      const lista = p.variantes ? preciosVariantes(p) : [p.precio];
      const precio = lista.length > 1 ? `desde ${pesos(Math.min(...lista))}` : pesos(lista[0]);
      return `<button class="regalo-foto" data-producto="${id}"><span class="regalo-img">${imagen(p)}</span><span class="regalo-nombre">${esc(p.nombre)}</span><span class="regalo-precio">${precio}</span></button>`;
    }).join("");
    $("#regaloFotos").addEventListener("click", (e) => {
      const b = e.target.closest("[data-producto]");
      if (b) abrirDetalle(b.dataset.producto);
    });
    $("#vacioWa").addEventListener("click", (e) => { e.preventDefault(); abrirWa(`¡Hola Mateate! ¿Tienen ${estado.q || "…"}?`); });
  }

  function formatearTel(n) {
    const m = /^549(\d{3})(\d{3})(\d{4})$/.exec(n || "");
    return m ? `${m[1]} ${m[2]}-${m[3]}` : "";
  }

  let tAviso;
  function aviso(texto) {
    const el = $("#aviso");
    el.textContent = texto;
    el.classList.add("ver");
    clearTimeout(tAviso);
    tAviso = setTimeout(() => el.classList.remove("ver"), 2200);
  }

  /* Íconos de categoría: outline 48×48, trazo 1.6, puntas redondeadas, sin relleno */
  const ICONOS = {
    mates: '<ellipse cx="24" cy="17" rx="10" ry="2.6"/><path d="M14 17.4c-3.6 3-5.6 7.4-5.6 12.2 0 7.4 6.8 12.9 15.6 12.9s15.6-5.5 15.6-12.9c0-4.8-2-9.2-5.6-12.2"/><path d="M18 42 17.2 44.2h13.6L30 42"/><path d="M21.5 24.5 29.8 6.2c.5-1.1 1.4-1.7 2.6-1.7H37"/>',
    bombillas: '<path d="M18 4h3.5C23.2 4 24 4.9 24 6.5V27.5"/><path d="M20.5 27.5h7"/><ellipse cx="24" cy="36" rx="6.5" ry="8"/><path d="M21 32.5h6M20.5 36h7M21 39.5h6"/>',
    termos: '<rect x="13" y="14" width="22" height="30" rx="4"/><rect x="16" y="4" width="16" height="10" rx="2.5"/><path d="M13 21h22M13 37h22"/><path d="M32 8.5h3.5"/>',
    botellas: '<rect x="14" y="17" width="20" height="27" rx="5.5"/><path d="M18 17v-3.5h12V17"/><rect x="17" y="7.5" width="14" height="6" rx="2"/><path d="M20 7.5c0-4.6 8-4.6 8 0"/><path d="M14 24h20"/>',
    vasos: '<rect x="9" y="8" width="24" height="5.5" rx="2.2"/><path d="M10.8 13.5h20.4l-2.4 28c-.1 1.5-1.2 2.5-2.7 2.5h-10.2c-1.5 0-2.6-1-2.7-2.5z"/><path d="M18.5 8V4.5h5"/><path d="M30.8 18.5h5.7c2.3 0 3.5 1.2 3.5 3.5v8c0 2.3-1.2 3.5-3.5 3.5h-6.8"/>',
    materos: '<rect x="9.5" y="12" width="29" height="32" rx="7"/><path d="M18.5 12V9c0-3 2.5-5 5.5-5s5.5 2 5.5 5v3"/><rect x="15" y="27.5" width="18" height="12" rx="3.5"/><path d="M15 32h18"/><path d="M9.5 21h29"/>',
    yerba: '<rect x="11" y="9" width="26" height="35" rx="3.5"/><path d="M11 16h26"/><path d="M24 39.5c-6.6-2.8-6.6-12.2 0-17 6.6 4.8 6.6 14.2 0 17z"/><path d="M24 39.5V29"/>',
    sets: '<rect x="6.5" y="18" width="35" height="9.5" rx="2"/><path d="M9 27.5V42c0 1.3.8 2.2 2.2 2.2h25.6c1.4 0 2.2-.9 2.2-2.2V27.5"/><path d="M24 18v26.2"/><path d="M24 18c-3.3-7.4-12.3-8.1-10.8-2 .7 2.5 6.3 2 10.8 2 4.5 0 10.1.5 10.8-2 1.5-6.1-7.5-5.4-10.8 2z"/>',
    accesorios: '<path d="M5.6 24.6 20.4 9.8c.5-.5 1.1-.8 1.8-.8H38c1.7 0 3 1.3 3 3v15.8c0 .7-.3 1.3-.8 1.8L25.4 44.2c-1.2 1.2-3 1.2-4.2 0L5.6 28.8c-1.2-1.2-1.2-3 0-4.2z"/><circle cx="32.5" cy="17.5" r="3"/>',
  };
  const iconoSvg = (id) => `<svg class="tarjeta-cat-icono" viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[id] || ICONOS.accesorios}</svg>`;

  /* ---------- Categorías ---------- */
  function armarCategorias() {
    $("#tarjetasCat").innerHTML = CATEGORIAS.map((c) => {
      return `<button class="tarjeta-cat" data-cat="${c.id}" aria-pressed="${c.id === estado.cat}">
        ${iconoSvg(c.id)}<span class="tarjeta-cat-nombre">${esc(c.nombre)}</span>
      </button>`;
    }).join("");
    $("#tarjetasCat").addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      elegirCat(b.dataset.cat);
      $("#catalogo").scrollIntoView({ behavior: "smooth" });
    });

    const chips = [{ id: "todos", nombre: "Todos" }, ...CATEGORIAS];
    $("#chips").innerHTML = chips.map((c) => `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${c.id === estado.cat}">${esc(c.nombre)}</button>`).join("");
    $("#chips").addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]");
      if (b) elegirCat(b.dataset.cat);
    });
  }

  function elegirCat(id) {
    estado.cat = id;
    document.querySelectorAll("#chips .chip").forEach((c) => c.setAttribute("aria-selected", c.dataset.cat === id));
    document.querySelectorAll("#tarjetasCat .tarjeta-cat").forEach((c) => c.setAttribute("aria-pressed", c.dataset.cat === id));
    pintarGrilla();
  }

  /* ---------- Grilla ---------- */
  const normalizar = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const ordenCat = Object.fromEntries(CATEGORIAS.map((c, i) => [c.id, i]));

  function filtrados() {
    const q = normalizar(estado.q.trim());
    let lista = PRODUCTOS.filter((p) => estado.cat === "todos" || p.cat === estado.cat);
    if (q) {
      lista = lista.filter((p) => {
        const texto = normalizar([p.nombre, p.desc, nombreCat[p.cat], ...(p.variantes || []).map((v) => v.nombre)].join(" "));
        return q.split(/\s+/).every((w) => texto.includes(w));
      });
    }
    const minimo = (p) => (p.sinStock ? Infinity : Math.min(p.precio, ...preciosVariantes(p)));
    if (estado.orden === "menor") return [...lista].sort((a, b) => minimo(a) - minimo(b));
    if (estado.orden === "mayor") return [...lista].sort((a, b) => (b.sinStock ? -1 : minimo(b)) - (a.sinStock ? -1 : minimo(a)));
    return [...lista].sort((a, b) =>
      (a.sinStock - b.sinStock) ||
      (estado.cat === "todos" ? ((b.destacado ? 1 : 0) - (a.destacado ? 1 : 0)) : 0) ||
      (ordenCat[a.cat] - ordenCat[b.cat]));
  }

  function variantesHtml(p, vi, compacto = false) {
    const vs = p.variantes || [];
    if (!vs.length) return "";
    const conColor = vs.every((v) => v.color);
    if (conColor) {
      return vs.map((v, i) => `<button class="var" style="--c:${v.color}" data-var="${i}" aria-pressed="${i === vi}" aria-label="${esc(v.nombre)}" title="${esc(v.nombre)}"></button>`).join("")
        + `<span class="var-nombre">${esc(vs[vi].nombre)}</span>`;
    }
    const max = compacto ? 3 : vs.length;
    return vs.slice(0, max).map((v, i) => `<button class="var-texto" data-var="${i}" aria-pressed="${i === vi}">${esc(v.nombre)}</button>`).join("")
      + (vs.length > max ? `<button class="var-texto mas" data-abrir>+${vs.length - max}</button>` : "");
  }

  function tarjeta(p) {
    const vi = estado.sel[p.id] || 0;
    const sello = p.sinStock ? `<span class="sello gris">Sin stock</span>` : p.destacado ? `<span class="sello">Destacado</span>` : "";
    const masFotos = p.fotos.length > 1 ? `<span class="n-fotos">${p.fotos.length} fotos</span>` : "";
    return `<article class="producto${p.sinStock ? " agotado-card" : ""}" data-id="${p.id}">
      <button class="producto-img" data-abrir aria-label="Ver ${esc(p.nombre)}">${imagen(p, vi)}${sello}${masFotos}</button>
      <div class="producto-info">
        <p class="producto-cat">${esc(nombreCat[p.cat])}</p>
        <h3 data-abrir>${esc(p.nombre)}</h3>
        <div class="variantes">${variantesHtml(p, vi, true)}</div>
        <div class="producto-pie">
          <p class="precio">${precioHtml(p, vi)}</p>
          ${p.sinStock
            ? `<button class="agregar consultar" data-consultar>Consultar</button>`
            : `<button class="agregar" data-agregar>Agregar</button>`}
        </div>
      </div>
    </article>`;
  }

  function pintarGrilla() {
    const lista = filtrados();
    $("#grilla").innerHTML = lista.map(tarjeta).join("");
    $("#vacio").hidden = lista.length > 0;
  }

  const consultaSinStock = (p) => abrirWa(`¡Hola Mateate! Vi que el ${p.nombre} está sin stock. ¿Saben cuándo vuelve a entrar?`);

  function armarGrilla() {
    $("#grilla").addEventListener("click", (e) => {
      const card = e.target.closest(".producto");
      if (!card) return;
      const p = porId[card.dataset.id];
      const varBtn = e.target.closest("[data-var]");
      if (varBtn) {
        estado.sel[p.id] = +varBtn.dataset.var;
        card.outerHTML = tarjeta(p);
        return;
      }
      if (e.target.closest("[data-consultar]")) { consultaSinStock(p); return; }
      if (e.target.closest("[data-agregar]")) {
        agregar(p.id, estado.sel[p.id] || 0, 1);
        const b = e.target.closest("[data-agregar]");
        b.textContent = "✓ Sumado"; b.classList.add("listo");
        setTimeout(() => { b.textContent = "Agregar"; b.classList.remove("listo"); }, 1400);
        return;
      }
      if (e.target.closest("[data-abrir]")) abrirDetalle(p.id);
    });

    let t;
    $("#buscar").addEventListener("input", (e) => {
      clearTimeout(t);
      t = setTimeout(() => { estado.q = e.target.value; pintarGrilla(); }, 120);
    });
    $("#orden").addEventListener("change", (e) => { estado.orden = e.target.value; pintarGrilla(); });
  }

  /* ---------- Detalle ---------- */
  const det = { id: null, vi: 0, cant: 1, foto: 0 };

  function pintarDetalle() {
    const p = porId[det.id];
    $("#detalleImg").innerHTML = `<div class="detalle-foto">${imagen(p, det.vi, det.foto, "eager")}</div>` + (p.fotos.length > 1
      ? `<div class="miniaturas">${p.fotos.map((f, i) => `<button data-foto="${i}" aria-pressed="${i === det.foto}" aria-label="Foto ${i + 1}">${imgHtml(f, "")}</button>`).join("")}</div>`
      : "");
    $("#detalleCat").textContent = nombreCat[p.cat];
    $("#detalleNombre").textContent = p.nombre;
    $("#detallePrecio").innerHTML = precioHtml(p, det.vi);
    $("#detalleDesc").textContent = p.desc;
    $("#detalleVar").innerHTML = variantesHtml(p, det.vi);
    $("#detCant").textContent = det.cant;
    $("#detAgregar").textContent = p.sinStock ? "Consultar por WhatsApp" : "Agregar al pedido";
    $("#detalle .cantidad").hidden = !!p.sinStock;
  }

  function abrirDetalle(id) {
    const p = porId[id];
    det.id = id; det.vi = estado.sel[id] || 0; det.cant = 1; det.foto = fotoIndice(p, det.vi);
    pintarDetalle();
    $("#detalle").showModal();
  }

  function armarDetalle() {
    const d = $("#detalle");
    d.addEventListener("click", (e) => {
      if (e.target === d || e.target.closest("[data-cerrar]")) { d.close(); return; }
      const v = e.target.closest("[data-var]");
      if (v) {
        const p = porId[det.id];
        det.vi = +v.dataset.var; estado.sel[det.id] = det.vi;
        if (p.variantes[det.vi].foto) det.foto = fotoIndice(p, det.vi);
        pintarDetalle(); pintarGrilla();
        return;
      }
      const f = e.target.closest("[data-foto]");
      if (f) { det.foto = +f.dataset.foto; pintarDetalle(); }
    });
    $("#detMenos").addEventListener("click", () => { det.cant = Math.max(1, det.cant - 1); $("#detCant").textContent = det.cant; });
    $("#detMas").addEventListener("click", () => { det.cant = Math.min(20, det.cant + 1); $("#detCant").textContent = det.cant; });
    $("#detAgregar").addEventListener("click", () => {
      const p = porId[det.id];
      if (p.sinStock) { consultaSinStock(p); return; }
      agregar(det.id, det.vi, det.cant);
      d.close();
    });
  }

  /* ---------- Pedido ---------- */
  function agregar(id, vi, cant) {
    const item = pedido.find((i) => i.id === id && i.vi === vi);
    if (item) item.cant = Math.min(20, item.cant + cant);
    else pedido.push({ id, vi, cant });
    guardar();
    pintarPedido();
    const c = $("#contador");
    c.classList.remove("salto"); void c.offsetWidth; c.classList.add("salto");
    aviso(`Sumaste ${porId[id].nombre} a tu pedido`);
  }

  const totalPedido = () => pedido.reduce((s, i) => s + precioDe(porId[i.id], i.vi) * i.cant, 0);
  const nombreVar = (p, vi) => (p.variantes && p.variantes.length > 1 ? p.variantes[vi]?.nombre : "");

  function pintarPedido() {
    const n = pedido.reduce((s, i) => s + i.cant, 0);
    const c = $("#contador");
    c.hidden = n === 0; c.textContent = n;

    if (!pedido.length) {
      $("#pedidoLista").innerHTML = `<div class="pedido-vacio"><img src="assets/logo.png" alt="" width="120" height="120"><p>Tu pedido está vacío.</p><button class="btn btn-verde" data-ir-catalogo>Ver catálogo</button></div>`;
      $("#pedidoPie").hidden = true;
      return;
    }
    $("#pedidoPie").hidden = false;
    $("#pedidoLista").innerHTML = pedido.map((i, idx) => {
      const p = porId[i.id];
      const v = nombreVar(p, i.vi);
      const pu = precioDe(p, i.vi);
      return `<div class="item" data-idx="${idx}">
        <div class="item-img">${imagen(p, i.vi)}</div>
        <div><h4>${esc(p.nombre)}</h4><small>${v ? esc(v) + " · " : ""}${pesos(pu)} c/u</small></div>
        <div class="item-der">
          <b>${pesos(pu * i.cant)}</b>
          <div class="cantidad"><button data-menos aria-label="${i.cant === 1 ? "Quitar" : "Uno menos"}">${i.cant === 1 ? "🗑" : "−"}</button><output>${i.cant}</output><button data-mas aria-label="Uno más">+</button></div>
        </div>
      </div>`;
    }).join("");
    $("#total").textContent = pesos(totalPedido());
  }

  function abrirPedido() {
    $("#pedido").classList.add("abierto");
    $("#pedido").setAttribute("aria-hidden", "false");
    $("#velo").hidden = false;
    document.body.style.overflow = "hidden";
    $("#cerrarPedido").focus();
  }
  function cerrarPedido() {
    $("#pedido").classList.remove("abierto");
    $("#pedido").setAttribute("aria-hidden", "true");
    $("#velo").hidden = true;
    document.body.style.overflow = "";
  }

  function mensajePedido() {
    const lineas = pedido.map((i) => {
      const p = porId[i.id];
      const v = nombreVar(p, i.vi);
      return `• ${i.cant} x ${p.nombre}${v ? ` (${v})` : ""} — ${pesos(precioDe(p, i.vi) * i.cant)}`;
    });
    const nombre = $("#cliNombre").value.trim();
    const entrega = document.querySelector('input[name="entrega"]:checked')?.value || "";
    return [
      "¡Hola Mateate! 🧉 Quiero hacer este pedido:",
      "",
      ...lineas,
      "",
      `*Total: ${pesos(totalPedido())}*`,
      `Entrega: ${entrega}`,
      nombre ? `Nombre: ${nombre}` : "",
      "",
      "¿Me confirman stock y cómo pago?",
    ].filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n");
  }

  function armarPedido() {
    $("#abrirPedido").addEventListener("click", abrirPedido);
    $("#cerrarPedido").addEventListener("click", cerrarPedido);
    $("#velo").addEventListener("click", cerrarPedido);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarPedido(); });

    $("#pedidoLista").addEventListener("click", (e) => {
      if (e.target.closest("[data-ir-catalogo]")) { cerrarPedido(); $("#catalogo").scrollIntoView({ behavior: "smooth" }); return; }
      const fila = e.target.closest(".item");
      if (!fila) return;
      const i = pedido[+fila.dataset.idx];
      if (e.target.closest("[data-mas]")) i.cant = Math.min(20, i.cant + 1);
      else if (e.target.closest("[data-menos]")) {
        i.cant -= 1;
        if (i.cant <= 0) pedido.splice(+fila.dataset.idx, 1);
      } else return;
      guardar();
      pintarPedido();
    });

    $("#enviarWa").addEventListener("click", () => {
      if (!pedido.length) return;
      abrirWa(mensajePedido());
    });
  }

  /* ---------- Inicio ---------- */
  armarFijos();
  armarCategorias();
  armarGrilla();
  armarDetalle();
  armarPedido();
  pintarGrilla();
  pintarPedido();
})();
