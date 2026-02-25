import React, { useState } from 'react';
import { Eye, EyeOff, Bell, Globe, Shield, Trash2, Crown, ChevronRight, Check } from 'lucide-react';

const sections = ['Profile', 'Security', 'Notifications', 'Preferences', 'Subscription', 'Danger Zone'];

export default function AccountSettings() {
  const [activeSection, setActiveSection] = useState('Profile');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [notifications, setNotifications] = useState({
    examUpdates: true,
    sessionReminders: true,
    mockTestAlerts: true,
    careerTips: false,
    weeklyReport: true,
  });
  const [profileSaved, setProfileSaved] = useState(false);

  const toggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveProfile = () => {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 lg:col-span-1 h-fit">
          {sections.map(section => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-all ${
                activeSection === section
                  ? 'bg-indigo-50 text-brandOne font-semibold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span>{section}</span>
              <ChevronRight size={14} className="text-gray-400" />
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-5">
          {activeSection === 'Profile' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-fadeIn">
              <h3 className="font-semibold text-gray-800 mb-5">Profile Information</h3>

              {profileSaved && (
                <div className="mb-4 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-sm font-medium">
                  <Check size={16} /> Profile saved successfully!
                </div>
              )}

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full grad-accent flex items-center justify-center text-white text-2xl font-bold">
                  B
                </div>
                <div>
                  <button className="text-sm text-brandOne font-medium hover:underline">Change Photo</button>
                  <p className="text-xs text-gray-500 mt-0.5">JPG, PNG up to 5MB</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'First Name', value: 'Bindu' },
                  { label: 'User Name', value: 'Miriyala' },
                  { label: 'Email', value: 'bindu123@email.com' },
                  { label: 'Phone', value: '98765 43210' },
                  { label: 'City', value: 'Hyderabad' },
                ].map(({ label, value, type }) => (
                  <div key={label}>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">{label}</label>
                    <input
                      type={type || 'text'}
                      defaultValue={value}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <label className="text-sm font-medium text-gray-700 mb-1 block">Target Exam</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none">
                  <option>SSC CGL 2026</option>
                  <option>IBPS PO 2026</option>
                  <option>SBI Clerk 2026</option>
                  <option>UPSC CSE 2026</option>
                </select>
              </div>

              <button onClick={handleSaveProfile} className="mt-5 bg-brandOne text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-brandOne/85 transition-colors">
                Save Changes
              </button>
            </div>
          )}

          {activeSection === 'Security' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-fadeIn">
              <h3 className="font-semibold text-gray-800 mb-5">Change Password</h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Current Password</label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none pr-10" />
                    <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">New Password</label>
                  <div className="relative">
                    <input type={showNewPassword ? 'text' : 'password'} placeholder="Min 8 characters" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none pr-10" />
                    <button onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Confirm New Password</label>
                  <input type="password" placeholder="Re-enter password" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none" />
                </div>
                <button className="bg-brandOne text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-brandOne/85 transition-colors">
                  Update Password
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Notifications' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-fadeIn">
              <h3 className="font-semibold text-gray-800 mb-5">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { key: 'examUpdates', label: 'Exam Updates', desc: 'New notifications, admit cards, results' },
                  { key: 'sessionReminders', label: 'Session Reminders', desc: 'Counselling session reminders' },
                  { key: 'mockTestAlerts', label: 'Mock Test Alerts', desc: 'New mock tests and results' },
                  { key: 'careerTips', label: 'Career Tips', desc: 'Weekly career advice and insights' },
                  { key: 'weeklyReport', label: 'Weekly Progress Report', desc: 'Your weekly study summary' },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div>
                      <div className="text-sm font-medium text-gray-800">{label}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
                    </div>
                    <button
                      onClick={() => toggleNotification(key)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifications[key] ? 'bg-brandOne' : 'bg-gray-200'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${notifications[key] ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'Preferences' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-fadeIn">
              <h3 className="font-semibold text-gray-800 mb-5">Language & Preferences</h3>
              <div className="space-y-4 max-w-sm">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Language</label>
                  <div className="relative">
                    <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select className="w-full border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none appearance-none">
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Telugu</option>
                      <option>Tamil</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Time Zone</label>
                  <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brandOne/30 outline-none">
                    <option>IST (UTC+5:30)</option>
                    <option>UTC</option>
                  </select>
                </div>
                <button className="bg-brandOne text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-brandOne/85 transition-colors">
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Subscription' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800">Current Plan</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full font-medium">Free Plan</span>
                    </div>
                    <ul className="mt-4 space-y-1.5">
                      {['Basic career report', '3 mock tests/month', '1 counselling credit', 'Basic resources access'].map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check size={14} className="text-emerald-500" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1E1B4B] to-brandTwo rounded-xl p-6 text-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Crown size={18} className="text-brandThree" />
                      <span className="font-bold text-lg">ARTHA Pro</span>
                    </div>
                    <p className="text-purple-300 text-sm mt-1">Unlock your full potential</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-brandThree">₹999</div>
                    <div className="text-purple-300 text-xs">per month</div>
                  </div>
                </div>
                <ul className="space-y-2 mb-5">
                  {['Full detailed career report', 'Unlimited mock tests', '5 counselling credits/month', 'Priority support', 'Personalized study plan', 'All premium resources'].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-purple-200">
                      <Check size={14} className="text-brandThree" /> {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-brandThree hover:bg-brandFour text-white py-3 rounded-xl font-semibold transition-colors">
                  Upgrade to Pro →
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Danger Zone' && (
            <div className="animate-fadeIn">
              <div className="bg-white rounded-xl shadow-sm border-2 border-red-100 p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Shield size={20} className="text-red-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Danger Zone</h3>
                    <p className="text-sm text-gray-500 mt-0.5">Irreversible actions — please be careful</p>
                  </div>
                </div>

                <div className="border border-red-200 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">Delete Account</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Permanently delete your account and all data. This cannot be undone.</p>
                  </div>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="flex items-center gap-2 bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-lg text-sm hover:bg-red-600 hover:text-white transition-all"
                  >
                    <Trash2 size={14} /> Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full animate-fadeIn">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
              <Trash2 size={22} className="text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Delete Account?</h3>
            <p className="text-sm text-gray-600 mb-4">This will permanently delete your account, all progress data, session history, and career reports. This action cannot be undone.</p>
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-1 block">Type "DELETE" to confirm</label>
              <input type="text" placeholder="DELETE" className="w-full border border-red-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-200 outline-none" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteModal(false)} className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors">Cancel</button>
              <button className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors">Delete Account</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
