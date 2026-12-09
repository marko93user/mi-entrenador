// app.js — Lógica de la aplicación
const K = {
  hoy:"me_hoy", ent:"me_ent", dieta:"me_dieta", custom:"me_custom",
  nivel:"me_nivel", histNivel:"me_hist_nivel", config:"me_config", extra:"me_extra"
};

function load(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}}
function loadObj(k){try{return JSON.parse(localStorage.getItem(k))||null}catch{return null}}
function save(k,v){localStorage.setItem(k,JSON.stringify(v))}
function hoyISO(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function diasEntre(f1,f2){const d1=new Date(f1),d2=new Date(f2);return Math.round((d2-d1)/(1000*60*60*24))}

// ========== CONFIGURACIÓN ==========
function getConfig(){
  return loadObj(K.config) || {plantilla:"full_body_3d", lugar:"casa_propia", nivel:1};
}
function setConfig(c){save(K.config,c)}

// ========== RACHA ==========
function calcularRacha(){
  const datos = load(K.hoy);
  if(!datos.length) return 0;
  const fechas = [...new Set(datos.map(d=>d.fecha))].sort();
  let racha = 1;
  for(let i=fechas.length-1; i>0; i--){
    const diff = diasEntre(fechas[i-1], fechas[i]);
    if(diff === 1) racha++;
    else break;
  }
  return racha;
}

function mejorRacha(){
  const datos = load(K.hoy);
  if(!datos.length) return 0;
  const fechas = [...new Set(datos.map(d=>d.fecha))].sort();
  let max = 1, actual = 1;
  for(let i=1; i<fechas.length; i++){
    if(diasEntre(fechas[i-1], fechas[i]) === 1) actual++;
    else actual = 1;
    if(actual > max) max = actual;
  }
  return max;
}

// ========== HOY ==========
function guardarHoy(){
  const e = {
    fecha: document.getElementById('fecha').value,
    peso: parseFloat(document.getElementById('peso').value)||null,
    cintura: parseFloat(document.getElementById('cintura').value)||null,
    dolor: parseInt(document.getElementById('dolor').value)||0,
    adormecimiento: document.getElementById('adormecimiento').value,
    sueno: parseFloat(document.getElementById('sueno').value)||null,
    proteina: parseInt(document.getElementById('proteina').value)||0,
    pasos: parseInt(document.getElementById('pasos').value)||0,
    notas: document.getElementById('notas').value.trim()
  };
  if(!e.fecha){alert('Pon fecha');return}
  let d = load(K.hoy);
  const i = d.findIndex(x=>x.fecha===e.fecha);
  if(i>=0) d[i]=e; else d.push(e);
  d.sort((a,b)=>a.fecha.localeCompare(b.fecha));
  save(K.hoy,d);
  document.getElementById('msg-hoy').textContent='✓ Guardado';
  setTimeout(()=>document.getElementById('msg-hoy').textContent='',2000);
  renderHoy(); renderProgreso(); renderNivel();
}

function renderHoy(){
  const d = load(K.hoy).slice().reverse().slice(0,5);
  const c = document.getElementById('lista-hoy');
  if(!d.length){c.innerHTML='<p style="color:var(--muted);font-size:13px">Sin registros.</p>';return}
  c.innerHTML = d.map(x=>{
    const p=[];
    if(x.peso)p.push('Peso '+x.peso+' kg');
    if(x.dolor!==undefined)p.push('Dolor '+x.dolor+'/10');
    if(x.adormecimiento==='si')p.push('⚠ Adormecimiento');
    if(x.pasos)p.push('Pasos '+x.pasos);
    return '<div class="entry"><div class="date">'+x.fecha+'</div>'+p.join(' · ')+'</div>';
  }).join('');
}

function registrarPausa(){
  const d = load(K.hoy);
  const hoy = hoyISO();
  let e = d.find(x=>x.fecha===hoy);
  if(!e){e={fecha:hoy,dolor:0,adormecimiento:'no',pausas:0};d.push(e)}
  e.pausas = (e.pausas||0)+1;
  save(K.hoy,d);
  document.getElementById('msg-pausa').textContent='✓ Pausa registrada. Total hoy: '+e.pausas;
  setTimeout(()=>document.getElementById('msg-pausa').textContent='',3000);
}

// ========== ENTRENO ==========
function getLugarActual(){return getConfig().lugar}
function getPatronesHoy(){
  const cfg = getConfig();
  const plan = PLANTILLAS_PLAN[cfg.plantilla];
  const dias = ['domingo','lunes','martes','miercoles','jueves','viernes','sabado'];
  const hoy = dias[new Date().getDay()];
  const dia = plan.dias[hoy];
  if(!dia || dia.tipo!=='fuerza') return [];
  return dia.patrones;
}

function renderEntreno(){
  const lugar = getLugarActual();
  const perfil = PERFILES_LUGAR[lugar];
  const patrones = getPatronesHoy();
  const c = document.getElementById('entreno-patrones');
  if(!patrones.length){
    c.innerHTML = '<p style="color:var(--muted);font-size:13px">Hoy no es día de fuerza. Ve a "Más" para ver el plan semanal.</p>';
    return;
  }
  c.innerHTML = patrones.map(p=>{
    const opciones = perfil.patrones[p] || [];
    return '<div class="card" style="margin-bottom:10px">'+
      '<h3 style="text-transform:capitalize">'+p+'</h3>'+
      '<select id="sel-'+p+'" style="margin-bottom:6px">'+
      opciones.map((o,i)=>'<option value="'+i+'">'+o.n+'</option>').join('')+
      '</select>'+
      '<button class="secondary small" onclick="verVariantes(\''+p+'\')">Ver variantes</button>'+
      '<div id="var-'+p+'" style="display:none;margin-top:8px"></div>'+
      '</div>';
  }).join('');
}

function verVariantes(patron){
  const lugar = getLugarActual();
  const perfil = PERFILES_LUGAR[lugar];
  const todas = [];
  // Incluir variantes del mismo perfil y de otros perfiles compatibles
  Object.values(PERFILES_LUGAR).forEach(p=>{
    if(p.patrones[patron]) todas.push(...p.patrones[patron]);
  });
  const c = document.getElementById('var-'+patron);
  c.style.display = 'block';
  c.innerHTML = '<p style="font-size:12px;color:var(--muted);margin-bottom:6px">Elige una alternativa:</p>'+
    todas.map((o,i)=>'<button class="secondary small" style="margin-bottom:4px" onclick="seleccionarVariante(\''+patron+'\','+i+')">'+o.n+'</button>').join('');
}

function seleccionarVariante(patron, idx){
  // Buscar la variante en todos los perfiles
  const todas = [];
  Object.values(PERFILES_LUGAR).forEach(p=>{
    if(p.patrones[patron]) todas.push(...p.patrones[patron]);
  });
  const v = todas[idx];
  const sel = document.getElementById('sel-'+patron);
  if(sel && v){
    // Añadir opción si no existe
    let existe = false;
    for(let opt of sel.options){if(opt.text===v.n){existe=true;sel.value=opt.value;break}}
    if(!existe){
      const opt = document.createElement('option');
      opt.text = v.n; opt.value = sel.options.length;
      sel.add(opt); sel.value = sel.options.length-1;
    }
  }
  document.getElementById('var-'+patron).style.display='none';
}

function guardarSesionCompleta(){
  const patrones = getPatronesHoy();
  const lugar = getLugarActual();
  const d = load(K.ent);
  const fecha = hoyISO();
  patrones.forEach(p=>{
    const sel = document.getElementById('sel-'+p);
    if(!sel) return;
    const nombre = sel.options[sel.selectedIndex].text;
    d.push({fecha, ejercicio:nombre, patron:p, lugar, series:[{reps:0,peso:0,rpe:7}]});
  });
  save(K.ent,d);
  document.getElementById('msg-ent').textContent='✓ Sesión guardada';
  setTimeout(()=>document.getElementById('msg-ent').textContent='',2000);
  renderProgreso(); renderNivel();
}

// ========== ACTIVIDAD EXTRA ==========
function renderExtraSelect(){
  const sel = document.getElementById('extra-tipo');
  if(sel) sel.innerHTML = ACTIVIDADES_EXTRA.map((a,i)=>'<option value="'+i+'">'+a.n+' (MET '+a.met+')</option>').join('');
}

function calcularExtra(){
  const idx = parseInt(document.getElementById('extra-tipo').value);
  const act = ACTIVIDADES_EXTRA[idx];
  const min = parseFloat(document.getElementById('extra-min').value)||0;
  const peso = 72; // peso por defecto, se puede leer del último registro
  const kcal = act.met * peso * (min/60);
  document.getElementById('extra-resultado').textContent = '→ ~'+Math.round(kcal)+' kcal estimadas';
  return {act, min, kcal};
}

function guardarExtra(){
  const {act, min, kcal} = calcularExtra();
  if(min<=0){alert('Duración inválida');return}
  const d = load(K.extra);
  d.push({fecha:hoyISO(), actividad:act.n, minutos:min, kcal:Math.round(kcal)});
  save(K.extra,d);
  document.getElementById('msg-extra').textContent='✓ Extra registrado';
  setTimeout(()=>document.getElementById('msg-extra').textContent='',2000);
}

// ========== DIETA ==========
function getAlimentos(){return ALIMENTOS_BASE.concat(load(K.custom))}

function renderDieta(){
  const cats = ['Proteína','Carbohidrato','Verdura','Fruta','Grasa'];
  const catSel = document.getElementById('dieta-cat');
  if(catSel) catSel.innerHTML = cats.map(c=>'<button class="'+(c==='Proteína'?'active':'')+'" onclick="filtrarCat(\''+c+'\',this)">'+c+'</button>').join('');
  filtrarCat('Proteína');
}

function filtrarCat(cat, btn){
  if(btn){document.querySelectorAll('#dieta-cat button').forEach(b=>b.classList.remove('active'));btn.classList.add('active')}
  const alimentos = getAlimentos().filter(a=>a.cat===cat);
  const c = document.getElementById('dieta-lista');
  c.innerHTML = alimentos.map(a=>'<div class="food-item" onclick="seleccionarAlimento(\''+a.n.replace(/'/g,"\\'")+'\')"><span>'+a.n+'</span><span class="kcal">'+a.k+' kcal</span></div>').join('');
}

function seleccionarAlimento(nombre){
  document.getElementById('dieta-nombre').value = nombre;
  actualizarMacros();
}

function actualizarMacros(){
  const nombre = document.getElementById('dieta-nombre').value;
  const a = getAlimentos().find(x=>x.n===nombre);
  if(!a){document.getElementById('dieta-resultado').textContent='—';return}
  const g = parseFloat(document.getElementById('dieta-cantidad').value)||100;
  const f = g/100;
  document.getElementById('dieta-resultado').innerHTML = '→ '+(a.k*f).toFixed(0)+' kcal · P '+(a.p*f).toFixed(1)+'g · C '+(a.c*f).toFixed(1)+'g · G '+(a.g*f).toFixed(1)+'g';
}

function agregarComida(){
  const nombre = document.getElementById('dieta-nombre').value;
  const a = getAlimentos().find(x=>x.n===nombre);
  if(!a){alert('Selecciona un alimento');return}
  const g = parseFloat(document.getElementById('dieta-cantidad').value)||100;
  const f = g/100;
  const d = load(K.dieta);
  d.push({fecha:hoyISO(),nombre,g,k:a.k*f,p:a.p*f,c:a.c*f,gr:a.g*f});
  save(K.dieta,d);
  document.getElementById('msg-dieta').textContent='✓ Añadido';
  setTimeout(()=>document.getElementById('msg-dieta').textContent='',2000);
  renderComidasHoy();
}

function renderComidasHoy(){
  const d = load(K.dieta).filter(x=>x.fecha===hoyISO());
  const c = document.getElementById('comidas-hoy');
  if(!d.length){c.innerHTML='<p style="color:var(--muted);font-size:13px">Sin comidas hoy.</p>';return}
  let total = {k:0,p:0,c:0,g:0};
  c.innerHTML = d.map(x=>{
    total.k+=x.k; total.p+=x.p; total.c+=x.c; total.g+=x.gr;
    return '<div class="stat"><span>'+x.nombre+' ('+x.g+'g)</span><span>'+x.k.toFixed(0)+' kcal</span></div>';
  }).join('');
  c.innerHTML += '<div style="border-top:1px solid var(--border);margin-top:8px;padding-top:8px">'+
    '<div class="stat"><span><strong>Total</strong></span><span><strong>'+total.k.toFixed(0)+' kcal</strong></span></div>'+
    '<div class="stat"><span>Proteína</span><span>'+total.p.toFixed(0)+'g</span></div>'+
    '<div class="stat"><span>Carbohidratos</span><span>'+total.c.toFixed(0)+'g</span></div>'+
    '<div class="stat"><span>Grasas</span><span>'+total.g.toFixed(0)+'g</span></div></div>';
}

// ========== PROGRESO ==========
function renderProgreso(){
  const hoy = load(K.hoy);
  const conPeso = hoy.filter(d=>d.peso);
  const conCintura = hoy.filter(d=>d.cintura);
  dibujarChart('chartPeso', conPeso.map(d=>d.peso), '#22c55e');
  dibujarChart('chartCintura', conCintura.map(d=>d.cintura), '#38bdf8');
  
  const res = document.getElementById('resumen-progreso');
  if(!hoy.length){res.innerHTML='<p style="color:var(--muted)">Sin datos.</p>';return}
  const ult = hoy[hoy.length-1];
  const prim = hoy[0];
  let html = '';
  if(ult.peso && prim.peso) html += '<div class="stat"><span>Peso inicial → actual</span><span>'+prim.peso+' → '+ult.peso+' kg</span></div>';
  if(ult.cintura && prim.cintura) html += '<div class="stat"><span>Cintura inicial → actual</span><span>'+prim.cintura+' → '+ult.cintura+' cm</span></div>';
  html += '<div class="stat"><span>Registros totales</span><span>'+hoy.length+'</span></div>';
  html += '<div class="stat"><span>Racha actual</span><span>🔥 '+calcularRacha()+'</span></div>';
  res.innerHTML = html;
}

function dibujarChart(id, vals, color){
  const canvas = document.getElementById(id);
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
  ctx.scale(dpr,dpr);
  const w = rect.width, h = rect.height;
  ctx.clearRect(0,0,w,h);
  if(!vals.length){ctx.fillStyle='#94a3b8';ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillText('Sin datos',w/2,h/2);return}
  const min = Math.min(...vals), max = Math.max(...vals);
  const rango = (max-min)||1;
  const pad = 10;
  const xStep = vals.length>1 ? (w-pad*2)/(vals.length-1) : 0;
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath();
  vals.forEach((v,i)=>{
    const x = pad + i*xStep;
    const y = h - pad - ((v-min)/rango)*(h-pad*2);
    if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  });
  ctx.stroke();
  ctx.fillStyle = color;
  vals.forEach((v,i)=>{
    const x = pad + i*xStep;
    const y = h - pad - ((v-min)/rango)*(h-pad*2);
    ctx.beginPath(); ctx.arc(x,y,3,0,Math.PI*2); ctx.fill();
  });
}

// ========== NIVELES ==========
function evaluarNivel(){
  const hoy = load(K.hoy);
  const cfg = getConfig();
  const nivel = cfg.nivel || 1;
  const hace14 = new Date(); hace14.setDate(hace14.getDate()-14);
  const hace14ISO = hace14.toISOString().slice(0,10);
  const recientes = hoy.filter(d=>d.fecha >= hace14ISO);
  
  let cumple = {dias: recientes.length >= 10, dolor: true, adormecimiento: true};
  recientes.forEach(d=>{
    if(d.dolor > 3) cumple.dolor = false;
    if(d.adormecimiento === 'si') cumple.adormecimiento = false;
  });
  
  const c = document.getElementById('compuerta');
  c.innerHTML = '<div class="stat"><span>Días registrados (últimos 14)</span><span class="'+(cumple.dias?'ok':'bad')+'">'+recientes.length+'/10</span></div>'+
    '<div class="stat"><span>Dolor lumbar ≤3/10</span><span class="'+(cumple.dolor?'ok':'bad')+'">'+(cumple.dolor?'✓':'✗')+'</span></div>'+
    '<div class="stat"><span>Sin adormecimiento</span><span class="'+(cumple.adormecimiento?'ok':'bad')+'">'+(cumple.adormecimiento?'✓':'✗')+'</span></div>';
  
  if(cumple.dias && cumple.dolor && cumple.adormecimiento){
    document.getElementById('msg-nivel').textContent = '✓ Cumples los requisitos para subir de nivel.';
  } else {
    document.getElementById('msg-nivel').textContent = 'Aún faltan criterios. Sigue registrando.';
  }
}

function subirNivel(){
  const cfg = getConfig();
  if(cfg.nivel < 4){
    cfg.nivel = (cfg.nivel||1)+1;
    setConfig(cfg);
    const hist = load(K.histNivel);
    hist.push({fecha:hoyISO(), nivel:cfg.nivel});
    save(K.histNivel,hist);
    renderNivel();
  }
}

function renderNivel(){
  const cfg = getConfig();
  const nivel = cfg.nivel || 1;
  const nombres = ['','Acondicionamiento','Desarrollo muscular','Recomposición','Acondicionamiento deportivo'];
  const c = document.getElementById('nivel-actual');
  c.innerHTML = '<div class="stat"><span><strong>Nivel '+nivel+'</strong></span><span>'+nombres[nivel]+'</span></div>'+
    '<div class="level-bar"><div style="width:'+(nivel/4*100)+'%"></div></div>';
}

// ========== EXPORTAR ==========
function exportarJSON(){
  const data = {
    hoy: load(K.hoy), ent: load(K.ent), dieta: load(K.dieta),
    custom: load(K.custom), config: getConfig(), extra: load(K.extra)
  };
  const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'mi-entrenador-'+hoyISO()+'.json';
  a.click();
}

function exportarCSV(){
  const d = load(K.hoy);
  if(!d.length){alert('Sin datos');return}
  const headers = ['fecha','peso','cintura','dolor','adormecimiento','sueno','proteina','pasos','notas'];
  const filas = [headers.join(',')].concat(d.map(x=>headers.map(h=>'"'+(x[h]||'')+'"').join(',')));
  const blob = new Blob([filas.join('\n')],{type:'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'mi-entrenador-'+hoyISO()+'.csv';
  a.click();
}

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('fecha').value = hoyISO();
  renderHoy();
  renderEntreno();
  renderDieta();
  renderProgreso();
  renderNivel();
  renderExtraSelect();
  evaluarNivel();
  renderComidasHoy();
  document.getElementById('racha-header').textContent = '🔥 '+calcularRacha();
});