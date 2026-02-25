import React, { useState } from 'react';
import { Calendar, Clock, User, Video, ChevronDown, ChevronUp, Star } from 'lucide-react';

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

const sessionHistory = [
  { date: 'Feb 3, 2026', counsellor: 'Dr. Priya Sharma', type: 'Career', duration: '45 min', rating: 5, notes: 'Discussed SSC CGL preparation strategy. Focus on quant and GK.' },
  { date: 'Jan 20, 2026', counsellor: 'Ms. Kavya Reddy', type: 'Mental Health', duration: '30 min', rating: 4, notes: 'Stress management techniques and study-life balance.' },
  { date: 'Jan 5, 2026', counsellor: 'Dr. Priya Sharma', type: 'Career', duration: '45 min', rating: 5, notes: 'Initial career assessment and roadmap planning.' },
];

export default function CounsellingSessions() {
  const [sessionType, setSessionType] = useState('Career');
  const [selectedDate, setSelectedDate] = useState('2026-02-20');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [expandedSession, setExpandedSession] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBooking = () => {
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Career Credits', value: 1, color: 'bg-indigo-100 text-brandOne', icon: '💼' },
          { label: 'Mental Health Credits', value: 1, color: 'bg-purple-100 text-brandTwo', icon: '🧠' },
          { label: 'Upcoming Sessions', value: 1, color: 'bg-orange-100 text-brandThree', icon: '📅' },
          { label: 'Completed Sessions', value: 3, color: 'bg-green-100 text-green-600', icon: '✅' },
        ].map(item => (
          <div key={item.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className={`w-10 h-10 rounded-lg ${item.color.split(' ')[0]} flex items-center justify-center text-xl mb-3`}>
              {item.icon}
            </div>
            <div className={`text-2xl font-bold ${item.color.split(' ')[1]}`}>{item.value}</div>
            <div className="text-sm text-gray-500 mt-1">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-800 mb-5">Book New Session</h3>

          {bookingSuccess && (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-sm font-medium animate-fadeIn">
              ✓ Session booked successfully for {selectedDate} at {selectedTime}!
            </div>
          )}
          <div className="mb-5">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Session Type</label>
            <div className="flex gap-2">
              {['Career', 'Mental Health'].map(type => (
                <button
                  key={type}
                  onClick={() => setSessionType(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    sessionType === type
                      ? 'bg-brandOne text-white'
                      : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div className="mb-5">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Counsellor</label>
            <div className={`flex items-center gap-3 p-3 rounded-xl border-2 border-brandOne bg-indigo-50`}>
              <div className="w-10 h-10 rounded-full grad-brand flex items-center justify-center text-white font-bold">
                {sessionType === 'Career' ? 'PS' : 'KR'}
              </div>
              <div>
                <div className="font-semibold text-sm text-gray-800">
                  {sessionType === 'Career' ? 'Dr. Priya Sharma' : 'Ms. Kavya Reddy'}
                </div>
                <div className="text-xs text-gray-500">{sessionType} Counsellor • 8+ years exp</div>
              </div>
              <div className="ml-auto flex items-center gap-0.5 text-brandThree">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
              </div>
            </div>
          </div>
          <div className="mb-5">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Select Time</label>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map(time => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all ${
                    selectedTime === time
                      ? 'bg-brandOne border-brandOne text-white'
                      : 'border-gray-200 text-gray-600 hover:border-brandOne/50 hover:bg-indigo-50'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleBooking}
            className="w-full grad-brand text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Confirm Booking
          </button>
        </div>
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-gradient-to-br from-[#1E1B4B] to-[var(--color-brandColorTwo)] rounded-xl p-6 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Video size={18} className="text-purple-300" />
              <span className="font-semibold">Upcoming Session</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-purple-200 text-sm">
                <Calendar size={15} />
                <span>Feb 20, 2026</span>
              </div>
              <div className="flex items-center gap-2 text-purple-200 text-sm">
                <Clock size={15} />
                <span>10:00 AM • 45 min</span>
              </div>
              <div className="flex items-center gap-2 text-purple-200 text-sm">
                <User size={15} />
                <span>Dr. Priya Sharma</span>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10">
                <span className="text-xs bg-brandThree/20 text-brandThree px-2 py-1 rounded-full">Career Counselling</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-white/10 hover:bg-white/20 text-white text-sm py-2 rounded-lg transition-colors border border-white/20">
              Join Session
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h4 className="font-semibold text-gray-800 text-sm mb-3">Session Tips</h4>
            <ul className="space-y-2">
              {['Prepare your questions in advance', 'Join 5 min before start time', 'Find a quiet, private space', 'Have your progress notes ready'].map(tip => (
                <li key={tip} className="flex items-start gap-2 text-xs text-gray-600">
                  <span className="text-brandOne font-bold mt-0.5">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Session History</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {sessionHistory.map((session, i) => (
            <div key={i}>
              <button
                onClick={() => setExpandedSession(expandedSession === i ? null : i)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full grad-brand flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {session.counsellor.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-gray-800">{session.counsellor}</div>
                  <div className="text-xs text-gray-500">{session.date} • {session.duration}</div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${session.type === 'Career' ? 'bg-indigo-100 text-brandOne' : 'bg-purple-100 text-brandTwo'}`}>
                  {session.type}
                </span>
                <div className="flex items-center gap-0.5 text-brandThree">
                  {[...Array(session.rating)].map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
                </div>
                {expandedSession === i ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
              </button>
              {expandedSession === i && (
                <div className="px-5 pb-4 bg-gray-50 border-t border-gray-100 animate-fadeIn">
                  <p className="text-sm text-gray-600 pt-3">{session.notes}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
