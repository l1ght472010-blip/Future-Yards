// map-urns.js — randomly place virtual bins (urns) in Shymkent and add a stylized 3D marker
(function(){
  const shymkentCenter = [42.3417, 69.5856]; // approx center of Shymkent
  // Initialize map (avoid optional plugins to prevent errors)
  const map = L.map('map').setView(shymkentCenter, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // bounding box roughly central Shymkent (lat, lng)
    const bounds = {
        north: 42.37,
        south: 42.32,
        west: 69.54,
        east: 69.62
    };

    function randomLatLng() {
        const lat = bounds.south + Math.random() * (bounds.north - bounds.south);
        const lng = bounds.west + Math.random() * (bounds.east - bounds.west);
        return [lat, lng];
    }

    // create a stylized 3D-looking urn using an SVG marker
    function createUrnIcon(color = '#10B981'){
        const svg = `
        <svg width="48" height="64" viewBox="0 0 48 64" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stop-color="${color}" stop-opacity="1" />
              <stop offset="100%" stop-color="#0b8c63" stop-opacity="1" />
            </linearGradient>
            <filter id="s" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000" flood-opacity="0.25"/>
            </filter>
          </defs>
          <g filter="url(#s)">
            <rect x="8" y="16" rx="6" ry="6" width="32" height="40" fill="url(#g1)" />
            <rect x="4" y="10" rx="8" ry="8" width="40" height="12" fill="#fff" opacity="0.06" />
            <ellipse cx="24" cy="56" rx="14" ry="6" fill="#073927" opacity="0.2" />
            <rect x="18" y="22" rx="3" ry="3" width="12" height="20" fill="#ffffff" opacity="0.12" />
            <text x="24" y="40" text-anchor="middle" font-size="10" fill="#fff" font-weight="700">♻</text>
          </g>
        </svg>`;

        return L.divIcon({
            className: 'urn-icon',
            html: svg,
            iconSize: [48,64],
            iconAnchor: [24,58]
        });
    }

    function placeUrns(count){
        const markers = [];
        for(let i=0;i<count;i++){
            const pos = randomLatLng();
            const m = L.marker(pos, {icon: createUrnIcon()}).addTo(map);
            m.bindPopup(`<strong>Виртуальная урна</strong><br>№${i+1}`);
            markers.push(m);
        }
        return markers;
    }

    try {
      // Place 10 urns by default
      const markers = placeUrns(10);

      // Ensure Leaflet sizes correctly after layout changes
      setTimeout(() => { if (map && map.invalidateSize) map.invalidateSize(); }, 300);
    } catch (e) {
      console.error('Error initializing map-urns:', e);
    }

})();
