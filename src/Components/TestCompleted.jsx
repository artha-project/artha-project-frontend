import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ExamHall from "../assets/ExamHall.jpg";

export default function TestCompleted() {
  const navigate = useNavigate();
  const location = useLocation();

  const [animate, setAnimate] = useState(false);
  const [examData, setExamData] = useState(null);

  useEffect(() => {
    setAnimate(true);

    // Pull exam data from location.state or localStorage
    if (location.state) {
      setExamData(location.state);
      localStorage.setItem("lastExamResult", JSON.stringify(location.state));
    } else {
      const storedResult = JSON.parse(localStorage.getItem("lastExamResult") || "{}");
      if (storedResult && storedResult.examId) {
        setExamData(storedResult);
      } else {
        alert("No exam result found. Redirecting to dashboard.");
        navigate("/dashboard");
      }
    }
  }, [location.state, navigate]);

  /* ================= CALCULATE SCORE & PERCENTAGE ================= */
  let score = 0;
  let totalQuestions = 0;
  let percentage = 0;

  if (examData) {
    totalQuestions = examData.questions?.length ?? 0;

    // Use the same calculation as ExamReport
    let correct = 0;
    let incorrect = 0;
    examData.questions.forEach((q) => {
      const ans = examData.answers?.[q.id];
      if (ans === q.correctAnswer) correct++;
      else if (ans) incorrect++;
    });

    const marksPerQuestion = 4;
    const negativeMark = examData.exam?.negativeMarking ? 1 : 0;

    score = correct * marksPerQuestion - incorrect * negativeMark;
    const maxMarks = totalQuestions * marksPerQuestion;
    percentage = totalQuestions > 0 ? ((score / maxMarks) * 100).toFixed(1) : 0;
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${ExamHall})` }}
      ></div>

      <div className="absolute inset-0 bg-brandColorOne/80 backdrop-blur-[2px]"></div>

      <div className="relative z-20 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl shadow-black/50 p-10 max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div
            className={`w-24 h-24 rounded-full bg-green-500 flex items-center justify-center shadow-lg
              transition-all duration-500 ease-out
              ${animate ? "scale-100 opacity-100" : "scale-0 opacity-0"}
            `}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-12 h-12"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M5 13l4 4L19 7"
                className={animate ? "tick animate-draw" : "tick"}
              />
            </svg>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-800">
          Test Completed Successfully!
        </h1>
        <p className="text-gray-600 text-sm">
          Your responses have been recorded successfully.
        </p>

        {examData && (
          <div className="mt-4 bg-gray-100 p-4 rounded-lg space-y-2 text-gray-800">
            <div>
              <strong>Exam:</strong> {examData.exam?.name ?? examData.examId}
            </div>
            <div>
              <strong>Score:</strong> {score} / {totalQuestions * 4}
            </div>
            <div>
              <strong>Percentage:</strong> {percentage}%
            </div>
            <div>
              <strong>Questions Attempted:</strong> {Object.keys(examData.answers || {}).length} / {totalQuestions}
            </div>
          </div>
        )}
        <div className="space-y-3 pt-4">
          <button
            onClick={() => navigate("/examreport", { state: examData })}
            className="w-full py-3 rounded-lg font-semibold text-white bg-brandColorThree hover:bg-brandColorFour transition cursor-pointer"
          >
            View Report
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full py-3 rounded-lg font-semibold border border-brandColorThree text-brandColorThree hover:bg-brandColorThree hover:text-white transition cursor-pointer"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
      <style>
        {`
          .tick {
            stroke-dasharray: 50;
            stroke-dashoffset: 50;
          }

          .animate-draw {
            animation: drawTick 0.6s ease-out 0.5s forwards;
          }

          @keyframes drawTick {
            to {
              stroke-dashoffset: 0;
            }
          }
        `}
      </style>
    </div>
  );
}