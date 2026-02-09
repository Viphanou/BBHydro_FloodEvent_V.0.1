export const Config = {
    mapCenter: [18.5, 103.5],
    mapZoom: 6,
    colors: {
        flash: "#ef4444",
        river: "#0284c7",
        urban: "#f59e0b",
        default: "#64748b"
    },
    basemaps: {
        osm: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        esri: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        terrain: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'
    }
};