import { Config } from './config.js';

export function getCleanLoc(locStr) {
    if(!locStr) return [0,0];
    const parts = locStr.split(',');
    return [parseFloat(parts[0]), parseFloat(parts[1])];
}

export function getTypeColor(type) {
    if(!type) return Config.colors.urban;
    if(type.includes("Flash")) return Config.colors.flash;
    if(type.includes("River")) return Config.colors.river;
    return Config.colors.urban;
}

export function exportCSV(data) {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Type,District,Province,Cause,Location,Link\n";
    data.forEach(row => {
        csvContent += `${row.date},${row.type},"${row.distEn}","${row.prov}","${row.cause}","${row.loc}","${row.link}"\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "flood_data_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

export function generateCSVTemplate() {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Type,District,Province,Cause,Coordinates,Link\n";
    csvContent += "2024-08-15,Flash Flood,Vangvieng,Vientiane,Heavy Rainfall,\"18.98615, 103.6066\",https://example.com\n";
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "bbhydro_import_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}