import React, { useState } from 'react';
import { Star, TrendingUp, Clock, Target, BookOpen, Briefcase, Award, ChevronRight, ArrowUp } from 'lucide-react';

const tabs = ['Overview', 'Exam Pattern', 'Salary & Posts', 'Preparation'];

const examPattern = [
  { tier: 'Tier I', mode: 'Online CBT', duration: '60 min', questions: 100, marks: 200, subjects: 'Quant, Reasoning, English, GK' },
  { tier: 'Tier II', mode: 'Online CBT', duration: '2h 30m', questions: 200, marks: 400, subjects: 'Quant + English (Paper I)' },
  { tier: 'Tier III', mode: 'Offline Pen-Paper', duration: '60 min', questions: 'Essay/Letter', marks: 100, subjects: 'Descriptive Writing' },
  { tier: 'Tier IV', mode: 'Skill Test', duration: 'As per post', questions: 'DEST/CPT', marks: 'Qualifying', subjects: 'Typing / Computer Skills' },
];

const salaryData = [
  { post: 'Inspector of Income Tax', payScale: '₹44,900 – ₹1,42,400', grade: 'Grade Pay 4600', level: 7 },
  { post: 'Inspector (Central Excise)', payScale: '₹44,900 – ₹1,42,400', grade: 'Grade Pay 4600', level: 7 },
  { post: 'Assistant Section Officer', payScale: '₹35,400 – ₹1,12,400', grade: 'Grade Pay 4200', level: 6 },
  { post: 'Tax Assistant', payScale: '₹25,500 – ₹81,100', grade: 'Grade Pay 2400', level: 4 },
];

const syllabusOverlap = [
  { exam: 'IBPS PO', overlap: 78, color: 'var(--color-brandColorOne)' },
  { exam: 'SBI Clerk', overlap: 71, color: 'var(--color-brandColorTwo)' },
  { exam: 'SSC CHSL', overlap: 85, color: 'var(--color-brandColorThree)' },
  { exam: 'RRB NTPC', overlap: 62, color: '#0EA5E9' },
];

