import { getTypeColor } from './utils.js';
import { flyToLocation } from './map.js';

export function renderEventList(data) {
    const listEl = document.getElementById('eventList');
    listEl.innerHTML = '';
    document.getElementById('event-counter').innerText = data.length;

    data.forEach(item => {
        const el = document.createElement('div');
        let typeClass = item.type.includes('Flash') ? 'flash' : (item.type.includes('River') ? 'river' : 'urban');
        el.className = `event-card ${typeClass}`;
        el.innerHTML = `
            <div class="card-top">
                <span style="font-weight:700;">${item.type}</span>
                <span>${item.date}</span>
            </div>
            <div class="card-title">${item.distEn}</div>
            <div class="card-sub">${item.distLao}, ${item.prov}</div>
        `;
        el.onclick = () => flyToLocation(item.loc);
        listEl.appendChild(el);
    });
}

export function renderTable(data) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';
    data.forEach(item => {
        const row = `<tr>
            <td>${item.date}</td>
            <td><span style="color:${getTypeColor(item.type)}; font-weight:600;">${item.type}</span></td>
            <td>${item.distEn}</td>
            <td>${item.distLao}</td>
            <td>${item.prov}</td>
            <td>${item.cause}</td>
            <td style="font-family:monospace;">${item.loc}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

export function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('collapsed');
    const toggleBtn = document.getElementById('sidebar-toggle');
    if(document.getElementById('sidebar').classList.contains('collapsed')) {
        toggleBtn.style.display = 'block';
    } else {
        toggleBtn.style.display = 'none';
    }
}

export function toggleBottomPanel() {
    const panel = document.getElementById('bottomPanel');
    panel.style.display = panel.style.display === 'flex' ? 'none' : 'flex';
}