/**
 * 2025 Lehi Lights Navigator
 * Christmas Wonderland Edition
 */

(function() {
  'use strict';

  const DATA_URL = 'src/data/christmas_lights_locations.json';
  
  const LEHI_CENTER = [40.39, -111.85];
  const DEFAULT_ZOOM = 11;

  let map = null;
  let markers = [];
  let locations = [];

  async function init() {
    try {
      await loadLocations();
      initMap();
      renderMarkers();
      renderCards();
      updateCount();
    } catch (error) {
      console.error('Failed to initialize app:', error);
      showError();
    }
  }

  async function loadLocations() {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    locations = data.locations || [];
  }

  function initMap() {
    map = L.map('map', {
      center: LEHI_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
      attributionControl: true
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    map.zoomControl.setPosition('topright');
  }

  function createTreeIcon() {
    return L.divIcon({
      className: 'tree-marker',
      html: '🎄',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    });
  }

  function renderMarkers() {
    const icon = createTreeIcon();
    
    locations.forEach(loc => {
      if (!loc.lat || !loc.lng) return;
      
      const marker = L.marker([loc.lat, loc.lng], { icon })
        .addTo(map);
      
      const fmDisplay = loc.fm ? `🎵 ${loc.fm} FM` : 'Static display';
      const popupContent = `
        <div class="popup-name">🎁 ${loc.name}</div>
        <div class="popup-fm">${fmDisplay}</div>
      `;
      
      marker.bindPopup(popupContent, {
        closeButton: false,
        className: 'custom-popup'
      });

      marker.on('click', () => {
        scrollToCard(loc.id);
      });
      
      markers.push({ marker, location: loc });
    });

    if (markers.length > 0) {
      const bounds = L.latLngBounds(markers.map(m => m.marker.getLatLng()));
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }

  function scrollToCard(locationId) {
    const card = document.querySelector(`[data-location-id="${locationId}"]`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.style.borderColor = '#c41e3a';
      card.style.boxShadow = '0 0 40px rgba(196, 30, 58, 0.4)';
      setTimeout(() => {
        card.style.borderColor = '';
        card.style.boxShadow = '';
      }, 2500);
    }
  }

  function renderCards() {
    const container = document.getElementById('list-container');
    
    if (locations.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div style="font-size: 4rem;">🎄</div>
          <p style="color: white; font-size: 1.2rem;">No light displays found</p>
        </div>
      `;
      return;
    }

    const sortedLocations = [...locations].sort((a, b) => {
      if (a.music && !b.music) return -1;
      if (!a.music && b.music) return 1;
      return (b.confidence || 0) - (a.confidence || 0);
    });

    const cardsHtml = sortedLocations.map(loc => createCardHtml(loc)).join('');
    container.innerHTML = cardsHtml;
  }

  function createCardHtml(loc) {
    const fmHtml = loc.fm 
      ? `<div class="card__fm">
           <span class="card__fm-icon">🎵</span>
           ${loc.fm} FM
         </div>`
      : `<div class="card__fm card__fm--none">
           <span class="card__fm-icon">🔇</span>
           No sync
         </div>`;

    const typeLabel = loc.type || 'Display';
    
    const verifiedBadge = loc.verified_2025 
      ? `<div class="card__verified">
           <span>✓</span>
           2025 Verified
         </div>`
      : '';
    
    return `
      <article class="location-card" data-location-id="${loc.id}">
        ${verifiedBadge}
        <div class="card__header">
          ${fmHtml}
          <span class="card__type">${typeLabel}</span>
        </div>
        
        <h3 class="card__name">🎄 ${loc.name}</h3>
        <p class="card__address">
          📍 ${loc.address}, <span class="card__city">${loc.city}</span>
        </p>
        
        <p class="card__description">${loc.description || ''}</p>
        
        <div class="card__footer">
          <span class="card__hours">
            <span class="card__hours-icon">⏰</span>
            ${loc.hours_display || 'Hours vary'}
          </span>
          
          <a href="${loc.map_directions_link}" 
             target="_blank" 
             rel="noopener noreferrer"
             class="btn-navigate">
            <span>GO!</span>
            <span class="btn-navigate__icon">🚗</span>
          </a>
        </div>
      </article>
    `;
  }

  function updateCount() {
    const countEl = document.getElementById('location-count');
    if (countEl) {
      countEl.textContent = `🎄 ${locations.length} displays`;
    }
  }

  function showError() {
    const container = document.getElementById('list-container');
    container.innerHTML = `
      <div class="empty-state">
        <div style="font-size: 4rem;">😢</div>
        <p style="color: white;">Failed to load - please refresh</p>
      </div>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
