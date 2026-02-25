import React, { useState } from 'react';
import { ClipboardList, Target, CheckSquare, Clock, CheckCircle2, Circle, Calendar, ArrowRight, TrendingUp, Award } from 'lucide-react';
import User_Header from './Header';
import Sidebar from './Sidebar';

const stats = [
  { label: 'Mock Tests Taken', value: '12', icon: ClipboardList, color: 'from-brandOne to-[var(--color-brandColorOne)]', bg: 'bg-indigo-50', textColor: 'text-brandOne' },
  { label: 'Average Score', value: '78%', icon: Target, color: 'from-brandTwo to-brandTwo', bg: 'bg-purple-50', textColor: 'text-brandTwo' },
  { label: 'Tasks Completed', value: '8/12', icon: CheckSquare, color: 'from-brandThree to-brandFour', bg: 'bg-orange-50', textColor: 'text-brandThree' },
  { label: 'Study Hours', value: '42h', icon: Clock, color: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-50', textColor: 'text-emerald-600' },
];

const initialTasks = [
  { id: 1, label: 'Complete Quantitative Aptitude - Chapter 5', done: true },
  { id: 2, label: 'Take SSC CGL Mock Test #3', done: true },
  { id: 3, label: 'Review English Grammar Rules', done: false },
  { id: 4, label: 'Practice Reasoning - Seating Arrangement', done: false },
  { id: 5, label: 'Read Current Affairs (Feb 15-17)', done: false },
  { id: 6, label: 'Analyze previous mock test errors', done: true },
];

const examUpdates = [
  { exam: 'SSC CGL 2026', date: 'Mar 15, 2026', type: 'Notification', color: 'bg-indigo-100 text-indigo-700', status: 'Apply Now' },
  { exam: 'IBPS PO 2026', date: 'Apr 20, 2026', type: 'Application', color: 'bg-purple-100 text-purple-700', status: 'Upcoming' },
  { exam: 'SBI Clerk 2026', date: 'May 10, 2026', type: 'Exam Date', color: 'bg-orange-100 text-orange-700', status: 'Upcoming' },
  { exam: 'CHSL 2026', date: 'Jun 5, 2026', type: 'Result', color: 'bg-green-100 text-green-700', status: 'Watch' },
];

export default function DashboardOverview({ onNavigate }) {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const completedCount = tasks.filter(t => t.done).length;

  return (
    <>
    
    
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-gradient-to-r from-[#1E1B4B] via-[#2D1B69] to-[var(--color-brandColorTwo)] rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-full opacity-10">
          <div className="w-48 h-48 rounded-full bg-white absolute -right-12 -top-12"></div>
          <div className="w-32 h-32 rounded-full bg-white absolute right-16 bottom-4"></div>
        </div>
        <div className="relative z-10">
          <p className="text-purple-200 text-sm mb-1">Good morning,</p>
          <h2 className="text-2xl font-bold mb-1">Bindu! 👋</h2>
          <p className="text-purple-300 text-sm">Your SSC CGL exam is in <span className="text-brandThree font-semibold">82 days</span>. Keep pushing!</p>
          <div className="flex items-center gap-4 mt-4">
            <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">
              <span className="text-purple-300">Rank:</span> <span className="text-white font-semibold">#247 / 12,450</span>
            </div>
            <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">
              <span className="text-purple-300">Streak:</span> <span className="text-brandThree font-semibold">7 days 🔥</span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg, textColor }) => (
          <div key={label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center mb-3`}>
              <Icon size={20} className={textColor} />
            </div>
            <div className="text-2xl font-bold text-gray-800">{value}</div>
            <div className="text-sm text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-800">Today's Tasks</h3>
              <p className="text-xs text-gray-500">{completedCount}/{tasks.length} completed</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-24 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full grad-brand rounded-full transition-all duration-500"
                  style={{ width: `${(completedCount / tasks.length) * 100}%` }}
                />
              </div>
              <span className="text-xs text-gray-500">{Math.round((completedCount / tasks.length) * 100)}%</span>
            </div>
          </div>
          <div className="space-y-2">
            {tasks.map(task => (
              <div
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
              >
                <div className="mt-0.5 flex-shrink-0">
                  {task.done
                    ? <CheckCircle2 size={18} className="text-brandOne" />
                    : <Circle size={18} className="text-gray-300 group-hover:text-gray-400 transition-colors" />
                  }
                </div>
                <span className={`text-sm ${task.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                  {task.label}
                </span>
              </div>
            ))}
          </div>
          <button className="mt-3 text-sm text-brandOne font-medium hover:underline flex items-center gap-1">
            + Add Task
          </button>
        </div>
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={18} className="text-brandOne" />
              <h3 className="font-semibold text-gray-800">This Week</h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Study Hours</span>
                  <span className="font-medium">14/20 hrs</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full"><div className="h-full w-[70%] bg-brandOne rounded-full"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Mock Tests</span>
                  <span className="font-medium">2/3</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full"><div className="h-full w-[67%] bg-brandThree rounded-full"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Topics Covered</span>
                  <span className="font-medium">5/8</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full"><div className="h-full w-[62%] bg-brandTwo rounded-full"></div></div>
              </div>
            </div>
          </div>

          <div className="grad-accent rounded-xl p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Award size={18} />
              <span className="font-semibold text-sm">Top Match</span>
            </div>
            <div className="text-2xl font-bold">SSC CGL</div>
            <div className="text-orange-100 text-sm">89% suitability</div>
            <button
              onClick={() => onNavigate('exam-detail')}
              className="mt-3 bg-white/20 hover:bg-white/30 text-white text-xs rounded-lg px-3 py-1.5 flex items-center gap-1 w-fit transition-colors"
            >
              View Details <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Exam Updates</h3>
          <button className="text-sm text-brandOne hover:underline flex items-center gap-1">
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {examUpdates.map(exam => (
            <div key={exam.exam} className="border border-gray-200 rounded-xl p-4 hover:border-brandOne/30 hover:shadow-sm transition-all cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${exam.color}`}>{exam.type}</span>
                <Calendar size={14} className="text-gray-400" />
              </div>
              <h4 className="font-semibold text-gray-800 text-sm">{exam.exam}</h4>
              <p className="text-xs text-gray-500 mt-1">{exam.date}</p>
              <button className="mt-3 text-xs font-medium text-brandOne hover:underline">{exam.status} →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