export default function ExamDetailView() {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-gradient-to-r from-[#1E1B4B] via-[#2D1B69] to-[var(--color-brandColorTwo)] rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 opacity-5">
          <div className="w-48 h-48 rounded-full bg-white absolute -right-12 -top-12" />
        </div>
        <div className="relative z-10">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl font-bold">
                  SSC
                </div>
                <div>
                  <h2 className="text-2xl font-bold">SSC CGL 2026</h2>
                  <p className="text-purple-300 text-sm">Combined Graduate Level Examination</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-0.5 text-brandThree">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className="text-purple-300 text-sm">Highly Recommended</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl px-5 py-3 text-center border border-white/20">
              <div className="text-3xl font-bold text-brandThree">89%</div>
              <div className="text-purple-300 text-xs mt-1">Your Suitability</div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            {[
              { label: 'Current Probability', value: '65%', icon: TrendingUp },
              { label: 'With Preparation', value: '85%', icon: ArrowUp },
              { label: 'Daily Study (hrs)', value: '5-6 hrs', icon: Clock },
              { label: 'Expected Cutoff', value: '140-155', icon: Target },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-white/10 rounded-xl p-3 border border-white/10">
                <Icon size={16} className="text-purple-300 mb-1" />
                <div className="font-bold text-white">{value}</div>
                <div className="text-xs text-purple-300">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-200 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3.5 text-sm font-medium whitespace-nowrap transition-all border-b-2 ${
                activeTab === tab
                  ? 'border-brandOne text-brandOne bg-indigo-50/50'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'Overview' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h4 className="font-semibold text-gray-800 mb-4">Why You're Suited</h4>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Quant Percentile', yours: 82, avg: 65, color: 'var(--color-brandColorOne)' },
                    { label: 'Reasoning Percentile', yours: 79, avg: 60, color: 'var(--color-brandColorTwo)' },
                    { label: 'Personality Fit', yours: 85, avg: 55, color: 'var(--color-brandColorThree)' },
                  ].map(({ label, yours, avg, color }) => (
                    <div key={label} className="bg-gray-50 rounded-xl p-4">
                      <div className="text-sm font-medium text-gray-700 mb-3">{label}</div>
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-500">You</span>
                            <span className="font-bold" style={{ color }}>{yours}%</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full"><div className="h-full rounded-full" style={{ width: `${yours}%`, backgroundColor: color }} /></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-500">Avg. Qualifier</span>
                            <span className="text-gray-600">{avg}%</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full"><div className="h-full rounded-full bg-gray-400" style={{ width: `${avg}%` }} /></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-4">Gap Analysis</h4>
                <div className="space-y-3">
                  {[
                    { area: 'Verbal Ability', gap: 'Need 74%+', current: 64, target: 74, action: 'Focus on RC & Vocabulary' },
                    { area: 'General Knowledge', gap: 'Need 60%+', current: 45, target: 60, action: 'Daily current affairs reading' },
                    { area: 'Speed (Attempts)', gap: 'Need 85+ attempts', current: 72, target: 85, action: 'Time-based practice sets' },
                  ].map(({ area, gap, current, target, action }) => (
                    <div key={area} className="flex items-center gap-4 p-4 border border-orange-100 bg-orange-50 rounded-xl">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-800">{area}</span>
                          <span className="text-xs text-brandThree font-medium">{gap}</span>
                        </div>
                        <div className="h-2 bg-orange-100 rounded-full">
                          <div className="h-full bg-brandThree rounded-full" style={{ width: `${(current / target) * 100}%` }} />
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-gray-400" />
                      <span className="text-xs text-gray-600 w-40 flex-shrink-0">{action}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-4">Syllabus Overlap with Other Exams</h4>
                <div className="space-y-3">
                  {syllabusOverlap.map(({ exam, overlap, color }) => (
                    <div key={exam} className="flex items-center gap-3">
                      <span className="text-sm text-gray-700 w-24">{exam}</span>
                      <div className="flex-1 h-2.5 bg-gray-100 rounded-full">
                        <div className="h-full rounded-full" style={{ width: `${overlap}%`, backgroundColor: color }} />
                      </div>
                      <span className="text-sm font-bold" style={{ color }}>{overlap}%</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">Preparing for SSC CGL also covers these exams significantly.</p>
              </div>
            </div>
          )}
          {activeTab === 'Exam Pattern' && (
            <div className="animate-fadeIn">
              <p className="text-sm text-gray-600 mb-5">SSC CGL is conducted in 4 stages (Tiers):</p>
              <div className="space-y-4">
                {examPattern.map((tier, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl p-5 hover:border-brandOne/30 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-brandOne text-white flex items-center justify-center text-sm font-bold">
                        {i + 1}
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800">{tier.tier}</span>
                        <span className="text-xs text-gray-500 ml-2">• {tier.mode}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: 'Duration', val: tier.duration },
                        { label: 'Questions', val: tier.questions },
                        { label: 'Max Marks', val: tier.marks },
                        { label: 'Subjects', val: tier.subjects },
                      ].map(({ label, val }) => (
                        <div key={label} className="bg-gray-50 rounded-lg p-2">
                          <div className="text-xs text-gray-500">{label}</div>
                          <div className="text-sm font-medium text-gray-800 mt-0.5">{val}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'Salary & Posts' && (
            <div className="animate-fadeIn">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                      <th className="px-4 py-3 text-left">Post</th>
                      <th className="px-4 py-3 text-left">Pay Scale</th>
                      <th className="px-4 py-3 text-left">Grade Pay</th>
                      <th className="px-4 py-3 text-left">Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salaryData.map((row, i) => (
                      <tr key={i} className="border-t border-gray-100 hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm font-medium text-gray-800">{row.post}</td>
                        <td className="px-4 py-3 text-sm text-emerald-600 font-semibold">{row.payScale}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{row.grade}</td>
                        <td className="px-4 py-3"><span className="bg-indigo-100 text-brandOne text-xs px-2 py-0.5 rounded-full font-medium">Level {row.level}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 bg-green-50 border border-green-100 rounded-xl p-4">
                <div className="font-semibold text-green-800 mb-1">In-hand Salary Range</div>
                <div className="text-2xl font-bold text-green-700">₹35,000 – ₹60,000/month</div>
                <p className="text-xs text-green-600 mt-1">Including HRA, DA, and other allowances (varies by city and posting)</p>
              </div>
            </div>
          )}
          {activeTab === 'Preparation' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { subject: 'Quantitative Aptitude', topics: ['Number System', 'Algebra', 'Geometry', 'Trigonometry', 'Data Interpretation'], weight: '25%', color: 'var(--color-brandColorOne)' },
                  { subject: 'General Intelligence', topics: ['Analogy', 'Coding-Decoding', 'Puzzle', 'Matrix', 'Seating Arrangement'], weight: '25%', color: 'var(--color-brandColorTwo)' },
                  { subject: 'English Language', topics: ['Reading Comprehension', 'Error Spotting', 'Cloze Test', 'Vocabulary', 'Para Jumbles'], weight: '25%', color: 'var(--color-brandColorThree)' },
                  { subject: 'General Awareness', topics: ['Current Affairs', 'History', 'Geography', 'Economy', 'Science & Tech'], weight: '25%', color: '#10B981' },
                ].map(({ subject, topics, weight, color }) => (
                  <div key={subject} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold text-gray-800 text-sm">{subject}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: color + '20', color }}>{weight}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {topics.map(t => (
                        <li key={t} className="text-xs text-gray-600 flex items-center gap-1.5">
                          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: color }} />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
                <h4 className="font-semibold text-brandOne mb-3">Recommended Study Plan</h4>
                <div className="grid sm:grid-cols-3 gap-3">
                  {[
                    { phase: 'Foundation', months: 'Month 1-2', focus: 'Build concept clarity, basics of all subjects' },
                    { phase: 'Practice', months: 'Month 3-4', focus: 'Speed building, topic-wise tests, error analysis' },
                    { phase: 'Revision', months: 'Month 5-6', focus: 'Full mock tests, PYQs, weak area intensive' },
                  ].map(({ phase, months, focus }) => (
                    <div key={phase} className="bg-white rounded-lg p-3">
                      <div className="font-semibold text-gray-800 text-sm">{phase}</div>
                      <div className="text-xs text-brandOne font-medium mb-1">{months}</div>
                      <p className="text-xs text-gray-600">{focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
