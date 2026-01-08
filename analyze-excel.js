const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

const manualPath = path.resolve('../Nkedu Apsheet.xlsx');
console.log('Reading file from:', manualPath);

try {
    if (!fs.existsSync(manualPath)) {
        console.error('File not found at:', manualPath);
        process.exit(1);
    }

    const workbook = XLSX.readFile(manualPath);
    const sheetNames = workbook.SheetNames;

    let output = '';
    sheetNames.forEach(name => {
        output += `\n[SHEET: ${name}]\n`;
        const sheet = workbook.Sheets[name];
        const range = XLSX.utils.decode_range(sheet['!ref']);
        const headers = [];
        for (let C = range.s.c; C <= range.e.c; ++C) {
            const cell = sheet[XLSX.utils.encode_cell({ c: C, r: range.s.r })];
            headers.push(cell ? cell.v : `UNKNOWN_${C}`);
        }
        output += `Headers: ${JSON.stringify(headers)}\n`;

        const sample = [];
        if (range.e.r > range.s.r) {
            for (let C = range.s.c; C <= range.e.c; ++C) {
                const cell = sheet[XLSX.utils.encode_cell({ c: C, r: range.s.r + 1 })];
                sample.push(cell ? cell.v : null);
            }
            output += `Sample Data: ${JSON.stringify(sample)}\n`;
        } else {
            output += 'No data rows found.\n';
        }
    });
    fs.writeFileSync('schema_analysis.txt', output);
    console.log('Analysis saved to schema_analysis.txt');

} catch (error) {
    console.error('Error reading excel:', error);
    fs.writeFileSync('schema_analysis.txt', `Error: ${error.message}`);
}
