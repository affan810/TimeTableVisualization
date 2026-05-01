import React, { useState, useEffect } from 'react';
import { parseExcelFromUrl } from './utils/parser';
import TimetableGrid from './components/TimetableGrid';
import CourseExplorer from './components/CourseExplorer';
import { Layout, Calendar as CalendarIcon, List, Download, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [courses, setCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load default timetable on mount
  useEffect(() => {
    const loadDefault = async () => {
      try {
        const parsedCourses = await parseExcelFromUrl('/timetable.xlsx');
        setCourses(parsedCourses);
        
        // Restore selections
        const saved = localStorage.getItem('selected_courses');
        if (saved) {
          const parsedSaved = JSON.parse(saved);
          setSelectedCourses(parsedCourses.filter(c => parsedSaved.includes(c.id)));
        }
      } catch (err) {
        console.error("Failed to load default timetable:", err);
      } finally {
        setLoading(false);
      }
    };
    loadDefault();
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('selected_courses', JSON.stringify(selectedCourses.map(c => c.id)));
  }, [selectedCourses]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const parsedCourses = await parseExcel(file);
      setCourses(parsedCourses);
      localStorage.setItem('all_courses', JSON.stringify(parsedCourses));
    } catch (err) {
      console.error("Error parsing file:", err);
      alert("Failed to parse Excel file. Please ensure it follows the required format.");
    }
  };

  const toggleCourse = (course) => {
    setSelectedCourses(prev => 
      prev.find(c => c.id === course.id) 
        ? prev.filter(c => c.id !== course.id)
        : [...prev, course]
    );
  };

  const clearAll = () => {
    if (window.confirm("Clear all selected courses?")) {
      setSelectedCourses([]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
        <div className="bg-slate-900 dark:bg-slate-100 py-1 text-center w-full">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
            Made with Hate by ITUS
          </span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-500 font-medium animate-pulse">Initializing Timetable...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      {/* Top Banner */}
      <div className="bg-slate-900 dark:bg-slate-100 py-1 text-center">
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
          Made with Hate by ITUS
        </span>
      </div>

      {/* Navbar */}
      <header className="h-16 shrink-0 border-b bg-white dark:bg-slate-900 flex items-center justify-between px-8 z-30">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-xl shadow-lg shadow-primary/30 text-white">
            <CalendarIcon size={20} />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 dark:text-white tracking-tight">TimeTable<span className="text-primary text-xl leading-none">.</span>Pro</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Academic Course Manager</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full border">
             <Sparkles size={14} className="text-amber-500" />
             <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
               {selectedCourses.length} Courses Selected
             </span>
          </div>
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 flex overflow-hidden p-6 gap-6">
        {/* Left: Calendar View */}
        <section className="flex-1 min-w-0">
          <TimetableGrid selectedCourses={selectedCourses} />
        </section>

        {/* Right: Course Selection */}
        <aside className="w-96 shrink-0 h-full">
          <CourseExplorer 
            courses={courses} 
            selectedCourses={selectedCourses}
            onToggleCourse={toggleCourse}
            onClearAll={clearAll}
          />
        </aside>
      </main>

      {/* Background Decorative Elements */}
      <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 left-0 -z-10 w-[300px] h-[300px] bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
}

export default App;
