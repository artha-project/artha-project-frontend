import React, { useState } from 'react';
import { Search, Play, FileText, BookOpen, Filter, Download, Clock, Eye } from 'lucide-react';

const resources = [
  { id: 1, title: 'SSC CGL Complete Quant Mastery', type: 'Video', category: 'Quantitative', duration: '4h 30m', views: 12400, thumbnail: '📹', featured: true },
  { id: 2, title: 'Reasoning Shortcut Tricks PDF', type: 'PDF', category: 'Reasoning', size: '2.4 MB', views: 8700, thumbnail: '📄', featured: false },
  { id: 3, title: 'SSC CGL Mock Test Series 2026', type: 'Test Series', category: 'Mock Tests', tests: '25 Tests', views: 15200, thumbnail: '📝', featured: true },
  { id: 4, title: 'English Grammar Complete Guide', type: 'PDF', category: 'English', size: '3.8 MB', views: 6300, thumbnail: '📄', featured: false },
  { id: 5, title: 'GK Current Affairs Feb 2026', type: 'PDF', category: 'General Knowledge', size: '1.2 MB', views: 9100, thumbnail: '📄', featured: false },
  { id: 6, title: 'Vocabulary Building Masterclass', type: 'Video', category: 'English', duration: '2h 15m', views: 4800, thumbnail: '📹', featured: false },
  { id: 7, title: 'SSC CHSL Previous Year Papers', type: 'PDF', category: 'Mock Tests', size: '5.6 MB', views: 11200, thumbnail: '📄', featured: false },
  { id: 8, title: 'Data Interpretation Crash Course', type: 'Video', category: 'Quantitative', duration: '3h 20m', views: 7600, thumbnail: '📹', featured: false },
];

const typeColors = {
  'Video': 'bg-red-100 text-red-600',
  'PDF': 'bg-blue-100 text-blue-600',
  'Test Series': 'bg-green-100 text-green-600',
};

const typeIcons = {
  'Video': Play,
  'PDF': FileText,
  'Test Series': BookOpen,
};

export default function ResourcesLibrary() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = ['All', 'Video', 'PDF', 'Test Series'];

  const filtered = resources.filter(r => {
    const matchType = activeFilter === 'All' || r.type === activeFilter;
    const matchSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 relative min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              type="text"
              placeholder="Search resources..."
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-brandOne/30 outline-none"
            />
          </div>
          <div className="flex gap-2">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === f
                    ? 'bg-brandOne text-white'
                    : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter size={14} /> Filter
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Resources', value: resources.length, color: 'text-brandOne' },
          { label: 'Videos Available', value: resources.filter(r => r.type === 'Video').length, color: 'text-red-500' },
          { label: 'PDFs & Tests', value: resources.filter(r => r.type !== 'Video').length, color: 'text-blue-500' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map(resource => {
          const TypeIcon = typeIcons[resource.type];
          return (
            <div key={resource.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group cursor-pointer">
              <div className={`h-32 flex items-center justify-center text-4xl relative ${resource.featured ? 'bg-gradient-to-br from-indigo-100 to-purple-100' : 'bg-gray-100'}`}>
                {resource.thumbnail}
                {resource.featured && (
                  <div className="absolute top-2 left-2 bg-brandThree text-white text-xs px-2 py-0.5 rounded-full font-medium">
                    Featured
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <TypeIcon size={18} className="text-brandOne" />
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[resource.type]}`}>
                    {resource.type}
                  </span>
                  <span className="text-xs text-gray-400">{resource.category}</span>
                </div>
                <h4 className="text-sm font-semibold text-gray-800 leading-tight mb-2 group-hover:text-brandOne transition-colors">
                  {resource.title}
                </h4>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    {resource.duration && <><Clock size={11} /> {resource.duration}</>}
                    {resource.size && <><FileText size={11} /> {resource.size}</>}
                    {resource.tests && <><BookOpen size={11} /> {resource.tests}</>}
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye size={11} /> {(resource.views / 1000).toFixed(1)}k
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4">
                <button className="w-full flex items-center justify-center gap-1.5 py-2 bg-indigo-50 hover:bg-brandOne text-brandOne hover:text-white rounded-lg text-xs font-medium transition-all">
                  <Download size={13} />
                  {resource.type === 'Video' ? 'Watch Now' : resource.type === 'Test Series' ? 'Start Test' : 'Download PDF'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <Search size={32} className="mx-auto mb-3" />
          <p>No resources found for "{searchQuery}"</p>
        </div>
      )}
    </div>
  );
}
