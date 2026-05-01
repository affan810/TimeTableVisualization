import * as XLSX from 'xlsx';

export const parseExcelFromUrl = async (url) => {
  try {
    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    const data = new Uint8Array(arrayBuffer);
    const workbook = XLSX.read(data, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    // Skip the first 2 rows to get correct headers (specific to this Excel format)
    const json = XLSX.utils.sheet_to_json(worksheet, { range: 2 });
    
    return json.map((row, index) => {
      const rawTimings = row['Timings'] || '';
      const parsedTimings = parseTimingString(rawTimings);
      
      return {
        id: `course-${index}-${row['Course Code']}`,
        slNo: row['Sl.No'],
        department: row['Department'],
        code: row['Course Code'],
        name: row['Course Name'],
        fullName: row['Course Code and Name'],
        credits: row['Credits'],
        instructors: [row['Instructor 1'], row['Instructor 2'], row['Instructor 3']].filter(Boolean),
        timings: rawTimings,
        parsedTimings,
        room: row['Class Room'],
        color: getRandomColor(index)
      };
    }).filter(c => c.code && c.parsedTimings.length > 0);
  } catch (error) {
    console.error("Error loading default timetable:", error);
    throw error;
  }
};

export const parseExcel = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        // Skip the first row (title)
        const json = XLSX.utils.sheet_to_json(worksheet, { range: 1 });
        
        const courses = json.map((row, index) => {
          const rawTimings = row['Timings'] || '';
          const parsedTimings = parseTimingString(rawTimings);
          
          return {
            id: `course-${index}-${row['Course Code']}`,
            slNo: row['Sl.No'],
            department: row['Department'],
            code: row['Course Code'],
            name: row['Course Name'],
            fullName: row['Course Code and Name'],
            credits: row['Credits'],
            instructors: [row['Instructor 1'], row['Instructor 2'], row['Instructor 3']].filter(Boolean),
            timings: rawTimings,
            parsedTimings,
            room: row['Class Room'],
            color: getRandomColor(index)
          };
        }).filter(c => c.code && c.parsedTimings.length > 0);
        
        resolve(courses);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

const dayMap = { 
  'Mon': 0, 'Monday': 0,
  'Tue': 1, 'Tuesday': 1,
  'Wed': 2, 'Wednesday': 2,
  'Thu': 3, 'Thursday': 3,
  'Fri': 4, 'Friday': 4 
};

export const parseTimingString = (str) => {
  if (!str) return [];
  // Regex to match "Day (HH:MM)" format, handles multiple entries
  const regex = /([A-Z][a-z]{2,})\s*\((\d{1,2}:\d{2})\)/g;
  const matches = [...str.matchAll(regex)];
  
  return matches.map(match => {
    const dayStr = match[1];
    const timeStr = match[2];
    let [hours, minutes] = timeStr.split(':').map(Number);
    
    // Simple heuristic: if hours < 8, it's likely PM (3:45 -> 15:45)
    if (hours < 8) hours += 12;
    
    const start = hours + (minutes / 60);
    
    return {
      day: dayMap[dayStr] ?? -1,
      dayName: dayStr,
      start,
      end: start + 1.5, // Default 1.5 hour duration
      timeStr
    };
  }).filter(t => t.day !== -1);
};

const getRandomColor = (index) => {
  const colors = [
    '#6366f1', '#8b5cf6', '#d946ef', '#f43f5e', '#f59e0b', 
    '#10b981', '#06b6d4', '#3b82f6', '#ec4899', '#84cc16'
  ];
  return colors[index % colors.length];
};
