const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, 'public', 'timetable.xlsx');
const workbook = XLSX.readFile(filePath);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const json = XLSX.utils.sheet_to_json(sheet, { range: 1 });

if (json.length > 0) {
  console.log("Keys found with range: 1:");
  console.log(Object.keys(json[0]));
  console.log("\nFirst row sample:");
  console.log(json[0]);
} else {
  console.log("No data found with range: 1.");
}
