/* ==========================================================================
   CONECTA PARQUES - LÓGICA SPA, SIMULACIONES DE IA Y GESTIÓN DE ESTADO
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DATOS FICTICIOS REALISTAS
  // --------------------------------------------------------------------------
  const INITIAL_NEWS = [
    {
      id: 'n1',
      title: 'Nueva ciclovía nocturna iluminada en Parque Zonal Huiracocha',
      category: 'Ciclismo',
      zone: 'Norte',
      date: 'Hoy · 08:30',
      summary: 'Se habilitaron 4.2 km de circuito seguro con iluminación LED y puntos de hidratación gratuitos hasta las 22:00.',
      details: 'El circuito cuenta con vigilancia municipal continua, estación básica de reparación de bicicletas en la puerta 2 y préstamo gratuito de cascos presentando DNI.',
      cost: 0,
      accessible: true
    },
    {
      id: 'n2',
      title: 'Clases abiertas de Tai Chi y estiramiento al aire libre',
      category: 'Deporte',
      zone: 'Centro',
      date: 'Hoy · 07:15',
      summary: 'Todos los sábados y domingos a las 08:00 en la explanada de los ficus del Parque Campo de Marte.',
      details: 'Actividad guiada por instructores comunitarios. No requiere inscripción previa ni experiencia; apta para adultos mayores y familias.',
      cost: 0,
      accessible: true
    },
    {
      id: 'n3',
      title: 'Avistamiento de aves y caminata botánica guiada',
      category: 'Naturaleza',
      zone: 'Sur',
      date: 'Ayer · 17:40',
      summary: 'Recorrido interpretativo por los humedales y bosque seco del Parque Ecológico Voces por el Clima.',
      details: 'Incluye préstamo de binoculares por turnos. Se recomienda llevar gorra, agua reutilizable y calzado cómodo.',
      cost: 5,
      accessible: false
    },
    {
      id: 'n4',
      title: 'Mantenimiento preventivo en cancha sintética N° 2',
      category: 'Aviso',
      zone: 'Centro',
      date: 'Ayer · 14:10',
      summary: 'La cancha N° 2 del Complejo Deportivo El Olivar permanecerá cerrada mañana de 08:00 a 13:00.',
      details: 'Se realizará cepillado de césped sintético y mejora de drenaje. Las canchas 1 y 3 operan con normalidad.',
      cost: 0,
      accessible: true
    },
    {
      id: 'n5',
      title: 'Feria vecinal de compostaje y huertos urbanos',
      category: 'Cultura',
      zone: 'Norte',
      date: 'Hace 2 días',
      summary: 'Intercambio de semillas, talleres prácticos de lombricultura y entrega gratuita de plantones aromáticos.',
      details: 'Organizado por colectivos ambientales del distrito en el anfiteatro verde del Parque Sinchi Roca.',
      cost: 0,
      accessible: true
    },
    {
      id: 'n6',
      title: 'Torneo relámpago de vóley mixto vecinal',
      category: 'Deporte',
      zone: 'Sur',
      date: 'Hace 2 días',
      summary: 'Inscripciones abiertas para equipos de barrio en el Polideportivo Villa María.',
      details: 'Categoría libre recreativa. Incluye arbitraje e hidratación. Cupo limitado a 12 equipos.',
      cost: 10,
      accessible: true
    }
  ];

  const INITIAL_SPACES = [
    {
      id: 's1',
      name: 'Parque Zonal Sinchi Roca',
      zone: 'Norte',
      activity: 'Naturaleza',
      costType: 'Gratis',
      costAmount: 0,
      availability: 'Disponible',
      hours: '06:00 - 21:00',
      capacity: 'Aforo actual: 35%',
      facilities: 'Laguna recreativa, zona de picnic, senderos accesibles, juegos infantiles.',
      accessible: true,
      durationRec: 2
    },
    {
      id: 's2',
      name: 'Circuito Ciclovía Costa Verde - Tramo Sur',
      zone: 'Sur',
      activity: 'Ciclismo',
      costType: 'Gratis',
      costAmount: 0,
      availability: 'Disponible',
      hours: '05:30 - 22:00',
      capacity: 'Tránsito fluido',
      facilities: 'Carril segregado de 8 km, miradores, estaciones de bombeo y bebederos.',
      accessible: true,
      durationRec: 2
    },
    {
      id: 's3',
      name: 'Complejo Deportivo Municipal El Olivar',
      zone: 'Centro',
      activity: 'Deporte',
      costType: 'Pago',
      costAmount: 15,
      availability: 'Aforo medio',
      hours: '07:00 - 22:00',
      capacity: 'Aforo actual: 68%',
      facilities: 'Canchas de fútbol 7, losas de básquet/vóley, vestuarios y cafetín saludable.',
      accessible: true,
      durationRec: 2
    },
    {
      id: 's4',
      name: 'Parque Ecológico Voces por el Clima',
      zone: 'Sur',
      activity: 'Naturaleza',
      costType: 'Pago',
      costAmount: 5,
      availability: 'Disponible',
      hours: '08:00 - 17:30',
      capacity: 'Aforo actual: 25%',
      facilities: 'Pabellones temáticos, senderos de flora nativa, zona de observación y biohuerto.',
      accessible: false,
      durationRec: 2
    },
    {
      id: 's5',
      name: 'Anfiteatro y Alameda Parque de la Exposición',
      zone: 'Centro',
      activity: 'Cultura',
      costType: 'Gratis',
      costAmount: 0,
      availability: 'Disponible',
      hours: '07:00 - 20:30',
      capacity: 'Aforo actual: 40%',
      facilities: 'Explanada cultural, jardines históricos, rampas universales y seguridad.',
      accessible: true,
      durationRec: 2
    },
    {
      id: 's6',
      name: 'Velódromo y Pista Atlética Norte',
      zone: 'Norte',
      activity: 'Ciclismo',
      costType: 'Pago',
      costAmount: 10,
      availability: 'Aforo medio',
      hours: '06:30 - 20:00',
      capacity: 'Aforo actual: 60%',
      facilities: 'Pista peraltada, carril de trote, alquiler de bicicletas y enfermería.',
      accessible: true,
      durationRec: 2
    }
  ];

  const INITIAL_NOTIFICATIONS = [
    { id: 'nt1', text: 'Nueva ciclovía nocturna habilitada en Parque Huiracocha.', time: 'Hace 25 min', read: false },
    { id: 'nt2', text: 'Recordatorio: Tienes una reserva mañana en Complejo El Olivar.', time: 'Hace 2 horas', read: false },
    { id: 'nt3', text: 'Alerta de IA: Posible cruce de horarios en tus reservas del sábado.', time: 'Hace 3 horas', read: false }
  ];

  // Reservas iniciales incluyen un conflicto intencional para demostrar la IA preventiva
  const INITIAL_BOOKINGS = [
    {
      id: 'b1',
      spaceId: 's3',
      spaceName: 'Complejo Deportivo Municipal El Olivar',
      activity: 'Cancha Fútbol 7 (Reserva grupal)',
      date: '2026-12-19',
      startHour: 10,
      endHour: 12,
      status: 'Confirmada'
    },
    {
      id: 'b2',
      spaceId: 's6',
      spaceName: 'Velódromo y Pista Atlética Norte',
      activity: 'Sesión libre de ciclismo',
      date: '2026-12-19',
      startHour: 11,
      endHour: 13,
      status: 'Confirmada'
    }
  ];

  const INITIAL_HISTORY = [
    { id: 'h1', spaceName: 'Parque Zonal Sinchi Roca', activity: 'Caminata matutina 5K', date: '2026-12-06', duration: '1h 30m' },
    { id: 'h2', spaceName: 'Circuito Ciclovía Costa Verde', activity: 'Ruta dominical en bicicleta', date: '2026-11-29', duration: '2h 15m' },
    { id: 'h3', spaceName: 'Parque Ecológico Voces por el Clima', activity: 'Taller de biohuerto', date: '2026-11-15', duration: '2h 00m' }
  ];

  const INITIAL_ROUTES = [
    { id: 'r1', name: 'Ruta Verde Matutina', distance: '4.5 km', difficulty: 'Baja (Accesible)', parks: 'Parque Sinchi Roca → Alameda Norte', frequency: '3 veces/semana' },
    { id: 'r2', name: 'Circuito Costero Sunset', distance: '8.2 km', difficulty: 'Media', parks: 'Malecón Sur → Tramo Ciclovía Costa Verde', frequency: 'Fines de semana' }
  ];

  // --------------------------------------------------------------------------
  // 2. ESTADO DE LA APLICACIÓN + PERSISTENCIA EN LOCALSTORAGE
  // --------------------------------------------------------------------------
  const STORAGE_KEY = 'conecta_parques_state_v1';

  const defaultState = {
    aiRecEnabled: true,
    preferences: {
      interests: ['Deporte', 'Naturaleza', 'Ciclismo'],
      freeOnly: false,
      accessibleOnly: false,
      zone: 'Todas'
    },
    dismissedRecIds: [],
    recOffset: 0,
    compareIds: ['s1', 's3'],
    bookings: INITIAL_BOOKINGS,
    ignoredConflictKey: null,
    notifications: INITIAL_NOTIFICATIONS,
    savedItineraries: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Fallback silencioso si el almacenamiento está restringido
    }
  }

  // Variables transitorias de UI
  let currentNewsCategory = 'Todas';
  let currentNewsSearch = '';
  let itinerarySeed = 0;
  let lastGeneratedItinerary = null;

  // --------------------------------------------------------------------------
  // 3. UTILIDADES DE INTERFAZ Y FEEDBACK (Visibilidad del estado del sistema)
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('system-toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3600);
  }

  function openModal({ title, bodyHtml, buttons = [] }) {
    const backdrop = document.getElementById('app-modal');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;

    const footer = document.getElementById('modal-footer');
    footer.innerHTML = '';
    buttons.forEach(btnCfg => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn ${btnCfg.className || 'btn-outline'}`;
      btn.textContent = btnCfg.label;
      btn.addEventListener('click', () => {
        if (btnCfg.onClick) btnCfg.onClick();
        if (btnCfg.closeOnClick !== false) closeModal();
      });
      footer.appendChild(btn);
    });

    backdrop.hidden = false;
    document.getElementById('btn-close-modal').focus();
  }

  function closeModal() {
    document.getElementById('app-modal').hidden = true;
  }

  // --------------------------------------------------------------------------
  // 4. NAVEGACIÓN SPA ENTRE LAS 3 INTERFACES
  // --------------------------------------------------------------------------
  function switchView(viewId) {
    document.querySelectorAll('.view-section').forEach(sec => {
      sec.hidden = sec.id !== viewId;
      sec.classList.toggle('active', sec.id === viewId);
    });
    document.querySelectorAll('.nav-btn').forEach(btn => {
      const isCurrent = btn.dataset.view === viewId;
      btn.classList.toggle('active', isCurrent);
      if (isCurrent) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 5. NOTIFICACIONES
  // --------------------------------------------------------------------------
  function renderNotifications() {
    const list = document.getElementById('notifications-list');
    const badge = document.getElementById('notif-count');
    const unreadCount = state.notifications.filter(n => !n.read).length;

    badge.textContent = unreadCount;
    badge.hidden = unreadCount === 0;

    if (state.notifications.length === 0) {
      list.innerHTML = '<li class="notif-item">No tienes notificaciones pendientes.</li>';
      return;
    }

    list.innerHTML = state.notifications.map(n => `
      <li class="notif-item ${n.read ? '' : 'unread'}">
        <div>${n.text}</div>
        <time>${n.time}</time>
      </li>
    `).join('');
  }

  // --------------------------------------------------------------------------
  // 6. INTERFAZ 1: INICIO (Novedades + Simulación IA Recomendaciones)
  // --------------------------------------------------------------------------
  function computeAiRecommendations() {
    const { interests, freeOnly, accessibleOnly, zone } = state.preferences;

    const scored = INITIAL_NEWS
      .filter(item => item.category !== 'Aviso' && !state.dismissedRecIds.includes(item.id))
      .map(item => {
        let score = 0;
        const reasons = [];

        if (interests.includes(item.category)) {
          score += 3;
          reasons.push(`Coincide con tu interés en ${item.category}`);
        }
        if (zone !== 'Todas' && item.zone === zone) {
          score += 2;
          reasons.push(`Ubicado en Zona ${item.zone}`);
        }
        if (freeOnly && item.cost === 0) {
          score += 2;
          reasons.push('Ingreso gratuito');
        } else if (freeOnly && item.cost > 0) {
          score -= 5;
        }
        if (accessibleOnly && item.accessible) {
          score += 2;
          reasons.push('Acceso sin barreras');
        } else if (accessibleOnly && !item.accessible) {
          score -= 5;
        }

        if (reasons.length === 0) {
          reasons.push('Actividad comunitaria destacada');
        }
        return { ...item, score, reason: reasons.join(' · ') };
      })
      .filter(item => item.score >= 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length === 0) return [];

    // Rotación controlada cuando el usuario pide "más similares"
    const start = state.recOffset % scored.length;
    const rotated = [...scored.slice(start), ...scored.slice(0, start)];
    return rotated.slice(0, 2);
  }

  function renderAiRecommendations() {
    const bodyEl = document.getElementById('ai-rec-body');
    const disabledEl = document.getElementById('ai-rec-disabled-msg');
    const toggleBtn = document.getElementById('btn-toggle-ai-rec');
    const listEl = document.getElementById('ai-rec-list');

    toggleBtn.textContent = state.aiRecEnabled ? 'Desactivar IA' : 'Activar IA';
    toggleBtn.setAttribute('aria-pressed', String(state.aiRecEnabled));

    if (!state.aiRecEnabled) {
      bodyEl.hidden = true;
      disabledEl.hidden = false;
      return;
    }

    bodyEl.hidden = false;
    disabledEl.hidden = true;

    const recs = computeAiRecommendations();
    if (recs.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <p>No hay más recomendaciones nuevas con tus filtros actuales.</p>
          <button type="button" id="btn-restore-recs" class="btn btn-secondary btn-sm">Restaurar descartadas</button>
        </div>
      `;
      document.getElementById('btn-restore-recs')?.addEventListener('click', () => {
        state.dismissedRecIds = [];
        saveState();
        renderAiRecommendations();
        showToast('Recomendaciones restauradas.');
      });
      return;
    }

    listEl.innerHTML = recs.map(rec => `
      <div class="card ai-rec-item">
        <div>
          <div class="card-meta">
            <span class="tag">${rec.category}</span>
            <span class="tag tag-accent">${rec.cost === 0 ? 'Gratis' : 'S/ ' + rec.cost}</span>
          </div>
          <h4>${rec.title}</h4>
          <p><strong>Por qué se sugiere:</strong> ${rec.reason}</p>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-primary btn-sm" data-action="rec-details" data-id="${rec.id}">Ver detalles</button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="rec-more">Más similares</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="rec-dismiss" data-id="${rec.id}">Descartar</button>
        </div>
      </div>
    `).join('');
  }

  function renderNewsFeed() {
    const feed = document.getElementById('news-feed');
    const q = currentNewsSearch.trim().toLowerCase();

    const filtered = INITIAL_NEWS.filter(item => {
      const matchCat = currentNewsCategory === 'Todas' || item.category === currentNewsCategory;
      const matchText = !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.zone.toLowerCase().includes(q);
      return matchCat && matchText;
    });

    if (filtered.length === 0) {
      feed.innerHTML = `<div class="empty-state"><p>No se encontraron novedades para "${currentNewsSearch}".</p></div>`;
      return;
    }

    feed.innerHTML = filtered.map(item => `
      <article class="card">
        <div>
          <div class="card-meta">
            <span class="tag ${item.category === 'Aviso' ? 'tag-warn' : ''}">${item.category} · Zona ${item.zone}</span>
            <span>${item.date}</span>
          </div>
          <h4>${item.title}</h4>
          <p>${item.summary}</p>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-outline btn-sm" data-action="news-detail" data-id="${item.id}">Leer detalle completo</button>
        </div>
      </article>
    `).join('');
  }

  function syncPreferencesForm() {
    const form = document.getElementById('prefs-form');
    form.querySelectorAll('input[name="interest"]').forEach(cb => {
      cb.checked = state.preferences.interests.includes(cb.value);
    });
    document.getElementById('pref-free-only').checked = state.preferences.freeOnly;
    document.getElementById('pref-accessible').checked = state.preferences.accessibleOnly;
    document.getElementById('pref-zone').value = state.preferences.zone;
  }

  // --------------------------------------------------------------------------
  // 7. INTERFAZ 2: EXPLORAR ESPACIOS + COMPARADOR + ITINERARIO IA
  // --------------------------------------------------------------------------
  function renderSpaces() {
    const zone = document.getElementById('filter-zone').value;
    const cost = document.getElementById('filter-cost').value;
    const avail = document.getElementById('filter-availability').value;
    const activity = document.getElementById('filter-activity').value;

    const filtered = INITIAL_SPACES.filter(sp => {
      return (zone === 'Todas' || sp.zone === zone) &&
             (cost === 'Todos' || sp.costType === cost) &&
             (avail === 'Todas' || sp.availability === avail) &&
             (activity === 'Todas' || sp.activity === activity);
    });

    const grid = document.getElementById('spaces-grid');
    if (filtered.length === 0) {
      grid.innerHTML = '<div class="empty-state"><p>Ningún espacio coincide con los filtros seleccionados.</p></div>';
      return;
    }

    grid.innerHTML = filtered.map(sp => {
      const isCompared = state.compareIds.includes(sp.id);
      return `
        <article class="card">
          <div>
            <div class="card-meta">
              <span class="tag">${sp.activity} · Zona ${sp.zone}</span>
              <span class="tag ${sp.costType === 'Gratis' ? 'tag-accent' : ''}">
                ${sp.costType === 'Gratis' ? 'Gratuito' : 'S/ ' + sp.costAmount}
              </span>
            </div>
            <h4>${sp.name}</h4>
            <p>${sp.facilities}</p>
            <ul class="card-specs">
              <li><strong>Estado:</strong> ${sp.availability}</li>
              <li><strong>Horario:</strong> ${sp.hours}</li>
              <li><strong>Accesible:</strong> ${sp.accessible ? 'Sí' : 'Parcial'}</li>
              <li><strong>Aforo:</strong> ${sp.capacity.replace('Aforo actual: ', '')}</li>
            </ul>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-action="book-space" data-id="${sp.id}">Reservar</button>
            <button type="button" class="btn btn-outline btn-sm" data-action="space-detail" data-id="${sp.id}">Ficha</button>
            <button type="button" class="btn ${isCompared ? 'btn-secondary' : 'btn-outline'} btn-sm" data-action="toggle-compare" data-id="${sp.id}">
              ${isCompared ? '✓ En comparativa' : '+ Comparar'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function updateCompareUI() {
    const bar = document.getElementById('compare-bar');
    const countEl = document.getElementById('compare-count');
    countEl.textContent = state.compareIds.length;
    bar.hidden = state.compareIds.length === 0;

    if (state.compareIds.length === 0) {
      document.getElementById('compare-panel').hidden = true;
    } else if (!document.getElementById('compare-panel').hidden) {
      renderCompareTable();
    }
  }

  function renderCompareTable() {
    const selected = INITIAL_SPACES.filter(s => state.compareIds.includes(s.id));
    const table = document.getElementById('compare-table');

    table.innerHTML = `
      <thead>
        <tr>
          <th>Criterio</th>
          ${selected.map(s => `<td><strong>${s.name}</strong></td>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr><th>Ubicación</th>${selected.map(s => `<td>Zona ${s.zone}</td>`).join('')}</tr>
        <tr><th>Actividad principal</th>${selected.map(s => `<td>${s.activity}</td>`).join('')}</tr>
        <tr><th>Costo</th>${selected.map(s => `<td>${s.costType === 'Gratis' ? 'Gratuito' : 'S/ ' + s.costAmount}</td>`).join('')}</tr>
        <tr><th>Disponibilidad</th>${selected.map(s => `<td>${s.availability} (${s.capacity})</td>`).join('')}</tr>
        <tr><th>Horario</th>${selected.map(s => `<td>${s.hours}</td>`).join('')}</tr>
        <tr><th>Accesibilidad</th>${selected.map(s => `<td>${s.accessible ? 'Rutas 100% accesibles' : 'Senderos naturales irregulares'}</td>`).join('')}</tr>
        <tr><th>Servicios</th>${selected.map(s => `<td>${s.facilities}</td>`).join('')}</tr>
      </tbody>
    `;
  }

  // Simulación IA 2: Generador de itinerarios recreativos
  function generateAiItinerary() {
    const zone = document.getElementById('itin-zone').value;
    const budget = Number(document.getElementById('itin-budget').value);
    const hours = Number(document.getElementById('itin-hours').value);
    const slotsCount = Math.max(1, Math.floor(hours / 2));

    let candidates = INITIAL_SPACES.filter(sp =>
      (zone === 'Todas' || sp.zone === zone) && sp.costAmount <= budget
    );

    if (candidates.length === 0) {
      candidates = INITIAL_SPACES.filter(sp => sp.costAmount <= budget);
    }

    // Rotación determinista para "Regenerar"
    const rotated = candidates.map((_, idx) => candidates[(idx + itinerarySeed) % candidates.length]);
    const chosen = [];
    let spent = 0;

    for (const sp of rotated) {
      if (chosen.length >= slotsCount) break;
      if (spent + sp.costAmount <= budget) {
        chosen.push(sp);
        spent += sp.costAmount;
      }
    }

    lastGeneratedItinerary = { zone, budget, hours, spent, stops: chosen };
    const resultBox = document.getElementById('itinerary-result');
    resultBox.hidden = false;
    document.getElementById('btn-regen-itinerary').hidden = false;

    if (chosen.length === 0) {
      resultBox.innerHTML = `<p>No se encontraron espacios dentro de S/ ${budget}. Intenta aumentar el presupuesto o ampliar la zona.</p>`;
      return;
    }

    let currentHour = 9;
    resultBox.innerHTML = `
      <h4>Propuesta generada (${hours}h · Presupuesto usado: S/ ${spent} de S/ ${budget})</h4>
      <div class="itinerary-steps">
        ${chosen.map((sp, i) => {
          const start = `${String(currentHour).padStart(2, '0')}:00`;
          currentHour += 2;
          const end = `${String(currentHour).padStart(2, '0')}:00`;
          return `
            <div class="itinerary-step">
              <div>
                <strong>Parada ${i + 1} (${start} - ${end}): ${sp.name}</strong>
                <div><small>Zona ${sp.zone} · ${sp.activity} · ${sp.facilities}</small></div>
              </div>
              <span class="tag tag-accent">${sp.costAmount === 0 ? 'Gratis' : 'S/ ' + sp.costAmount}</span>
            </div>
          `;
        }).join('')}
      </div>
      <div class="form-actions">
        <button type="button" id="btn-accept-itinerary" class="btn btn-primary btn-sm">✓ Aceptar y guardar itinerario</button>
        <button type="button" id="btn-discard-itinerary" class="btn btn-outline btn-sm">Descartar propuesta</button>
      </div>
    `;

    document.getElementById('btn-accept-itinerary').addEventListener('click', () => {
      state.savedItineraries.push({
        id: 'it_' + Date.now(),
        createdAt: new Date().toLocaleDateString('es-PE'),
        ...lastGeneratedItinerary
      });
      saveState();
      resultBox.hidden = true;
      document.getElementById('ai-itinerary-panel').hidden = true;
      showToast('Itinerario aceptado y guardado en tu perfil local.');
    });

    document.getElementById('btn-discard-itinerary').addEventListener('click', () => {
      resultBox.hidden = true;
      lastGeneratedItinerary = null;
      showToast('Propuesta de itinerario descartada.');
    });
  }

  // --------------------------------------------------------------------------
  // 8. INTERFAZ 3: MI ACTIVIDAD + DETECCIÓN DE CONFLICTOS IA
  // --------------------------------------------------------------------------
  function detectBookingConflict() {
    const list = state.bookings;
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i];
        const b = list[j];
        if (a.date === b.date && a.startHour < b.endHour && b.startHour < a.endHour) {
          const key = `${a.id}_${b.id}_${a.date}_${a.startHour}_${b.startHour}`;
          return { a, b, key };
        }
      }
    }
    return null;
  }

  function renderActivityView() {
    document.getElementById('count-reservas').textContent = state.bookings.length;
    const conflict = detectBookingConflict();
    const conflictCard = document.getElementById('ai-conflict-card');
    const navBadge = document.getElementById('nav-conflict-badge');

    if (conflict && state.ignoredConflictKey !== conflict.key) {
      conflictCard.hidden = false;
      navBadge.hidden = false;
      document.getElementById('conflict-summary').textContent =
        `Tus reservas "${conflict.a.activity}" y "${conflict.b.activity}" se superponen el ${conflict.a.date}.`;
      document.getElementById('conflict-details').innerHTML = `
        <p><strong>Reserva A:</strong> ${conflict.a.spaceName} (${conflict.a.startHour}:00 - ${conflict.a.endHour}:00)</p>
        <p><strong>Reserva B:</strong> ${conflict.b.spaceName} (${conflict.b.startHour}:00 - ${conflict.b.endHour}:00)</p>
        <p><strong>Sugerencia de IA:</strong> Mover "${conflict.b.activity}" al bloque de ${conflict.a.endHour}:00 a ${conflict.a.endHour + 2}:00 para evitar traslados imposibles.</p>
      `;
    } else {
      conflictCard.hidden = true;
      navBadge.hidden = !conflict;
    }

    // Render Reservas activas
    const bookingsList = document.getElementById('bookings-list');
    if (state.bookings.length === 0) {
      bookingsList.innerHTML = '<div class="empty-state"><p>No tienes reservas activas en este momento.</p></div>';
    } else {
      bookingsList.innerHTML = state.bookings.map(b => {
        const isConflicting = conflict && (conflict.a.id === b.id || conflict.b.id === b.id);
        return `
          <div class="booking-row ${isConflicting ? 'conflict-highlight' : ''}">
            <div>
              <div class="card-meta">
                <span class="tag">${b.status}</span>
                ${isConflicting ? '<span class="tag tag-warn">Cruce de horario</span>' : ''}
              </div>
              <h4>${b.activity}</h4>
              <p><strong>${b.spaceName}</strong> · Fecha: ${b.date} · Horario: ${String(b.startHour).padStart(2, '0')}:00 - ${String(b.endHour).padStart(2, '0')}:00</p>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-outline btn-sm" data-action="edit-booking" data-id="${b.id}">Reprogramar</button>
              <button type="button" class="btn btn-danger btn-sm" data-action="cancel-booking" data-id="${b.id}">Cancelar</button>
            </div>
          </div>
        `;
      }).join('');
    }

    // Render Historial
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = INITIAL_HISTORY.map(h => `
      <div class="booking-row">
        <div>
          <h4>${h.activity}</h4>
          <p>${h.spaceName} · Fecha: ${h.date} · Duración registrada: ${h.duration}</p>
        </div>
        <span class="tag">Completada</span>
      </div>
    `).join('');

    // Render Rutas personales + Itinerarios guardados
    const routesList = document.getElementById('routes-list');
    const savedItinCards = state.savedItineraries.map((it, idx) => `
      <article class="card">
        <div>
          <div class="card-meta">
            <span class="tag tag-accent">Itinerario IA guardado</span>
            <span>${it.createdAt}</span>
          </div>
          <h4>Plan Recreativo #${idx + 1} (${it.hours}h)</h4>
          <p>Paradas: ${it.stops.map(s => s.name).join(' → ')}</p>
        </div>
      </article>
    `).join('');

    routesList.innerHTML = INITIAL_ROUTES.map(r => `
      <article class="card">
        <div>
          <div class="card-meta">
            <span class="tag">${r.distance}</span>
            <span>${r.frequency}</span>
          </div>
          <h4>${r.name}</h4>
          <p><strong>Recorrido:</strong> ${r.parks}</p>
          <p><strong>Dificultad:</strong> ${r.difficulty}</p>
        </div>
      </article>
    `).join('') + savedItinCards;
  }

  // Modal de creación o edición con confirmación explícita (Prevención de errores)
  function openBookingModal(spaceId = 's1', existingBooking = null) {
    const spaceOptions = INITIAL_SPACES.map(s =>
      `<option value="${s.id}" ${s.id === spaceId ? 'selected' : ''}>${s.name} (Zona ${s.zone})</option>`
    ).join('');

    const defaultDate = existingBooking ? existingBooking.date : '2026-12-20';
    const defaultStart = existingBooking ? existingBooking.startHour : 10;
    const defaultActivity = existingBooking ? existingBooking.activity : 'Actividad recreativa vecinal';

    openModal({
      title: existingBooking ? 'Modificar reserva (Confirmación requerida)' : 'Nueva reserva de espacio',
      bodyHtml: `
        <form id="modal-booking-form" class="itinerary-form">
          <div class="form-group">
            <label for="bk-space">Espacio recreativo</label>
            <select id="bk-space">${spaceOptions}</select>
          </div>
          <div class="form-group" style="margin-top:10px;">
            <label for="bk-activity">Actividad o motivo</label>
            <input type="text" id="bk-activity" value="${defaultActivity}" required>
          </div>
          <div class="form-row" style="margin-top:10px;">
            <div class="form-group">
              <label for="bk-date">Fecha</label>
              <input type="date" id="bk-date" value="${defaultDate}" required>
            </div>
            <div class="form-group">
              <label for="bk-hour">Hora de inicio (bloque de 2h)</label>
              <select id="bk-hour">
                ${[8, 9, 10, 11, 12, 14, 16, 18].map(h =>
                  `<option value="${h}" ${h === defaultStart ? 'selected' : ''}>${String(h).padStart(2, '0')}:00 - ${String(h + 2).padStart(2, '0')}:00</option>`
                ).join('')}
              </select>
            </div>
          </div>
        </form>
      `,
      buttons: [
        { label: 'Cancelar', className: 'btn-outline' },
        {
          label: existingBooking ? 'Confirmar modificación' : 'Confirmar reserva',
          className: 'btn-primary',
          onClick: () => {
            const selectedSpaceId = document.getElementById('bk-space').value;
            const spaceObj = INITIAL_SPACES.find(s => s.id === selectedSpaceId);
            const activityVal = document.getElementById('bk-activity').value.trim() || 'Uso recreativo';
            const dateVal = document.getElementById('bk-date').value;
            const startHour = Number(document.getElementById('bk-hour').value);

            if (existingBooking) {
              existingBooking.spaceId = spaceObj.id;
              existingBooking.spaceName = spaceObj.name;
              existingBooking.activity = activityVal;
              existingBooking.date = dateVal;
              existingBooking.startHour = startHour;
              existingBooking.endHour = startHour + 2;
              showToast('Modificación de reserva confirmada.');
            } else {
              state.bookings.push({
                id: 'b_' + Date.now(),
                spaceId: spaceObj.id,
                spaceName: spaceObj.name,
                activity: activityVal,
                date: dateVal,
                startHour,
                endHour: startHour + 2,
                status: 'Confirmada'
              });
              showToast('Reserva registrada correctamente.');
            }
            state.ignoredConflictKey = null;
            saveState();
            renderActivityView();
          }
        }
      ]
    });
  }

  // --------------------------------------------------------------------------
  // 9. INICIALIZACIÓN Y DELEGACIÓN DE EVENTOS
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Navegación principal
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Notificaciones
    const notifDrawer = document.getElementById('notifications-drawer');
    const notifBtn = document.getElementById('btn-toggle-notifications');
    notifBtn.addEventListener('click', () => {
      const willOpen = notifDrawer.hidden;
      notifDrawer.hidden = !willOpen;
      notifBtn.setAttribute('aria-expanded', String(willOpen));
    });

    document.getElementById('btn-mark-all-read').addEventListener('click', () => {
      state.notifications.forEach(n => { n.read = true; });
      saveState();
      renderNotifications();
      showToast('Todas las notificaciones marcadas como leídas.');
    });

    // Búsqueda en Inicio
    const searchInput = document.getElementById('search-news');
    const clearSearchBtn = document.getElementById('btn-clear-news');
    searchInput.addEventListener('input', e => {
      currentNewsSearch = e.target.value;
      clearSearchBtn.hidden = currentNewsSearch.length === 0;
      renderNewsFeed();
    });
    clearSearchBtn.addEventListener('click', () => {
      currentNewsSearch = '';
      searchInput.value = '';
      clearSearchBtn.hidden = true;
      renderNewsFeed();
      searchInput.focus();
    });

    // Pills de categoría en Inicio
    document.querySelectorAll('.pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentNewsCategory = pill.dataset.newsCat;
        renderNewsFeed();
      });
    });

    // Controles IA 1: Recomendaciones
    document.getElementById('btn-toggle-ai-rec').addEventListener('click', () => {
      state.aiRecEnabled = !state.aiRecEnabled;
      saveState();
      renderAiRecommendations();
      showToast(state.aiRecEnabled ? 'Recomendaciones inteligentes activadas.' : 'Recomendaciones inteligentes pausadas.');
    });

    const prefsForm = document.getElementById('prefs-form');
    document.getElementById('btn-edit-prefs').addEventListener('click', () => {
      syncPreferencesForm();
      prefsForm.hidden = !prefsForm.hidden;
    });
    document.getElementById('btn-cancel-prefs').addEventListener('click', () => {
      prefsForm.hidden = true;
    });
    prefsForm.addEventListener('submit', e => {
      e.preventDefault();
      const checkedInterests = Array.from(prefsForm.querySelectorAll('input[name="interest"]:checked')).map(i => i.value);
      state.preferences = {
        interests: checkedInterests.length ? checkedInterests : ['Deporte'],
        freeOnly: document.getElementById('pref-free-only').checked,
        accessibleOnly: document.getElementById('pref-accessible').checked,
        zone: document.getElementById('pref-zone').value
      };
      state.recOffset = 0;
      saveState();
      prefsForm.hidden = true;
      renderAiRecommendations();
      showToast('Preferencias actualizadas y guardadas.');
    });

    // Delegación de acciones en Inicio (Recomendaciones y Noticias)
    document.getElementById('view-inicio').addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;

      if (action === 'rec-details' || action === 'news-detail') {
        const item = INITIAL_NEWS.find(n => n.id === id);
        if (!item) return;
        openModal({
          title: item.title,
          bodyHtml: `
            <p><span class="tag">${item.category} · Zona ${item.zone}</span> <span class="tag tag-accent">${item.cost === 0 ? 'Gratuito' : 'S/ ' + item.cost}</span></p>
            <p style="margin-top:12px;"><strong>Resumen:</strong> ${item.summary}</p>
            <p><strong>Información completa:</strong> ${item.details}</p>
            <p><strong>Accesibilidad:</strong> ${item.accessible ? 'Apto para movilidad reducida y coches.' : 'Terreno natural con desniveles.'}</p>
          `,
          buttons: [{ label: 'Cerrar', className: 'btn-primary' }]
        });
      } else if (action === 'rec-more') {
        state.recOffset += 1;
        saveState();
        renderAiRecommendations();
        showToast('Mostrando nuevas sugerencias afines.');
      } else if (action === 'rec-dismiss') {
        state.dismissedRecIds.push(id);
        saveState();
        renderAiRecommendations();
        showToast('Recomendación descartada.');
      }
    });

    // Filtros en Explorar Espacios
    ['filter-zone', 'filter-cost', 'filter-availability', 'filter-activity'].forEach(fid => {
      document.getElementById(fid).addEventListener('change', renderSpaces);
    });
    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      document.getElementById('filter-zone').value = 'Todas';
      document.getElementById('filter-cost').value = 'Todos';
      document.getElementById('filter-availability').value = 'Todas';
      document.getElementById('filter-activity').value = 'Todas';
      renderSpaces();
      showToast('Filtros restablecidos.');
    });

    // Comparador de espacios
    document.getElementById('btn-open-compare').addEventListener('click', () => {
      const panel = document.getElementById('compare-panel');
      panel.hidden = false;
      renderCompareTable();
      panel.scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('btn-close-compare').addEventListener('click', () => {
      document.getElementById('compare-panel').hidden = true;
    });
    document.getElementById('btn-clear-compare').addEventListener('click', () => {
      state.compareIds = [];
      saveState();
      updateCompareUI();
      renderSpaces();
    });

    // Controles IA 2: Itinerarios
    document.getElementById('btn-open-itinerary-ai').addEventListener('click', () => {
      const panel = document.getElementById('ai-itinerary-panel');
      panel.hidden = !panel.hidden;
    });
    document.getElementById('btn-close-itinerary-ai').addEventListener('click', () => {
      document.getElementById('ai-itinerary-panel').hidden = true;
    });
    document.getElementById('itinerary-form').addEventListener('submit', e => {
      e.preventDefault();
      itinerarySeed = 0;
      generateAiItinerary();
    });
    document.getElementById('btn-regen-itinerary').addEventListener('click', () => {
      itinerarySeed += 1;
      generateAiItinerary();
      showToast('Itinerario recalculado con alternativa.');
    });

    // Delegación en Explorar Espacios
    document.getElementById('spaces-grid').addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      const space = INITIAL_SPACES.find(s => s.id === id);
      if (!space) return;

      if (action === 'toggle-compare') {
        if (state.compareIds.includes(id)) {
          state.compareIds = state.compareIds.filter(x => x !== id);
        } else {
          if (state.compareIds.length >= 3) {
            showToast('Puedes comparar hasta 3 espacios a la vez.');
            return;
          }
          state.compareIds.push(id);
        }
        saveState();
        updateCompareUI();
        renderSpaces();
      } else if (action === 'space-detail') {
        openModal({
          title: space.name,
          bodyHtml: `
            <p><span class="tag">Zona ${space.zone}</span> <span class="tag">${space.activity}</span></p>
            <p style="margin-top:10px;"><strong>Instalaciones:</strong> ${space.facilities}</p>
            <p><strong>Horario:</strong> ${space.hours} · <strong>Estado:</strong> ${space.availability} (${space.capacity})</p>
            <p><strong>Tarifa:</strong> ${space.costType === 'Gratis' ? 'Ingreso libre sin costo' : 'S/ ' + space.costAmount + ' por bloque'}</p>
          `,
          buttons: [
            { label: 'Cerrar', className: 'btn-outline' },
            { label: 'Reservar este espacio', className: 'btn-primary', onClick: () => openBookingModal(space.id) }
          ]
        });
      } else if (action === 'book-space') {
        openBookingModal(space.id);
      }
    });

    // Sub-tabs de Mi Actividad
    document.querySelectorAll('.sub-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.sub-tab').forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        const targetId = tab.dataset.subtab;
        document.querySelectorAll('.subtab-panel').forEach(p => {
          p.hidden = p.id !== targetId;
        });
      });
    });

    document.getElementById('btn-new-booking-modal').addEventListener('click', () => openBookingModal());

    // Controles IA 3: Conflictos de reservas
    document.getElementById('btn-toggle-conflict-details').addEventListener('click', () => {
      const det = document.getElementById('conflict-details');
      det.hidden = !det.hidden;
    });

    document.getElementById('btn-ignore-conflict').addEventListener('click', () => {
      const conflict = detectBookingConflict();
      if (conflict) {
        state.ignoredConflictKey = conflict.key;
        saveState();
        renderActivityView();
        showToast('Alerta de conflicto ignorada por el usuario.');
      }
    });

    document.getElementById('btn-resolve-conflict').addEventListener('click', () => {
      const conflict = detectBookingConflict();
      if (!conflict) return;
      const newStart = conflict.a.endHour;
      const newEnd = newStart + 2;

      // Confirmación manual obligatoria antes de alterar la reserva
      openModal({
        title: 'Confirmar ajuste de horario',
        bodyHtml: `
          <p>Para resolver el cruce del <strong>${conflict.a.date}</strong>, se propone reprogramar:</p>
          <p><strong>${conflict.b.activity}</strong> (${conflict.b.spaceName})</p>
          <p>Horario actual: ${conflict.b.startHour}:00 - ${conflict.b.endHour}:00<br>
          <strong>Nuevo horario:</strong> ${newStart}:00 - ${newEnd}:00</p>
          <p>¿Deseas aplicar este cambio en tu reserva?</p>
        `,
        buttons: [
          { label: 'No, mantener igual', className: 'btn-outline' },
          {
            label: 'Confirmar cambio de horario',
            className: 'btn-primary',
            onClick: () => {
              conflict.b.startHour = newStart;
              conflict.b.endHour = newEnd;
              state.ignoredConflictKey = null;
              saveState();
              renderActivityView();
              showToast('Horario actualizado tras tu confirmación.');
            }
          }
        ]
      });
    });

    // Acciones en listado de reservas (Editar / Cancelar con confirmación)
    document.getElementById('bookings-list').addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      const booking = state.bookings.find(b => b.id === id);
      if (!booking) return;

      if (btn.dataset.action === 'edit-booking') {
        openBookingModal(booking.spaceId, booking);
      } else if (btn.dataset.action === 'cancel-booking') {
        openModal({
          title: 'Confirmar cancelación de reserva',
          bodyHtml: `<p>¿Estás seguro de cancelar tu reserva de <strong>${booking.activity}</strong> en <strong>${booking.spaceName}</strong> para el ${booking.date}?</p>`,
          buttons: [
            { label: 'Volver', className: 'btn-outline' },
            {
              label: 'Sí, cancelar reserva',
              className: 'btn-danger',
              onClick: () => {
                state.bookings = state.bookings.filter(b => b.id !== id);
                saveState();
                renderActivityView();
                showToast('Reserva cancelada.');
              }
            }
          ]
        });
      }
    });

    // Cierre de modal
    document.getElementById('btn-close-modal').addEventListener('click', closeModal);
    document.getElementById('app-modal').addEventListener('click', e => {
      if (e.target.id === 'app-modal') closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !document.getElementById('app-modal').hidden) {
        closeModal();
      }
    });
  }

  // Arranque inicial
  function init() {
    bindEvents();
    renderNotifications();
    renderAiRecommendations();
    renderNewsFeed();
    renderSpaces();
    updateCompareUI();
    renderActivityView();
  }

  document.addEventListener('DOMContentLoaded', init);
})();