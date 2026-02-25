import React from 'react';
import {
  LayoutDashboard, FileText, Map, TrendingUp, Video, BookOpen,
  Search, Settings, LogOut, ChevronRight, Sparkles
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import DashboardOverview from './DashboardOverview';
import CareerReport from './CareerReport';
import Roadmap from './Roadmap';
import ProgressTracking from './ProgressTracking';
import CounsellingSessions from './CounsellingSessions';
import ResourcesLibrary from './ResourcesLibrary';
import ExamDetailView from './ExamDetailView';
import AccountSettings from './AccountSettings';


const navItems = [
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { id: 'career-report', label: 'Career Report', path: '/dashboard/career-report', icon: FileText },
  { id: 'roadmap', label: '6-Month Roadmap', path: '/dashboard/roadmap', icon: Map },
  { id: 'progress', label: 'Progress Tracking', path: '/dashboard/progress-tracking', icon: TrendingUp },
  { id: 'counselling', label: 'Counselling Sessions', path: '/dashboard/counselling-sessions', icon: Video },
  { id: 'resources', label: 'Resources Library', path: '/dashboard/resources-library', icon: BookOpen },
  { id: 'exam-detail', label: 'Exam Detail View', path: '/dashboard/exam-detail', icon: Search },
  { id: 'settings', label: 'Account Settings', path: '/dashboard/settings', icon: Settings },
];


export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();
  const location = useLocation();


  return (
    <aside className={`fixed left-0 top-0 h-full z-40 transition-all duration-300 ${isOpen ? 'w-64' : 'w-16'} grad-sidebar flex flex-col shadow-2xl`}>
      <div className="flex items-center gap-3 p-4 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl grad-brand flex items-center justify-center flex-shrink-0">
          <Sparkles size={18} className="text-white" />
        </div>
        {isOpen && (
          <div className="overflow-hidden">
            <div className="text-white font-bold text-xl tracking-wider">ARTHA</div>
            <div className="text-purple-300 text-xs">Admin Portal</div>
          </div>
        )}
      </div>
      <nav className="flex-1 py-4 overflow-y-auto scrollbar-thin">
        {navItems.map(({ id, label, icon: Icon, path }) => {
          const active = location.pathname === path;

          return (
            <button
              key={id}
              onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-200 group relative ${active
                  ? 'bg-brandOne/20 text-white border-r-2 border-brandOne'
                  : 'text-purple-300 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Icon size={20} className="flex-shrink-0" />
              {isOpen && <span className="text-sm font-medium truncate">{label}</span>}
              {active && isOpen && (
                <ChevronRight size={14} className="ml-auto text-brandOne" />
              )}
              {!isOpen && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none z-50 transition-opacity">
                  {label}
                </div>
              )}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className={`flex items-center gap-3 ${!isOpen && 'justify-center'}`}>
          <div className="w-8 h-8 rounded-full grad-accent flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            B
          </div>
          {isOpen && (
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-medium truncate">Bindu</div>
              <div className="text-purple-400 text-xs">ID_14569</div>
            </div>
          )}
          {isOpen && (
            <button className="text-purple-400 hover:text-red-400 transition-colors">
              <LogOut size={16} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
