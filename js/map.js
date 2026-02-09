import { Config } from './config.js';
import { getCleanLoc, getTypeColor } from './utils.js';

let map;
let markers;

export function initMap(elementId) {
    const osm = L.tileLayer(Config.basemaps.osm, { attribution: '© OpenStreetMap' });
    const esri = L.tileLayer(Config.basemaps.esri, { attribution: '© Esri' });
    const terrain = L.tileLayer(Config.basemaps.terrain, { attribution: '© OpenTopoMap' });

    map = L.map(elementId, {
        center: Config.mapCenter,
        zoom: Config.mapZoom,
        layers: [osm]
    });

    const baseMaps = {
        "Street Map": osm,
        "Satellite": esri,
        "Terrain": terrain
    };
    L.control.layers(baseMaps).addTo(map);

    markers = L.markerClusterGroup({
        showCoverageOnHover: false,
        maxClusterRadius: 40
    });
    map.addLayer(markers);
}

export function updateMapMarkers(data) {
    markers.clearLayers();
    data.forEach(item => {
        const [lat, lng] = getCleanLoc(item.loc);
        if(lat === 0 || isNaN(lat)) return;

        const color = getTypeColor(item.type);
        const markerHtml = `<div style="background-color:${color}; width:14px; height:14px; border-radius:50%; border:2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`;
        
        const icon = L.divIcon({
            className: 'custom-pin',
            html: markerHtml,
            iconSize: [18, 18],
            iconAnchor: [9, 9],
            popupAnchor: [0, -10]
        });

        const popup = `
            <div style="font-family:'Inter',sans-serif; min-width:220px;">
                <span style="background:${color}; color:white; padding:2px 6px; border-radius:4px; font-size:0.7em; font-weight:bold; text-transform:uppercase;">${item.type}</span>
                <h3 style="margin:8px 0 4px 0; color:#0f172a; font-size:1rem;">${item.distEn}</h3>
                <div style="color:#64748b; font-size:0.85rem;">${item.distLao}, ${item.prov}</div>
                <hr style="border:0; border-top:1px solid #e2e8f0; margin:8px 0;">
                <div style="font-size:0.85rem;">
                    <strong><i class="fa-solid fa-triangle-exclamation"></i> Cause:</strong> ${item.cause}<br>
                    <strong><i class="fa-regular fa-calendar"></i> Date:</strong> ${item.date}
                </div>
                <a href="${item.link}" target="_blank" style="display:block; margin-top:10px; text-align:center; color:${color}; font-weight:600; text-decoration:none; font-size:0.9rem;">
                    View Report <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        `;

        const marker = L.marker([lat, lng], {icon: icon}).bindPopup(popup);
        markers.addLayer(marker);
    });
}

export function flyToLocation(locStr) {
    const [lat, lng] = getCleanLoc(locStr);
    if(lat !== 0 && !isNaN(lat)) {
        map.flyTo([lat, lng], 10, { duration: 1.5 });
    }
}