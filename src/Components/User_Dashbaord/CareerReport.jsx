import React, { useState } from 'react';
import { Download, Share2, Printer, Lock, Star, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';

const aptitudeData = [
  { label: 'Quantitative Aptitude', value: 82, color: 'var(--color-brandColorOne)' },
  { label: 'Logical Reasoning', value: 79, color: 'var(--color-brandColorTwo)' },
  { label: 'Verbal Ability', value: 64, color: 'var(--color-brandColorThree)' },
  { label: 'Technical Skills', value: 71, color: '#0EA5E9' },
  { label: 'Personality Traits', value: 85, color: '#10B981' },
];

const examRecommendations = [
  { rank: 1, exam: 'SSC CGL', category: 'Group B', suitability: 89, status: 'Recommended' },
  { rank: 2, exam: 'IBPS PO', category: 'Banking', suitability: 84, status: 'Recommended' },
  { rank: 3, exam: 'SBI Clerk', category: 'Banking', suitability: 81, status: 'Recommended' },
  { rank: 4, exam: 'SSC CHSL', category: 'Group C', suitability: 79, status: 'Good Fit' },
  { rank: 5, exam: 'RRB NTPC', category: 'Railway', suitability: 76, status: 'Good Fit' },
  { rank: 6, exam: 'IBPS Clerk', category: 'Banking', suitability: 73, status: 'Good Fit' },
  { rank: 7, exam: 'SSC MTS', category: 'Group C', suitability: 70, status: 'Consider' },
  { rank: 8, exam: 'UPSC CDS', category: 'Defence', suitability: 67, status: 'Consider' },
  { rank: 9, exam: 'LIC AAO', category: 'Insurance', suitability: 63, status: 'Consider' },
  { rank: 10, exam: 'RBI Assistant', category: 'Banking', suitability: 61, status: 'Moderate' },
];

const statusColors = {
  'Recommended': 'bg-green-100 text-green-700',
  'Good Fit': 'bg-blue-100 text-blue-700',
  'Consider': 'bg-orange-100 text-orange-700',
  'Moderate': 'bg-gray-100 text-gray-600',
};

function CircularProgress({ value, size = 140 }) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="circular-progress">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E8E8F0" strokeWidth="10" />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="url(#grad)" strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="progress-ring"
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-brandColorOne)" />
            <stop offset="100%" stopColor="var(--color-brandColorTwo)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-800">{value}</span>
        <span className="text-xs text-gray-500">/ 100</span>
      </div>
    </div>
  );
}

export default function CareerReport({ onNavigate }) {
  const [showUnlockModal, setShowUnlockModal] = useState(false);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs bg-indigo-100 text-brandOne px-2 py-0.5 rounded-full font-medium">Report ID: #ARTHA-2026-123847</span>
            </div>
            <h2 className="text-xl font-bold text-gray-800">Bindu</h2>
            <p className="text-sm text-gray-500 mt-1">Generated: Feb 17, 2026 • Based on assessment data</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-brandOne text-white text-sm rounded-lg hover:bg-brandOne/85 transition-colors">
              <Download size={15} /> Download PDF
            </button>
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50 transition-colors">
              <Share2 size={15} /> Share
            </button>
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50 transition-colors">
              <Printer size={15} /> Print
            </button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center">
          <h3 className="font-semibold text-gray-700 mb-4">Overall Score</h3>
          <CircularProgress value={78} />
          <div className="mt-4">
            <div className="flex items-center gap-1 text-brandThree mb-1">
              {[...Array(4)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              <Star size={14} className="text-gray-300" fill="currentColor" />
            </div>
            <p className="text-xs text-gray-500">Strong Government Exam Profile</p>
          </div>
          <div className="mt-4 w-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-3 border border-indigo-100">
            <div className="text-xs text-gray-500 mb-1">Top Match</div>
            <div className="font-bold text-brandOne">SSC CGL</div>
            <div className="text-sm text-gray-600">89% suitability</div>
            <button
              onClick={() => onNavigate('exam-detail')}
              className="mt-2 text-xs text-brandOne hover:underline font-medium"
            >
              View Exam Details →
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-800 mb-5">Aptitude Profile</h3>
          <div className="space-y-4">
            {aptitudeData.map(({ label, value, color }) => (
              <div key={label}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm text-gray-700">{label}</span>
                  <span className="text-sm font-semibold" style={{ color }}>{value}%</span>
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

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="bg-green-50 rounded-lg p-3 text-center border border-green-100">
              <div className="text-lg font-bold text-green-700">Strong</div>
              <div className="text-xs text-green-600">Personality Fit</div>
            </div>
            <div className="bg-indigo-50 rounded-lg p-3 text-center border border-indigo-100">
              <div className="text-lg font-bold text-indigo-700">82%</div>
              <div className="text-xs text-indigo-600">Quant Score</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-3 text-center border border-orange-100">
              <div className="text-lg font-bold text-orange-700">Improve</div>
              <div className="text-xs text-orange-600">Verbal Ability</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-800">Top 10 Exam Recommendations</h3>
            <p className="text-xs text-gray-500 mt-0.5">Ranked by suitability based on your profile</p>
          </div>
          <div className="flex items-center gap-1">
            <TrendingUp size={16} className="text-brandOne" />
            <span className="text-sm text-gray-600 font-medium">Based on 47 parameters</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                <th className="px-5 py-3 text-left">Rank</th>
                <th className="px-5 py-3 text-left">Exam Name</th>
                <th className="px-5 py-3 text-left">Category</th>
                <th className="px-5 py-3 text-left">Suitability</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {examRecommendations.map((exam, i) => (
                <tr key={exam.rank} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i < 3 ? 'bg-brandOne text-white' : 'bg-gray-100 text-gray-600'}`}>
                      {exam.rank}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-medium text-gray-800 text-sm">{exam.exam}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{exam.category}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 bg-gray-200 rounded-full">
                        <div className="h-full bg-brandOne rounded-full" style={{ width: `${exam.suitability}%` }} />
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{exam.suitability}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[exam.status]}`}>
                      {exam.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <button
                      onClick={() => onNavigate('exam-detail')}
                      className="text-xs text-brandOne hover:underline font-medium"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="bg-gradient-to-r from-[#1E1B4B] to-[var(--color-brandColorTwo)] rounded-xl p-6 text-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Lock size={20} className="text-purple-300" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Unlock Full Report</h3>
            <p className="text-purple-300 text-sm mt-0.5">Get detailed analysis, personalized study plan, and expert recommendations</p>
          </div>
        </div>
        <button
          onClick={() => setShowUnlockModal(true)}
          className="bg-brandThree hover:bg-brandFour text-white px-6 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2 transition-colors"
        >
          Unlock for ₹299 →
        </button>
      </div>
      {showUnlockModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full animate-fadeIn">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Unlock Full Report</h3>
            <p className="text-gray-600 text-sm mb-4">You'll get access to:</p>
            <ul className="space-y-2 mb-6">
              {['Detailed aptitude breakdown', 'Personalized 90-day plan', 'Expert counsellor session', 'All 50+ exam recommendations'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span> {item}
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              <button
                onClick={() => setShowUnlockModal(false)}
                className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-brandOne text-white py-2 rounded-lg text-sm font-semibold hover:bg-brandOne/85 transition-colors">
                Pay ₹299
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
