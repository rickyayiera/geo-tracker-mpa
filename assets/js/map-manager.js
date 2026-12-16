/**
 * UNEP Impact Results — Illustrative Map & Expedition Manager
 * Map controller with sample markers, regions and demonstration corridors,
 * and cinematic guided fly-through tour capability.
 */

class GeoMapManager {
  constructor(options = {}) {
    this.containerId = options.containerId || 'main-map-panel';
    this.initialCenter = options.center || [1.5, 33.0];
    this.initialZoom = options.zoom || 5;
    this.enableSimulation = options.enableSimulation !== false;

    this.map = null;
    this.markersLayer = null;
    this.regionsLayer = null;
    this.corridorsLayer = null;
    this.activeFilter = { status: 'all', region: 'all', sdg: 'all' };

    // Expedition State
    this.isExpeditionActive = false;
    this.currentExpeditionStep = 0;
    this.expeditionTimer = null;

    this.init();
  }

  init() {
    const el = document.getElementById(this.containerId);
    if (!el || typeof L === 'undefined') return;

    this.map = L.map(this.containerId, {
      center: this.initialCenter,
      zoom: this.initialZoom,
      zoomControl: false,
      minZoom: 3,
      maxZoom: 18
    });

    L.control.zoom({ position: 'topright' }).addTo(this.map);

    this.tileLayers = {
      openStreetMap: L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
      })
    };

    this.tileLayers.openStreetMap.addTo(this.map);

    this.regionsLayer = L.layerGroup().addTo(this.map);
    this.corridorsLayer = L.layerGroup().addTo(this.map);
    this.markersLayer = L.layerGroup().addTo(this.map);

    this.renderRegions();
    this.renderCorridors();
    this.renderMarkers();

    if (this.enableSimulation) {
      this.startTelemetrySimulation();
    }

    setTimeout(() => { this.map.invalidateSize(); }, 250);
    window.addEventListener('resize', () => { this.map.invalidateSize(); });
  }

  renderRegions() {
    this.regionsLayer.clearLayers();
    if (!window.GeoData || !window.GeoData.regions) return;

    window.GeoData.regions.forEach(region => {
      const polygon = L.polygon(region.polygon, {
        color: region.color || '#0071bc',
        fillColor: region.color || '#0071bc',
        fillOpacity: 0.06,
        weight: 1.5,
        dashArray: '4 4'
      });

      polygon.on('mouseover', (e) => {
        e.target.setStyle({ fillOpacity: 0.16, weight: 2.5, dashArray: '' });
      });

      polygon.on('mouseout', (e) => {
        e.target.setStyle({ fillOpacity: 0.06, weight: 1.5, dashArray: '4 4' });
      });

      polygon.on('click', () => {
        this.map.flyTo(region.center, region.zoom, { duration: 1.2 });
        this.showToast(`Selected sample region: ${region.name}`);
      });

      polygon.bindTooltip(`
        <div style="font-family:var(--font-sans); font-size:12px; color:#0f172a; padding:4px 6px">
          <strong>${region.name}</strong><br/>
          <span style="color:#0071bc; font-weight:700">Illustrative sample region</span>
        </div>
      `, { sticky: true });

      this.regionsLayer.addLayer(polygon);
    });
  }

  renderCorridors() {
    this.corridorsLayer.clearLayers();
    if (!window.GeoData || !window.GeoData.corridors) return;

    window.GeoData.corridors.forEach(corr => {
      // Glow base line
      const baseLine = L.polyline(corr.path, {
        color: corr.color || '#00a3e0',
        weight: 6,
        opacity: 0.25,
        lineCap: 'round'
      });

      // Animated pulsing dash line
      const pulseLine = L.polyline(corr.path, {
        color: corr.color || '#0071bc',
        weight: 2.5,
        opacity: 0.85,
        dashArray: '8 12',
        lineCap: 'round'
      });

      pulseLine.bindTooltip(`
        <div style="font-family:var(--font-sans); font-size:11.5px; padding:2px">
          <strong>${corr.name}</strong><br/>
          <span style="color:#0071bc; font-size:10.5px">${corr.type}</span>
        </div>
      `, { sticky: true });

      this.corridorsLayer.addLayer(baseLine);
      this.corridorsLayer.addLayer(pulseLine);
    });
  }

  renderMarkers() {
    this.markersLayer.clearLayers();
    if (!window.GeoData || !window.GeoData.programmes) return;

    const filtered = window.GeoData.programmes.filter(prog => {
      const matchStatus = this.activeFilter.status === 'all' || prog.status === this.activeFilter.status;
      const matchRegion = this.activeFilter.region === 'all' || prog.region === this.activeFilter.region;
      const matchSdg = this.activeFilter.sdg === 'all' || (prog.sdgs && prog.sdgs.includes(parseInt(this.activeFilter.sdg)));
      return matchStatus && matchRegion && matchSdg;
    });

    filtered.forEach(prog => {
      const customHtml = `
        <div class="wb-marker ${prog.status}" title="${prog.id} — ${prog.name}">
          <div class="wb-marker-pulse"></div>
          <span>${prog.sdgPrimary ? 'SDG' + prog.sdgPrimary : prog.id.substring(3, 5)}</span>
        </div>
      `;

      const icon = L.divIcon({
        className: 'custom-wb-pin',
        html: customHtml,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -18]
      });

      const marker = L.marker([prog.lat, prog.lng], { icon: icon });

      const sdgBadgesHtml = (prog.sdgs || []).map(s => `
        <span class="sdg-pill sdg-${s}" style="font-size:10px; padding:2px 6px">SDG ${s}</span>
      `).join(' ');

      const popupHtml = `
        <div style="font-family:var(--font-sans); min-width:270px">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;  padding-bottom:6px">
            <span class="badge badge-${prog.status}">${prog.status.replace('-', ' ')}</span>
            <span style="font-family:var(--font-mono); font-size:11px; font-weight:700; color:var(--wb-blue)">${prog.id}</span>
          </div>
          <h4 style="font-family:var(--font-display); font-size:15px; font-weight:700; color:var(--wb-navy); line-height:1.25; margin:3px 0">${prog.name}</h4>
          <div style="font-size:11px; color:var(--clr-ink-muted); margin-bottom:10px">${prog.city}, ${prog.country}</div>
          
          <div style="display:flex; gap:4px; margin-bottom:12px; flex-wrap:wrap">${sdgBadgesHtml}</div>

          <div class="indicator-data-note" style="margin:0 0 12px; font-size:11px">
            Illustrative sample record only; not a verified UNEP initiative or reported result.
          </div>

          <button class="btn btn-primary btn-sm" style="width:100%" onclick="window.geoMap.openDrawer('${prog.id}')">
            View sample details &rarr;
          </button>
        </div>
      `;

      marker.bindPopup(popupHtml, { maxWidth: 300 });
      this.markersLayer.addLayer(marker);
    });
  }

  setFilter(type, value) {
    if (type === 'status') this.activeFilter.status = value;
    if (type === 'region') this.activeFilter.region = value;
    if (type === 'sdg') this.activeFilter.sdg = value;
    this.renderMarkers();

    if (value !== 'all' && type === 'region') {
      const reg = window.GeoData.regions.find(r => r.id === value);
      if (reg) this.map.flyTo(reg.center, reg.zoom, { duration: 1.2 });
    }
  }

  openDrawer(programmeId) {
    const prog = window.GeoData.programmes.find(p => p.id === programmeId);
    if (!prog) return;

    let drawer = document.getElementById('map-detail-drawer');
    if (!drawer) {
      drawer = document.createElement('aside');
      drawer.id = 'map-detail-drawer';
      drawer.className = 'map-drawer';
      document.body.appendChild(drawer);
    }

    const sdgBadgesHtml = (prog.sdgs || []).map(s => `
      <span class="sdg-pill sdg-${s}" style="font-size:11px; padding:3px 8px">SDG ${s}</span>
    `).join(' ');

    drawer.innerHTML = `
      <div class="drawer-header">
        <div>
          <div style="display:flex; gap:6px; margin-bottom:4px">${sdgBadgesHtml}</div>
          <div class="section-label">Illustrative sample location &bull; ${prog.country}</div>
          <h2 style="font-family:var(--font-display); font-size:1.35rem; font-weight:800; margin-top:4px; line-height:1.25; color:var(--wb-navy)">${prog.name}</h2>
          <div style="font-size:11px; color:var(--clr-ink-muted); margin-top:2px">${prog.city}, ${prog.country}</div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="window.geoMap.closeDrawer()" aria-label="Close" style="font-size:1.2rem">&times;</button>
      </div>

      <div class="drawer-body">
        <div class="indicator-data-note" role="note">
          This demonstration record is illustrative only. It is not a verified UNEP initiative, location, or result.
        </div>
        <div class="card" style="padding:var(--space-5)">
          <div class="section-label">Example description (not verified)</div>
          <p style="font-size:12.5px; line-height:1.6; color:var(--clr-ink-secondary); margin-top:6px">${prog.description}</p>
        </div>
        <div style="display:flex; gap:var(--space-3); margin-top:auto">
          <button class="btn btn-secondary btn-sm" style="flex:1" onclick="window.geoMap.flyToProgramme('${prog.id}')">
            Focus sample location
          </button>
        </div>

      </div>
    `;

    drawer.classList.add('open');
  }

  closeDrawer() {
    const drawer = document.getElementById('map-detail-drawer');
    if (drawer) drawer.classList.remove('open');
  }

  flyToProgramme(id) {
    const prog = window.GeoData.programmes.find(p => p.id === id);
    if (!prog) return;
    this.map.flyTo([prog.lat, prog.lng], 11, { duration: 1.5 });
    this.closeDrawer();
  }

  // ==========================================
  // CINEMATIC EXPEDITION TOUR CONTROLLER
  // ==========================================
  startExpedition() {
    if (!window.GeoData || !window.GeoData.expeditionTour) return;
    this.isExpeditionActive = true;
    this.currentExpeditionStep = 0;
    this.renderExpeditionHUD();
    this.goToExpeditionStep(0);
  }

  goToExpeditionStep(index) {
    const tour = window.GeoData.expeditionTour;
    if (!tour || index < 0 || index >= tour.length) return;

    this.currentExpeditionStep = index;
    const step = tour[index];

    // Fly camera smoothly to coordinate
    this.map.flyTo(step.coords, step.zoom, { duration: 2.0 });

    // Update HUD
    this.updateExpeditionHUD(step, index, tour.length);
  }

  nextExpeditionStep() {
    const tour = window.GeoData.expeditionTour;
    if (this.currentExpeditionStep < tour.length - 1) {
      this.goToExpeditionStep(this.currentExpeditionStep + 1);
    } else {
      this.goToExpeditionStep(0);
    }
  }

  prevExpeditionStep() {
    if (this.currentExpeditionStep > 0) {
      this.goToExpeditionStep(this.currentExpeditionStep - 1);
    }
  }

  stopExpedition() {
    this.isExpeditionActive = false;
    const hud = document.getElementById('expedition-hud');
    if (hud) hud.remove();
    this.map.flyTo(this.initialCenter, this.initialZoom, { duration: 1.5 });
    this.showToast('Exited Cinematic Expedition Mode.');
  }

  renderExpeditionHUD() {
    let hud = document.getElementById('expedition-hud');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'expedition-hud';
      hud.className = 'expedition-hud';
      const container = document.getElementById(this.containerId) || document.body;
      container.parentElement.appendChild(hud);
    }
  }

  updateExpeditionHUD(step, index, total) {
    const hud = document.getElementById('expedition-hud');
    if (!hud) return;

    const dotsHtml = window.GeoData.expeditionTour.map((s, i) => `
      <div class="expedition-dot ${i === index ? 'active' : ''}"></div>
    `).join('');

    hud.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center">
        <div style="display:flex; align-items:center; gap:8px">
          <span class="badge" style="background:#00a3e0; color:#ffffff; font-weight:800">EXPEDITION WAYPOINT ${index + 1} OF ${total}</span>
          <span class="sdg-pill sdg-${step.sdg}">SDG ${step.sdg}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px">
          <div class="expedition-progress-dots">${dotsHtml}</div>
          <button class="btn btn-secondary btn-sm" onclick="window.geoMap.stopExpedition()" style="padding:2px 8px; font-size:11px">Exit Tour &times;</button>
        </div>
      </div>

      <div>
        <h3 style="font-family:var(--font-display); font-size:1.35rem; font-weight:800; color:#ffffff; margin:2px 0">${step.title} &bull; ${step.country}</h3>
        <div style="font-size:12px; color:#bae6fd; font-weight:500; margin-bottom:8px">${step.subtitle}</div>
        <p style="font-size:12.5px; line-height:1.5; color:#e2e8f0; background:rgba(255,255,255,0.08); padding:8px 12px; border-radius:var(--radius-sm); border:none">
          &ldquo;${step.audioTranscript}&rdquo;
        </p>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:6px; ">
        <div style="font-size:11px; color:#94a3b8">
          Funding: <strong style="color:#ffffff">${step.capital}</strong>
        </div>
        <div style="display:flex; gap:8px">
          <button class="btn btn-secondary btn-sm" onclick="window.geoMap.prevExpeditionStep()" ${index === 0 ? 'disabled' : ''}>&larr; Prev</button>
          <button class="btn btn-cyan btn-sm" onclick="window.geoMap.nextExpeditionStep()">Next Waypoint &rarr;</button>
          <button class="btn btn-primary btn-sm" onclick="window.geoMap.openDrawer('${step.programmeId}')">Inspect Deal</button>
        </div>
      </div>
    `;
  }

  // Simulation loop for live sensor updates
  startTelemetrySimulation() {
    setInterval(() => {
      const tickerEl = document.getElementById('telemetry-ticker-text');
      if (tickerEl && window.GeoData && window.GeoData.telemetryStream) {
        const stream = window.GeoData.telemetryStream;
        const randomItem = stream[Math.floor(Math.random() * stream.length)];
        const now = new Date().toTimeString().split(' ')[0];
        tickerEl.innerHTML = `[${now}] Live Telemetry from <b>${randomItem.station}</b> &mdash; <i>${randomItem.metric}</i> &bull; <span style="color:#000000">${randomItem.status}</span>`;
      }
    }, 4000);
  }

  toggleLayer(layerName, visible) {
    if (layerName === 'regions') {
      if (visible) this.map.addLayer(this.regionsLayer);
      else this.map.removeLayer(this.regionsLayer);
    }
    if (layerName === 'corridors') {
      if (visible) this.map.addLayer(this.corridorsLayer);
      else this.map.removeLayer(this.corridorsLayer);
    }
  }

  showToast(msg) {
    const container = document.getElementById('toast-root') || document.body;
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<span>${msg}</span>`;
    container.appendChild(t);
    setTimeout(() => { t.remove(); }, 3500);
  }
}

window.GeoMapManager = GeoMapManager;
