const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, 'public', 'timetable.xlsx');
const workbook = XLSX.readFile(filePath);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const json = XLSX.utils.sheet_to_json(sheet, { range: 2 });

console.log("First data row with range: 2:");
console.log(json[0]);
