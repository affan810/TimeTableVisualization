const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, 'public', 'timetable.xlsx');
const workbook = XLSX.readFile(filePath);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const json = XLSX.utils.sheet_to_json(sheet);

if (json.length > 0) {
  console.log("Keys found in the first row:");
  console.log(Object.keys(json[0]));
  console.log("\nFirst row sample:");
  console.log(json[0]);
} else {
  console.log("No data found in the sheet.");
}
