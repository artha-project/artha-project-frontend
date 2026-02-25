import React, { useState } from 'react';
import { CheckCircle2, Circle, Clock, Target, ChevronDown, ChevronUp, BookOpen, Zap, Award } from 'lucide-react';

const roadmapData = [
  {
    month: 1,
    label: 'Jan 2026',
    theme: 'Foundation Building',
    status: 'completed',
    color: '#10B981',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    tasks: [
      { id: 1, label: 'Number Systems & Simplification', done: true },
      { id: 2, label: 'Percentages & Profit-Loss', done: true },
      { id: 3, label: 'Basic Reasoning Concepts', done: true },
      { id: 4, label: 'English Basics & Grammar', done: true },
    ]
  },
  {
    month: 2,
    label: 'Feb 2026',
    theme: 'Skill Development',
    status: 'current',
    color: 'var(--color-brandColorOne)',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    tasks: [
      { id: 5, label: 'Algebra & Equations', done: true },
      { id: 6, label: 'Advanced Reasoning', done: false },
      { id: 7, label: 'English Grammar - Advanced', done: false },
      { id: 8, label: 'GK - Static & Current Affairs', done: false },
    ]
  },
  {
    month: 3,
    label: 'Mar 2026',
    theme: 'Speed & Accuracy',
    status: 'upcoming',
    color: 'var(--color-brandColorThree)',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    tasks: [
      { id: 9, label: 'Full-length Mock Tests', done: false },
      { id: 10, label: 'Error Analysis & Correction', done: false },
      { id: 11, label: 'Vocabulary Building', done: false },
      { id: 12, label: 'Time Management Practice', done: false },
    ]
  },
  {
    month: 4,
    label: 'Apr 2026',
    theme: 'Full Mock Tests',
    status: 'upcoming',
    color: 'var(--color-brandColorTwo)',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    tasks: [
      { id: 13, label: 'Weekly Mock Series (4 tests)', done: false },
      { id: 14, label: 'Previous Year Questions', done: false },
      { id: 15, label: 'Complete Revision', done: false },
      { id: 16, label: 'Weak Area Improvement', done: false },
    ]
  },
  {
    month: 5,
    label: 'May 2026',
    theme: 'Final Preparation',
    status: 'upcoming',
    color: '#0EA5E9',
    bgColor: 'bg-sky-50',
    borderColor: 'border-sky-200',
    tasks: [
      { id: 17, label: 'Intensive Mock Practice', done: false },
      { id: 18, label: 'Current Affairs Revision', done: false },
      { id: 19, label: 'Exam Strategy Planning', done: false },
      { id: 20, label: 'Final Topic Revision', done: false },
    ]
  },
  {
    month: 6,
    label: 'Jun 2026',
    theme: 'Exam Month',
    status: 'upcoming',
    color: '#F59E0B',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    tasks: [
      { id: 21, label: 'Light Revision Only', done: false },
      { id: 22, label: 'SSC CGL Tier 1 Exam', done: false },
      { id: 23, label: 'Post-exam Analysis', done: false },
    ]
  },
];

export default function Roadmap() {
  const [expandedMonths, setExpandedMonths] = useState([1, 2]);
  const [tasks, setTasks] = useState(
    roadmapData.flatMap(m => m.tasks).reduce((acc, t) => ({ ...acc, [t.id]: t.done }), {})
  );

  const toggleMonth = (month) => {
    setExpandedMonths(prev =>
      prev.includes(month) ? prev.filter(m => m !== month) : [...prev, month]
    );
  };

  const toggleTask = (id) => {
    setTasks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-brandOne mb-1">35%</div>
          <div className="text-sm text-gray-500">Month 2 Progress</div>
          <div className="mt-2 h-2 bg-gray-100 rounded-full">
            <div className="h-full w-[35%] bg-brandOne rounded-full" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-brandThree mb-1">2/6</div>
          <div className="text-sm text-gray-500">Tasks This Month</div>
          <div className="text-xs text-gray-400 mt-1">Feb 2026</div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-brandTwo mb-1">SSC</div>
          <div className="text-sm text-gray-500">Target Exam</div>
          <div className="text-xs text-gray-400 mt-1">May - Jun 2026</div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-800">Overall Roadmap Progress</h3>
          <span className="text-sm font-medium text-brandOne">Month 2 of 6</span>
        </div>
        <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full w-[25%] grad-brand rounded-full" />
        </div>
        <div className="flex justify-between mt-2">
          {roadmapData.map(m => (
            <span key={m.month} className={`text-xs ${m.status === 'completed' ? 'text-emerald-600 font-medium' : m.status === 'current' ? 'text-brandOne font-bold' : 'text-gray-400'}`}>
              M{m.month}
            </span>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        {roadmapData.map((month) => {
          const isExpanded = expandedMonths.includes(month.month);
          const completedTasks = month.tasks.filter(t => tasks[t.id]).length;

          return (
            <div key={month.month} className={`bg-white rounded-xl shadow-sm border-2 ${month.status === 'current' ? 'border-brandOne' : 'border-gray-100'} overflow-hidden`}>
              <button
                onClick={() => toggleMonth(month.month)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ backgroundColor: month.color }}
                >
                  {month.month}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-800">{month.label}</span>
                    {month.status === 'completed' && (
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">✓ Completed</span>
                    )}
                    {month.status === 'current' && (
                      <span className="text-xs bg-indigo-100 text-brandOne px-2 py-0.5 rounded-full font-medium">● Current Month</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 mt-0.5">{month.theme}</div>
                </div>
                <div className="text-right mr-4">
                  <div className="text-sm font-semibold" style={{ color: month.color }}>
                    {completedTasks}/{month.tasks.length}
                  </div>
                  <div className="text-xs text-gray-400">tasks done</div>
                </div>

                {isExpanded ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
              </button>

              {isExpanded && (
                <div className={`border-t border-gray-100 p-5 ${month.bgColor}`}>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {month.tasks.map(task => (
                      <div
                        key={task.id}
                        onClick={() => toggleTask(task.id)}
                        className="flex items-center gap-3 p-3 bg-white rounded-lg cursor-pointer hover:shadow-sm transition-all border border-transparent hover:border-gray-200 group"
                      >
                        {tasks[task.id]
                          ? <CheckCircle2 size={18} className="flex-shrink-0" style={{ color: month.color }} />
                          : <Circle size={18} className="flex-shrink-0 text-gray-300 group-hover:text-gray-400 transition-colors" />
                        }
                        <span className={`text-sm ${tasks[task.id] ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                          {task.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
