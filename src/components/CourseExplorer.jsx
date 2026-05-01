import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Upload, X, Trash2, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';

const CourseExplorer = ({ courses, selectedCourses, onToggleCourse, onClearAll, onFileUpload }) => {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  const departments = ['All', ...new Set(courses.map(c => c.department))];

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.code.toLowerCase().includes(search.toLowerCase()) ||
                          c.instructors.some(i => i.toLowerCase().includes(search.toLowerCase()));
    const matchesDept = deptFilter === 'All' || c.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Search & Filters */}
      <div className="flex flex-col gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="Search courses, codes, or instructors..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 items-center overflow-x-auto pb-1 scrollbar-hide">
          <Filter size={16} className="text-slate-400 shrink-0" />
          {departments.map(dept => (
            <button
              key={dept}
              onClick={() => setDeptFilter(dept)}
              className={clsx(
                "px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                deptFilter === dept 
                  ? "bg-primary text-white shadow-md shadow-primary/20" 
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200"
              )}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Course List */}
      <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-2">
        {filteredCourses.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-400 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed text-center px-4">
            {courses.length === 0 ? (
              <p className="text-sm">Initializing course data...</p>
            ) : (
              <p className="text-sm">No courses found matching your search or filters.</p>
            )}
          </div>
        ) : (
          filteredCourses.map(course => {
            const isSelected = selectedCourses.some(sc => sc.id === course.id);
            return (
              <motion.div
                layout
                key={course.id}
                onClick={() => onToggleCourse(course)}
                className={clsx(
                  "p-4 rounded-2xl border-2 cursor-pointer transition-all hover:translate-x-1",
                  isSelected 
                    ? "border-primary bg-primary/5 shadow-sm" 
                    : "border-transparent bg-white dark:bg-slate-900 shadow-sm hover:border-slate-200 dark:hover:border-slate-700"
                )}
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 uppercase">
                        {course.code}
                      </span>
                      <span className="text-[10px] font-medium text-slate-400">{course.department}</span>
                    </div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm leading-tight">
                      {course.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                      {course.instructors.join(', ')}
                    </p>
                  </div>
                  <div className={clsx(
                    "shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                    isSelected ? "bg-primary border-primary text-white" : "border-slate-200 dark:border-slate-700"
                  )}>
                    {isSelected && <CheckCircle2 size={12} />}
                  </div>
                </div>
                <div className="flex gap-4 mt-3 pt-3 border-t border-slate-50 dark:border-slate-800/50">
                   <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Room</span>
                      <span className="text-xs font-semibold">{course.room}</span>
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Credits</span>
                      <span className="text-xs font-semibold">{course.credits}</span>
                   </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex gap-2 p-4 bg-white dark:bg-slate-900 rounded-2xl border shadow-sm mt-auto">
        <button 
          onClick={onClearAll}
          disabled={selectedCourses.length === 0}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-semibold hover:bg-red-50 hover:text-red-600 disabled:opacity-50 disabled:hover:bg-slate-100 disabled:hover:text-slate-600 transition-all"
        >
          <Trash2 size={18} />
          <span>Clear All Selections</span>
        </button>
      </div>
    </div>
  );
};

export default CourseExplorer;
