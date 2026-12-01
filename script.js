// 1. PERSONALIZA AQUÍ TUS 25 SORPRESAS
const sorpresas = [
  { dia: 1, titulo: "El inicio de diciembre", mensaje: "Hoy empieza nuestra cuenta regresiva favorita. Gracias por iluminar cada uno de mis días." },
  { dia: 2, titulo: "Nuestra canción", mensaje: "Escucha esta canción pensando en nuestro primer encuentro.", link: "https://open.spotify.com" },
  { dia: 3, titulo: "Vale por un café", mensaje: "Este cupón es válido por una tarde de café y postre donde tú elijas." },
  // Agrega los días 4 al 25 con el mismo formato...
];

// Rellenar automáticamente hasta el día 25 si faltan elementos
for (let i = sorpresas.length + 1; i <= 25; i++) {
  sorpresas.push({
    dia: i,
    titulo: `Sorpresa del Día ${i}`,
    mensaje: `Aquí va tu mensaje especial, recuerdo o vale secreto para el ${i} de diciembre.`
  });
}

// 2. CONFIGURACIÓN DE FECHA (Diciembre 2026)
// Para probar todas las casillas antes de diciembre, cambia MODO_PRUEBA a true
const MODO_PRUEBA = false; 
const hoy = new Date();
const esDiciembre = hoy.getMonth() === 11; // 11 = Diciembre en JS
const diaActual = MODO_PRUEBA ? 25 : (esDiciembre ? hoy.getDate() : 1);

// Guardar progreso en el navegador
let abiertas = JSON.parse(localStorage.getItem('adviento_abiertas')) || [];

// 3. GENERAR LUCES NAVIDEÑAS
const lightsContainer = document.getElementById('lights');
const colores = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#ff924c'];
for (let i = 0; i < 28; i++) {
  const bulb = document.createElement('div');
  bulb.className = 'bulb';
  bulb.style.backgroundColor = colores[i % colores.length];
  bulb.style.boxShadow = `0 0 10px ${colores[i % colores.length]}`;
  bulb.style.animationDelay = `${(i % 5) * 0.3}s`;
  lightsContainer.appendChild(bulb);
}

// 4. RENDERIZAR CUADRÍCULA DE 25 DÍAS
const grid = document.getElementById('calendar-grid');

function renderGrid() {
  grid.innerHTML = '';
  sorpresas.forEach(item => {
    const card = document.createElement('div');
    const desbloqueada = item.dia <= diaActual;
    const yaAbierta = abiertas.includes(item.dia);

    card.className = `day-card ${desbloqueada ? 'unlocked' : 'locked'} ${yaAbierta ? 'opened' : ''}`;
    
    let estadoTexto = '🔒 Bloqueada';
    let icono = '🔒';
    if (yaAbierta) {
      estadoTexto = 'Abierta · Ver de nuevo';
      icono = '✨';
    } else if (desbloqueada) {
      estadoTexto = '¡Lista para abrir!';
      icono = '🎁';
    }

    card.innerHTML = `
      <div class="day-top">
        <span>${item.dia}</span>
        <span>${icono}</span>
      </div>
      <div class="day-status">${estadoTexto}</div>
    `;

    if (desbloqueada) {
      card.addEventListener('click', () => abrirSorpresa(item));
    }
    grid.appendChild(card);
  });

  actualizarProgreso();
}

function abrirSorpresa(item) {
  if (!abiertas.includes(item.dia)) {
    abiertas.push(item.dia);
    localStorage.setItem('adviento_abiertas', JSON.stringify(abiertas));
    renderGrid();
  }

  document.getElementById('modal-day').textContent = `Día ${item.dia} de Diciembre`;
  document.getElementById('modal-title').textContent = item.titulo;
  document.getElementById('modal-body').textContent = item.mensaje;
  
  const extra = document.getElementById('modal-extra');
  extra.innerHTML = item.link 
    ? `<br><a href="${item.link}" target="_blank" class="btn-primary" style="display:inline-block;margin-top:12px;text-decoration:none;">Abrir enlace</a>` 
    : '';

  document.getElementById('modal').classList.add('active');
}

function actualizarProgreso() {
  const count = abiertas.length;
  document.getElementById('opened-count').textContent = count;
  document.getElementById('progress-fill').style.width = `${(count / 25) * 100}%`;
  document.getElementById('fecha-actual-texto').textContent = 
    `Hoy es ${hoy.getDate()} de diciembre · Tienes ${diaActual} casilla(s) desbloqueada(s).`;
}

// 5. CONTADOR REGRESIVO HACIA LA MEDIANOCHE
function actualizarContador() {
  const ahora = new Date();
  const manana = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + 1, 0, 0, 0);
  const diff = manana - ahora;

  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = '00';
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}

setInterval(actualizarContador, 1000);
actualizarContador();
renderGrid();

// Eventos de botones
document.getElementById('close-modal').addEventListener('click', () => {
  document.getElementById('modal').classList.remove('active');
});

document.getElementById('btn-hoy').addEventListener('click', () => {
  const sorpresaHoy = sorpresas.find(s => s.dia === diaActual);
  if (sorpresaHoy) abrirSorpresa(sorpresaHoy);
});