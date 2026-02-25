import React, { useState } from 'react';
import { Menu, Search, Bell, ChevronDown } from 'lucide-react';

export default function User_Header({ onToggleSidebar, currentSection }) {
  const [showNotifications, setShowNotifications] = useState(false);

  const sectionTitles = {
    'dashboard': 'Dashboard Overview',
    'career-report': 'Career Report',
    'roadmap': '6-Month Roadmap',
    'progress': 'Progress Tracking',
    'counselling': 'Counselling Sessions',
    'resources': 'Resources Library',
    'exam-detail': 'Exam Detail View',
    'settings': 'Account Settings',
  };

  const notifications = [
    { id: 1, text: 'New mock test available: SSC CGL 2026', time: '2h ago', unread: true },
    { id: 2, text: 'Your counselling session is tomorrow at 10AM', time: '5h ago', unread: true },
    { id: 3, text: 'Career Report has been updated', time: '1d ago', unread: false },
  ];

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 gap-4 sticky top-0 z-30 shadow-sm">
      <button
        onClick={onToggleSidebar}
        className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
      >
        <Menu size={20} />
      </button>

      <div className="flex-1">
        <h1 className="text-lg font-semibold text-gray-800">{sectionTitles[currentSection] || 'Dashboard'}</h1>
      </div>
      <div className="relative hidden md:block">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="pl-9 pr-4 py-2 bg-gray-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-brandOne/30 focus:bg-white transition-all w-56"
        />
      </div>
      <div className="relative">
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-brandThree rounded-full"></span>
        </button>

        {showNotifications && (
          <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 animate-fadeIn">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <span className="font-semibold text-gray-800">Notifications</span>
              <span className="text-xs text-brandOne cursor-pointer hover:underline">Mark all read</span>
            </div>
            {notifications.map(n => (
              <div key={n.id} className={`p-4 border-b border-gray-50 flex gap-3 hover:bg-gray-50 cursor-pointer ${n.unread ? 'bg-indigo-50/50' : ''}`}>
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${n.unread ? 'bg-brandOne' : 'bg-gray-300'}`}></div>
                <div>
                  <p className="text-sm text-gray-700">{n.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="w-9 h-9 rounded-full grad-accent flex items-center justify-center text-white font-bold text-sm">
          B
        </div>
        <div className="hidden md:block">
          <div className="text-sm font-medium text-gray-800">Bindu</div>
          <div className="text-xs text-gray-500">ID_14569</div>
        </div>
        <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
      </div>
    </header>
  );
}
