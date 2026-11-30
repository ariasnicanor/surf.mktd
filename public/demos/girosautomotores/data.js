/* Datos de Giros Automotores, compartidos por la vitrina (index.html) y el panel (admin.html).
   Demo sin base de datos: el panel guarda los cambios en localStorage de este navegador y la vitrina los lee.
   Con Supabase, load/save/addLead pasan a leer y escribir las tablas; el resto de la página no cambia. */
window.GIROS = (() => {
  const KEY = "giros-db-v1", LEADS = "giros-leads-v1";
  const DEFAULTS = {
    featured: 1,
    cars: [
      {id:1, b:"Volkswagen", m:"Amarok V6 Extreme", f:"diesel", tr:"Automática", dt:"4x4", body:"Pickup", img:["amarok-1"], eq:["Motor V6 3.0 TDI","Caja automática de 8 marchas","Tracción integral 4Motion","Versión Extreme, tope de gama"]},
      {id:2, b:"Fiat", m:"Toro", body:"Pickup", img:["toro-1"], eq:[]},
      {id:3, b:"Chery", m:"Tiggo 5", f:"gasoline", body:"SUV", img:["tiggo5-1"], eq:[]},
      {id:4, b:"Honda", m:"Civic LX", f:"gasoline", body:"Sedán", img:["civic-1"], eq:["Versión LX"]},
      {id:5, b:"Toyota", m:"Yaris", f:"gasoline", body:"Hatchback", img:["yaris-1"], eq:[]},
      {id:6, b:"Ford", m:"EcoSport", body:"SUV", img:["ecosport-1"], eq:[]},
      {id:7, b:"Volkswagen", m:"Saveiro", f:"gasoline", body:"Pickup", img:["saveiro-1"], eq:[]},
      {id:8, b:"Fiat", m:"Uno", f:"gasoline", body:"Hatchback", img:["uno-1"], eq:[]},
      {id:9, b:"Fiat", m:"Fiorino", f:"gasoline", body:"Utilitario", img:["fiorino-1"], eq:[]},
      {id:10, b:"Moto Morini", m:"Alltrhike 450", f:"gasoline", body:"Moto", img:["morini-1"], eq:[]}
    ],
    // asesores: teléfono de 10 dígitos (característica + número, sin 0 ni 15)
    adv: [
      {id:1, n:"Jorge Rodriguez", phone:"2664644302", on:true},
      {id:2, n:"Gabriel Valli", phone:"2664224409", on:true}
    ],
    cfg: {city:"San Luis", addr:"La Rioja 457", heroA:"Tu próximo auto,", heroB:"a un giro de llave.",
      lead:"Mirá los vehículos en exhibición, compará modelos y hablá directo con Jorge o Gabriel por WhatsApp. Tomamos tu usado como parte de pago.",
      ig:"", fb:""}
  };
  const clone = o => JSON.parse(JSON.stringify(o));
  const defaults = () => clone(DEFAULTS);
  function load(){
    try{
      const s = JSON.parse(localStorage.getItem(KEY));
      if(s && Array.isArray(s.cars)){ const d = defaults(); return {...d, ...s, cfg:{...d.cfg, ...(s.cfg||{})}} }
    }catch{}
    return defaults();
  }
  const save = db => localStorage.setItem(KEY, JSON.stringify(db));   // tira error si no hay espacio
  const reset = () => { localStorage.removeItem(KEY); localStorage.removeItem(LEADS) };
  // formato de un asesor para mostrar y enlazar
  function adv(a){
    const d = String(a.phone||"").replace(/\D/g,"").replace(/^0/,"").slice(-10);
    const ini = a.n.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join("");
    return {...a, ini, wa:"549"+d, tel:"+54"+d, show:d.replace(/^(\d{3})(\d{3})(\d{4})$/,"$1 $2-$3")};
  }
  // consultas: cada toque de WhatsApp en la vitrina queda registrado (qué auto y con qué asesor)
  function leads(){
    let l; try{ l = JSON.parse(localStorage.getItem(LEADS)) }catch{}
    if(!Array.isArray(l)){
      const h = 36e5, now = Date.now();
      l = [  // ejemplos para que el panel no arranque vacío
        {t:now-1.2*h, adv:"Jorge Rodriguez", car:"Volkswagen Amarok V6 Extreme", carId:1, type:"auto", st:"nueva", ex:true},
        {t:now-3.5*h, adv:"Gabriel Valli", car:"Fiat Toro", carId:2, type:"auto", st:"nueva", ex:true},
        {t:now-7*h, adv:"Jorge Rodriguez", car:null, type:"permuta", msg:"Quiere entregar un Gol Trend 2015 por la Saveiro", st:"seguimiento", ex:true},
        {t:now-26*h, adv:"Gabriel Valli", car:"Honda Civic LX", carId:4, type:"auto", st:"seguimiento", ex:true},
        {t:now-30*h, adv:"Jorge Rodriguez", car:"Volkswagen Amarok V6 Extreme", carId:1, type:"auto", st:"vendida", ex:true},
        {t:now-52*h, adv:"Gabriel Valli", car:"Toyota Yaris", carId:5, type:"auto", st:"descartada", ex:true}
      ];
      try{ localStorage.setItem(LEADS, JSON.stringify(l)) }catch{}
    }
    return l;
  }
  const saveLeads = l => { try{ localStorage.setItem(LEADS, JSON.stringify(l)) }catch{} };
  const addLead = x => { const l = leads(); l.unshift({t:Date.now(), st:"nueva", ...x}); saveLeads(l.slice(0,300)) };
  return {KEY, LEADS, defaults, load, save, reset, adv, leads, saveLeads, addLead};
})();
