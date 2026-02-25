import { useState, useEffect } from "react";
import { CheckCircle, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";
import ProfileMenu from "./ProfileMenu";
import ExamHall from "../assets/ExamHall.jpg";

export default function Instructions() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);
  const [formData, setFormData] = useState(null);
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData(storedData);
    console.log("Loaded formData:", storedData);
  }, []);

  const previousPage = "/form1"; 

  const instructions = [
    "This assessment platform is designed solely for evaluation and skill assessment purposes.",
    "We do not promote, endorse, or require enrollment in any specific course, training program, or paid service.",
    "Participation in this test does not guarantee job placement, employment, internship, or career opportunities.",
    "No promises of hiring, salary, or selection are made based on test performance.",
    "This platform does not act as a recruitment agency or job placement service.",
    "The company shall not be held responsible for third-party claims regarding guaranteed placements."
  ];

  const handleNext = () => {
    navigate("/examinstruction", {
      state: { formData },
    });
  };

  return (
    <div className="relative min-h-screen text-gray-800 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${ExamHall})` }}
      />
      <div className="absolute inset-0 bg-brandColorOne/80 backdrop-blur-[2px]" />
      <div className="relative z-30 w-full bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="flex items-center justify-between px-6 py-6 max-w-4xl mx-auto 2xl:max-w-full 2xl:px-16">
          <div onClick={() => navigate(previousPage)}>
            <BackButton />
          </div>
          <h1 className="text-lg font-semibold text-white">Instructions</h1>
          <ProfileMenu variant="light" />
        </div>
      </div>
      <div className="relative z-20 max-w-3xl mx-auto px-6 py-10 space-y-8">
        {formData && (
          <div className="bg-white/90 rounded-xl p-4 border border-white/30 shadow-md">
            <h3 className="font-semibold text-gray-800 mb-2">Your Profile Info:</h3>
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Mobile:</strong> {formData.phone}</p>
            <p><strong>Class / Grade:</strong> {formData.currentStatus}</p>
            <p><strong>Target Exam:</strong> {formData.exam}</p>
            <p><strong>Preferred Language:</strong> {formData.preferredLanguage}</p>
          </div>
        )}
        <div className="bg-white/95 backdrop-blur-md border border-white/30 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Company Disclaimer & Instructions</h2>
          <ul className="space-y-4 text-gray-600">
            {instructions.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="text-brandColorOne mt-1" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-red-50/95 backdrop-blur-md border-2 border-red-400 rounded-2xl p-6 shadow-xl">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-red-500 -mt-1" size={34} />
            <div>
              <h3 className="text-red-600 font-semibold mb-2">Important Notice</h3>
              <p className="text-gray-700">
                This platform does not guarantee employment or paid opportunities.
                Any individual or organization claiming guaranteed job placement
                on behalf of this company is unauthorized.
                Please report suspicious activity immediately.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white/95 backdrop-blur-md border border-white/30 rounded-2xl p-6 shadow-2xl">
          <h3 className="font-semibold mb-4 text-gray-800">Question Palette Legend</h3>
          <div className="flex flex-wrap gap-6 text-sm items-center">
            <LegendBox color="bg-white border border-slat-200" label="Not Visited" />
            <LegendBox color="bg-green-500" label="Answered" />
            <LegendBox color="bg-brandColorThree" label="Marked for Review" />
            <LegendBox color="border-1 bg-brandColorOne" label="Current" />
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 text-white">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-4 h-4 accent-brandColorThree text-white"
          />
          <span>I have read and understood the company disclaimer and instructions</span>
        </div>
        <div className="flex justify-end mt-6">
          <button
            disabled={!agreed}
            onClick={handleNext}
            className={`px-6 py-2 cursor-pointer rounded-lg font-medium transition-all duration-300 ${
              agreed
                ? "bg-brandColorThree hover:bg-brandColorThree/90 text-white shadow-lg"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

function LegendBox({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-5 h-5 rounded-md ${color}`}></div>
      <span className="text-gray-600">{label}</span>
    </div>
  );
}