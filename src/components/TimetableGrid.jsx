import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { Info, AlertCircle } from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const START_HOUR = 8;
const END_HOUR = 18;
const HOURS = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i);

const TimetableGrid = ({ selectedCourses }) => {
  const sessions = useMemo(() => {
    const all = [];
    selectedCourses.forEach(course => {
      course.parsedTimings.forEach(timing => {
        all.push({ ...timing, course });
      });
    });
    return all;
  }, [selectedCourses]);

  const conflicts = useMemo(() => {
    const conflictSet = new Set();
    for (let i = 0; i < sessions.length; i++) {
      for (let j = i + 1; j < sessions.length; j++) {
        const s1 = sessions[i];
        const s2 = sessions[j];
        if (s1.day === s2.day) {
          // Check for overlap
          if (Math.max(s1.start, s2.start) < Math.min(s1.end, s2.end)) {
            conflictSet.add(`${s1.course.id}-${s1.day}-${s1.start}`);
            conflictSet.add(`${s2.course.id}-${s2.day}-${s2.start}`);
          }
        }
      }
    }
    return conflictSet;
  }, [sessions]);

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-2xl border shadow-xl overflow-hidden">
      {/* Header */}
      <div className="grid grid-cols-[80px_1fr_1fr_1fr_1fr_1fr] border-b bg-slate-50/50 dark:bg-slate-800/50">
        <div className="p-4 border-r"></div>
        {DAYS.map(day => (
          <div key={day} className="p-4 text-center font-semibold text-slate-600 dark:text-slate-300 border-r last:border-r-0">
            {day}
          </div>
        ))}
      </div>

      {/* Grid Content */}
      <div className="flex-1 overflow-y-auto relative scrollbar-hide">
        <div className="grid grid-cols-[80px_1fr_1fr_1fr_1fr_1fr] h-[1000px] relative">
          {/* Hour Labels */}
          <div className="border-r bg-slate-50/30 dark:bg-slate-800/20">
            {HOURS.map(hour => (
              <div key={hour} className="h-[100px] p-2 text-xs font-medium text-slate-400 text-right">
                {hour}:00
              </div>
            ))}
          </div>

          {/* Grid Lines */}
          <div className="absolute inset-0 left-[80px] pointer-events-none">
            {HOURS.map(hour => (
              <div key={hour} className="h-[100px] border-b border-slate-100 dark:border-slate-800/50" />
            ))}
            <div className="absolute inset-0 flex">
              {DAYS.map((_, i) => (
                <div key={i} className="flex-1 border-r border-slate-100 dark:border-slate-800/50 last:border-r-0" />
              ))}
            </div>
          </div>

          {/* Sessions */}
          <div className="absolute inset-0 left-[80px]">
            <AnimatePresence>
              {sessions.map((session, idx) => {
                const isConflict = conflicts.has(`${session.course.id}-${session.day}-${session.start}`);
                const top = (session.start - START_HOUR) * 100;
                const height = (session.end - session.start) * 100;
                const left = (session.day * 20) + '%';
                const width = '20%';

                return (
                  <motion.div
                    key={`${session.course.id}-${session.day}-${session.start}-${idx}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    style={{
                      top: `${top}px`,
                      height: `${height}px`,
                      left: left,
                      width: `calc(${width} - 8px)`,
                      marginLeft: '4px',
                      backgroundColor: isConflict ? '#fee2e2' : session.course.color + '20',
                      borderColor: isConflict ? '#ef4444' : session.course.color,
                      color: isConflict ? '#b91c1c' : session.course.color,
                    }}
                    className={clsx(
                      "absolute p-3 rounded-xl border-2 shadow-sm transition-all group overflow-hidden cursor-pointer hover:shadow-lg hover:z-10",
                      isConflict && "animate-pulse"
                    )}
                  >
                    <div className="flex flex-col h-full">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-xs truncate">{session.course.code}</span>
                        {isConflict && <AlertCircle size={14} className="text-red-600" />}
                      </div>
                      <span className="text-[10px] font-medium opacity-80 mt-1">{session.course.room}</span>
                      
                      {/* Tooltip Overlay (CSS based for performance) */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white dark:bg-slate-800 p-3 flex flex-col gap-1 z-20 pointer-events-none transition-opacity">
                        <span className="font-bold text-xs">{session.course.name}</span>
                        <span className="text-[10px]">{session.course.instructors.join(', ')}</span>
                        <span className="text-[10px] font-mono">{session.timeStr}</span>
                        {isConflict && <span className="text-[9px] text-red-500 font-bold uppercase mt-1">Time Clash!</span>}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimetableGrid;
