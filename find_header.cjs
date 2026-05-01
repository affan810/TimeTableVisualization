const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, 'public', 'timetable.xlsx');
const workbook = XLSX.readFile(filePath);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

data.forEach((row, index) => {
  if (row.includes('Sl.No') || row.includes('Course Code')) {
    console.log(`Header found at row ${index}:`);
    console.log(row);
  }
});
