import React, { useState } from 'react';
import { Plus, ChevronUp, ChevronDown, Clock } from 'lucide-react';

const topicProgress = [
  { label: 'Quantitative Aptitude', value: 72, color: 'var(--color-brandColorOne)' },
  { label: 'Reasoning', value: 58, color: 'var(--color-brandColorTwo)' },
  { label: 'Verbal Ability', value: 55, color: 'var(--color-brandColorThree)' },
  { label: 'General Knowledge', value: 45, color: '#0EA5E9' },
  { label: 'Computer Awareness', value: 38, color: '#10B981' },
  { label: 'English Language', value: 61, color: '#F59E0B' },
];

const weeklyHours = [
  { day: 'Mon', hours: 4, target: 5 },
  { day: 'Tue', hours: 3, target: 5 },
  { day: 'Wed', hours: 5, target: 5 },
  { day: 'Thu', hours: 4, target: 5 },
  { day: 'Fri', hours: 2, target: 5 },
  { day: 'Sat', hours: 0, target: 5 },
  { day: 'Sun', hours: 0, target: 5 },
];

const mockTests = [
  { name: 'SSC CGL Mock #3', date: 'Feb 15, 2026', score: 145, max: 200, rank: 1247, percentile: 89 },
  { name: 'SSC CGL Mock #2', date: 'Feb 10, 2026', score: 138, max: 200, rank: 1680, percentile: 86 },
  { name: 'SSC CHSL Mock #1', date: 'Feb 5, 2026', score: 127, max: 200, rank: 2341, percentile: 81 },
  { name: 'SSC CGL Mock #1', date: 'Feb 1, 2026', score: 119, max: 200, rank: 3102, percentile: 76 },
];

const studyLogs = [
  { date: 'Feb 17, 2026', topic: 'Algebra - Equations', hours: 2.5, notes: 'Covered quadratic equations and word problems' },
  { date: 'Feb 16, 2026', topic: 'Reasoning - Seating Arrangement', hours: 1.5, notes: 'Linear and circular arrangements' },
  { date: 'Feb 15, 2026', topic: 'English - Error Spotting', hours: 2.0, notes: 'Grammar rules and common mistakes' },
];

export default function ProgressTracking() {
  const [showLogModal, setShowLogModal] = useState(false);
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  const totalHours = weeklyHours.reduce((s, d) => s + d.hours, 0);
  const targetHours = weeklyHours.length * 5;

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-semibold text-gray-800 mb-5">Topic-wise Progress</h3>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
          {topicProgress.map(({ label, value, color }) => (
            <div key={label}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-sm text-gray-700">{label}</span>
                <span className="text-sm font-bold" style={{ color }}>{value}%</span>
              </div>
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${value}%`, backgroundColor: color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-gray-800">Weekly Study Hours</h3>
          <div className="text-sm text-gray-600">
            <span className="font-bold text-brandOne">{totalHours}</span>
            <span className="text-gray-400">/{targetHours} hrs</span>
          </div>
        </div>
        <div className="flex items-end gap-2 h-40">
          {weeklyHours.map(({ day, hours, target }) => (
            <div key={day} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs text-gray-500 font-medium">{hours > 0 ? hours + 'h' : ''}</span>
              <div className="w-full flex flex-col-reverse rounded-lg overflow-hidden" style={{ height: 100 }}>
                <div
                  className="w-full rounded-lg transition-all duration-500"
                  style={{
                    height: `${(hours / 5) * 100}%`,
                    backgroundColor: hours >= 4 ? 'var(--color-brandColorOne)' : hours >= 2 ? 'var(--color-brandColorThree)' : '#E5E7EB'
                  }}
                />
              </div>
              <span className="text-xs text-gray-500">{day}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-brandOne" /><span className="text-xs text-gray-500">On target</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-brandThree" /><span className="text-xs text-gray-500">Partial</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-gray-200" /><span className="text-xs text-gray-500">Missed</span></div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Mock Test History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                {[['name', 'Test Name'], ['date', 'Date'], ['score', 'Score'], ['rank', 'Rank'], ['percentile', 'Percentile']].map(([field, label]) => (
                  <th key={field} className="px-5 py-3 text-left cursor-pointer select-none" onClick={() => handleSort(field)}>
                    <div className="flex items-center gap-1">
                      {label}
                      {sortField === field && (sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockTests.map((test, i) => (
                <tr key={i} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 text-sm font-medium text-gray-800">{test.name}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{test.date}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-800">{test.score}</span>
                      <span className="text-xs text-gray-400">/ {test.max}</span>
                      <div className="h-1.5 w-16 bg-gray-200 rounded-full">
                        <div className="h-full bg-brandOne rounded-full" style={{ width: `${(test.score / test.max) * 100}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-600">#{test.rank.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <span className={`text-sm font-bold ${test.percentile >= 85 ? 'text-emerald-600' : test.percentile >= 75 ? 'text-brandOne' : 'text-brandThree'}`}>
                      {test.percentile}th
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Study Log</h3>
          <button
            onClick={() => setShowLogModal(true)}
            className="flex items-center gap-1.5 bg-brandOne text-white text-sm px-4 py-2 rounded-lg hover:bg-brandOne/85 transition-colors"
          >
            <Plus size={15} /> Log Study Session
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                <th className="px-5 py-3 text-left">Date</th>
                <th className="px-5 py-3 text-left">Topic</th>
                <th className="px-5 py-3 text-left">Duration</th>
                <th className="px-5 py-3 text-left">Notes</th>
              </tr>
            </thead>
            <tbody>
              {studyLogs.map((log, i) => (
                <tr key={i} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 text-sm text-gray-600">{log.date}</td>
                  <td className="px-5 py-3 text-sm font-medium text-gray-800">{log.topic}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock size={14} className="text-brandOne" />
                      {log.hours}h
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-500 max-w-xs truncate">{log.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showLogModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full animate-fadeIn">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Log Study Session</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Topic</label>
                <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none" placeholder="e.g. Algebra - Quadratic Equations" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Date</label>
                  <input type="date" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none" defaultValue="2026-02-17" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Duration (hrs)</label>
                  <input type="number" step="0.5" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none" placeholder="1.5" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Notes</label>
                <textarea className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none resize-none" rows={3} placeholder="What did you study?" />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowLogModal(false)} className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => setShowLogModal(false)} className="flex-1 bg-brandOne text-white py-2 rounded-lg text-sm font-semibold hover:bg-brandOne/85 transition-colors">Save Session</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
