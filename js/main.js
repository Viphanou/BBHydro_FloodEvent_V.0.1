import { getRawData, addEvents } from './data.js';
import { initMap, updateMapMarkers } from './map.js';
import { renderEventList, renderTable, toggleSidebar, toggleBottomPanel } from './ui.js';
import { exportCSV, generateCSVTemplate } from './utils.js';
import { generateSituationReport } from './gemini.js';

// State
let currentData = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initMap('map');
    
    // Initial Load
    currentData = getRawData();
    populateYearDropdown();
    renderApp(currentData);
    
    setupEventListeners();
});

function renderApp(data) {
    updateMapMarkers(data);
    renderEventList(data);
    renderTable(data);
}

function populateYearDropdown() {
    const years = [...new Set(getRawData().map(d => d.date.substring(0, 4)))].sort().reverse();
    const select = document.getElementById('yearSelect');
    
    // Keep 'all' option, remove others
    while(select.options.length > 1) { select.remove(1); }
    
    years.forEach(y => {
        const opt = document.createElement('option');
        opt.value = y;
        opt.innerText = y;
        select.appendChild(opt);
    });
}

function filterData() {
    const searchVal = document.getElementById('searchInput').value.toLowerCase();
    const yearVal = document.getElementById('yearSelect').value;
    
    // Get Checked Filters
    const checkedTypes = Array.from(document.querySelectorAll('.type-filter:checked')).map(cb => cb.value);
    const checkedCauses = Array.from(document.querySelectorAll('.cause-filter:checked')).map(cb => cb.value);

    const filtered = getRawData().filter(item => {
        // Search
        const matchSearch = item.distEn.toLowerCase().includes(searchVal) || 
                            item.prov.toLowerCase().includes(searchVal) || 
                            item.cause.toLowerCase().includes(searchVal);
        
        // Year
        const matchYear = yearVal === 'all' || item.date.startsWith(yearVal);

        // Type
        let matchType = false;
        if (checkedTypes.includes("Flash Flood") && item.type === "Flash Flood") matchType = true;
        if (checkedTypes.includes("River Flood") && item.type === "River Flood") matchType = true;
        if (checkedTypes.includes("Flood") && item.type === "Flood") matchType = true;

        // Cause
        let matchCause = false;
        if (checkedCauses.length === 0) matchCause = true;
        checkedCauses.forEach(c => {
            if(item.cause.toLowerCase().includes(c.toLowerCase())) matchCause = true;
        });
        if(document.querySelectorAll('.cause-filter:checked').length === 0) matchCause = false;

        return matchSearch && matchType && matchCause && matchYear;
    });

    // Update global state and re-render
    currentData = filtered;
    renderApp(filtered);
}

// --- New Features Handlers ---

function handleAddEvent(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newEvent = {
        date: formData.get('date'),
        type: formData.get('type'),
        distEn: formData.get('distEn'),
        distLao: formData.get('distLao') || '-',
        prov: formData.get('prov'),
        cause: formData.get('cause'),
        loc: formData.get('loc'),
        link: formData.get('link') || '#'
    };

    addEvents(newEvent);
    
    // Refresh UI
    populateYearDropdown(); // In case a new year was added
    filterData(); // Re-apply filters
    
    // Reset & Close
    e.target.reset();
    document.getElementById('add-modal').style.display = 'none';
    alert("Event Added Successfully!");
}

function handleFileImport() {
    const fileInput = document.getElementById('csvInput');
    const file = fileInput.files[0];
    
    if(!file) return;

    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: function(results) {
            const importedEvents = results.data.map(row => ({
                date: row.Date,
                type: row.Type,
                distEn: row.District || row['District (En)'],
                distLao: row['District (Lao)'] || '-',
                prov: row.Province,
                cause: row.Cause,
                loc: row.Coordinates || row.Location,
                link: row.Link || '#'
            })).filter(e => e.date && e.loc); // Basic validation

            if(importedEvents.length > 0) {
                addEvents(importedEvents);
                populateYearDropdown();
                filterData();
                document.getElementById('import-modal').style.display = 'none';
                alert(`Successfully imported ${importedEvents.length} events.`);
            } else {
                alert("No valid events found in CSV. Please check the format.");
            }
        }
    });
}

// --- AI Report Handler ---
async function handleAIReport() {
    const modal = document.getElementById('ai-modal');
    const content = document.getElementById('ai-report-content');
    
    modal.style.display = 'flex';
    content.innerHTML = `
        <div class="ai-loader">
            <div class="spinner"></div>
            <span>Analyzing ${currentData.length} events...</span>
        </div>
    `;

    try {
        const markdownReport = await generateSituationReport(currentData);
        content.innerHTML = marked.parse(markdownReport);
    } catch (error) {
        content.innerHTML = `<div style="color:red; text-align:center;">Analysis Failed: ${error.message}</div>`;
    }
}

function setupEventListeners() {
    // Inputs
    document.getElementById('searchInput').addEventListener('keyup', filterData);
    document.getElementById('yearSelect').addEventListener('change', filterData);
    document.querySelectorAll('input[type=checkbox]').forEach(cb => cb.addEventListener('change', filterData));

    // Sidebar & Table Toggles
    document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);
    document.getElementById('btn-feed').addEventListener('click', toggleSidebar);
    document.getElementById('btn-table').addEventListener('click', toggleBottomPanel);
    document.getElementById('close-table').addEventListener('click', toggleBottomPanel);
    document.getElementById('btn-export').addEventListener('click', () => exportCSV(currentData));

    // Modal Triggers
    document.getElementById('btn-ai-report').addEventListener('click', handleAIReport);
    document.getElementById('btn-add-event').addEventListener('click', () => document.getElementById('add-modal').style.display = 'flex');
    document.getElementById('btn-import').addEventListener('click', () => document.getElementById('import-modal').style.display = 'flex');

    // Modal Close Buttons
    document.querySelectorAll('.closeModal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = e.currentTarget.getAttribute('data-target');
            document.getElementById(targetId).style.display = 'none';
        });
    });

    // Form Submissions
    document.getElementById('addEventForm').addEventListener('submit', handleAddEvent);
    
    // Import Logic
    document.getElementById('drop-zone').addEventListener('click', () => document.getElementById('csvInput').click());
    document.getElementById('csvInput').addEventListener('change', handleFileImport);
    document.getElementById('btn-download-template').addEventListener('click', generateCSVTemplate);
}