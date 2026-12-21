// Datos de contacto de Surf Co. Todos los botones y formularios del sitio usan estos valores.
// Número en formato internacional para wa.me: 54 + 9 (celular) + código de área sin 0 + número sin 15.
export const WHATSAPP_NUMBER = "5491131631916";
export const CONTACT_EMAIL = "surf.mktd@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/surfcompany.ar/";

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

// Abre WhatsApp con la consulta escrita. Si el navegador bloquea la pestaña nueva, navega en la misma.
export function openWhatsapp(text: string) {
  const url = whatsappLink(text);
  // Sin "noopener" en las opciones: con él, window.open devuelve null siempre y se abriría dos veces.
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.href = url;
}

// Arma el mensaje con los campos completados, salteando los vacíos.
export function formatLead(title: string, fields: [label: string, value: unknown][]) {
  const lines = fields
    .filter(([, v]) => typeof v === "string" && v.trim() !== "")
    .map(([label, v]) => `${label}: ${(v as string).trim()}`);
  return [title, "", ...lines].join("\n");
}
