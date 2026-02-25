import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";
import ExamHall from "../assets/ExamHall.jpg";
import BackButton from "./BackButton";

function Form1() {
  const navigate = useNavigate();
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");

  const [formData, setFormData] = useState({
    name: loggedUser.name || "",    
    phone: loggedUser.phone || "",  
    currentStatus: "",              
    exam: "",                        
    preferredLanguage: "English",    
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "");
      if (numericValue.length <= 10) setFormData({ ...formData, phone: numericValue });
      return;
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.currentStatus || !formData.exam) {
      alert("Please fill all required fields");
      return;
    }

    if (formData.phone.length !== 10) {
      alert("Mobile number must be exactly 10 digits");
      return;
    }

    setLoading(true);
    localStorage.setItem("formData", JSON.stringify(formData));
    navigate("/instructions", {
      state: { formData }, 
    });
    setLoading(false);
  };

  const examOptionsByClass = {
    "10th": ["Polytechnic", "ITI", "State Board Intermediate", "NDA", "Government_Exams 1"],
    "Intermediate": ["JEE Mains", "JEE Advanced", "NEET", "EAMCET", "CUET", "NDA", "CLAT", "Government_Exams 1"],
    "Graduation": ["UPSC", "SSC CGL", "Bank Exams", "GATE", "CAT", "GRE", "State PSC", "Government_Exams 1"],
    "Post Graduation": ["UPSC", "NET / JRF", "PhD Entrance Exams", "Senior Govt Jobs", "Research Positions", "Government_Exams 1"],
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${ExamHall})` }}
      />
      <div className="absolute inset-0 bg-brandColorOne/80 backdrop-blur-[2px]" />
      <div className="relative z-30 flex items-center justify-between px-6 py-4 border-b border-white/20 bg-white/10 backdrop-blur-md">
        <BackButton />
        <ProfileMenu variant="light" />
      </div>

      <div className="relative z-20 flex justify-center px-4 py-12">
        <div className="w-full max-w-lg bg-white/95 backdrop-blur-md rounded-2xl border border-white/30 p-8 mt-10 mb-20 shadow-xl shadow-black/50">
          <h1 className="text-3xl font-bold text-center text-gray-800">
            Complete Your Profile
          </h1>
          <p className="text-center text-gray-500 mt-2 mb-8">
            Tell us about yourself to personalize your experience
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="text-gray-700 text-sm mb-2 block">Full Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                placeholder="Enter your name"
                className="w-full bg-white text-gray-800 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-1 focus:border-brandColorThree transition"
              />
              <p className="text-xs text-gray-500 mt-1">Auto-filled from registration</p>
            </div>
            <div>
              <label className="text-gray-700 text-sm mb-2 block">Mobile Number *</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="Enter 10 digit mobile number"
                className="w-full bg-white text-gray-800 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-1 focus:border-brandColorThree transition"
              />
              <p className="text-xs text-gray-500 mt-1">Auto-filled from registration</p>
            </div>
            <div>
              <label className="text-gray-700 text-sm mb-2 block">Current Class / Grade *</label>
              <select
                name="currentStatus"
                value={formData.currentStatus}
                onChange={handleChange}
                className="w-full bg-white text-gray-800 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-1 focus:border-brandColorThree transition"
              >
                <option value="">Select class</option>
                {Object.keys(examOptionsByClass).map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-gray-700 text-sm mb-2 block">Target Exam *</label>
              <select
                name="exam"
                value={formData.exam}
                onChange={handleChange}
                className="w-full bg-white text-gray-800 px-4 py-3 rounded-lg border border-gray-300"
              >
                <option value="">Select exam</option>
                {(examOptionsByClass[formData.currentStatus] || []).map((exam, idx) => (
                  <option key={idx} value={exam}>
                    {exam}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-gray-700 text-sm mb-2 block">Preferred Language</label>
              <select
                name="preferredLanguage"
                value={formData.preferredLanguage}
                onChange={handleChange}
                className="w-full bg-white text-gray-800 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-1 focus:border-brandColorThree transition"
              >
                <option value="English">English</option>
                <option value="Telugu">Telugu</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold text-white transition-all cursor-pointer ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-brandColorThree hover:bg-brandColorFour"
              }`}
            >
              {loading ? "Saving..." : "Submit →"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Form1;