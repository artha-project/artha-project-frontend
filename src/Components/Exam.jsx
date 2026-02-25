import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/* ================= STATIC EXAM DATA ================= */
const staticExam = {
  id: "exam1",
  name: "Full Stack Developer Mock Test",
  category: "Programming",
  durationMinutes: 60,
  negativeMarking: true,
};

const staticQuestions = [
  {
    id: "q1",
    examId: "exam1",
    questionText: "Which hook is used to manage state in React?",
    options: {
      A: "useEffect",
      B: "useState",
      C: "useContext",
      D: "useReducer",
    },
    correctAnswer: "B",
  },
  {
    id: "q2",
    examId: "exam1",
    questionText: "Which method is used to fetch data in JavaScript?",
    options: {
      A: "getData()",
      B: "axios()",
      C: "fetch()",
      D: "retrieve()",
    },
    correctAnswer: "C",
  },
  {
    id: "q3",
    examId: "exam1",
    questionText: "Which database is a NoSQL database?",
    options: {
      A: "MySQL",
      B: "MongoDB",
      C: "PostgreSQL",
      D: "Oracle",
    },
    correctAnswer: "B",
  },
  {
    id: "q4",
    examId: "exam1",
    questionText: "Which CSS property is used to make rounded corners?",
    options: {
      A: "border-style",
      B: "border-radius",
      C: "corner-radius",
      D: "radius",
    },
    correctAnswer: "B",
  },
];

export default function Exam() {
  const navigate = useNavigate();

  /* ================= LOAD USER FROM LOCAL STORAGE ================= */
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
    const storedFormData = JSON.parse(localStorage.getItem("formData") || "{}");

    if (!storedFormData?.exam) {
      alert("No exam selected. Please go back and select an exam.");
      navigate("/form1");
      return;
    }

    setUser(storedUser);
    setFormData(storedFormData);
  }, [navigate]);

  const [exam, setExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState([]);
  const [timeLeft, setTimeLeft] = useState(60 * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [autoSubmit, setAutoSubmit] = useState(false);

  /* ================= LOAD STATIC EXAM ================= */
  useEffect(() => {
    if (!formData?.exam) return;

    try {
      setLoading(true);
      setExam(staticExam);
      setQuestions(staticQuestions);
      setTimeLeft((staticExam.durationMinutes || 60) * 60);
    } catch (error) {
      console.error("Error loading exam:", error);
      alert("Failed to load exam");
    } finally {
      setLoading(false);
    }
  }, [formData]);

  /* ================= TIMER ================= */
  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setAutoSubmit(true);
          setShowSubmitPopup(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, isSubmitted]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const currentQ = questions[currentQuestion - 1];

  const handleSelectOption = (option) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: option }));
  };

  const handleMarkForReview = () => {
    if (!markedForReview.includes(currentQuestion)) {
      setMarkedForReview((prev) => [...prev, currentQuestion]);
    }
  };

  const handleSubmit = (auto = false) => {
    if (!auto) {
      setShowSubmitPopup(true);
      return;
    }

    confirmSubmit();
  };

  /* ================= CONFIRM SUBMIT & PASS DATA ================= */
  const confirmSubmit = () => {
    setIsSubmitted(true);
    setShowSubmitPopup(false);

    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;

    questions.forEach((question) => {
      const selected = answers[question.id];

      if (!selected) unattempted++;
      else if (selected === question.correctAnswer) correct++;
      else incorrect++;
    });

    const marksPerQuestion = 4;
    const negativeMark = exam?.negativeMarking ? 1 : 0;
    const totalMarks = correct * marksPerQuestion - incorrect * negativeMark;
    const percentage = ((totalMarks / (questions.length * marksPerQuestion)) * 100).toFixed(1);

    // ✅ Pass data exactly for TestCompleted & ExamReport
    navigate("/test-completed", {
      state: {
        examId: exam.id,
        exam,
        user,
        answers,
        questions,
        correct,
        incorrect,
        unattempted,
        totalMarks,
        percentage,
      },
    });
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!exam || questions.length === 0)
    return <div className="p-10 text-center">No Questions Available</div>;

  const answeredCount = Object.keys(answers).length;
  const markedCount = markedForReview.length;
  const unansweredCount = questions.length - answeredCount;

  return (
    <div className="min-h-screen bg-slate-50 font-inter text-slate-800">
      <div className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-extrabold text-indigo-500">{exam.name}</div>
          <div
            className={`flex items-center gap-2 text-lg font-semibold ${
              timeLeft < 300 ? "text-red-500 animate-pulse" : "text-slate-900"
            }`}
          >
            ⏱ {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 p-6">
        <div className="bg-white rounded-2xl shadow-md p-10">
          <span className="inline-block bg-indigo-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6">
            {exam.category}
          </span>
          <div className="text-sm text-slate-500 mb-6">
            Question {currentQuestion} of {questions.length}
          </div>
          <h2 className="text-2xl font-semibold mb-8 text-slate-900 leading-relaxed">
            {currentQ.questionText}
          </h2>
          <div className="flex flex-col gap-4">
            {["A", "B", "C", "D"].map((option) => (
              <div
                key={option}
                onClick={() => handleSelectOption(option)}
                className={`p-5 border-2 rounded-xl cursor-pointer transition-all ${
                  answers[currentQ.id] === option
                    ? "border-indigo-500 bg-indigo-50 font-semibold"
                    : "border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40"
                }`}
              >
                <span className="font-bold text-indigo-600 mr-3">{option})</span>
                {currentQ.options?.[option]}
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center mt-10 gap-4 flex-wrap">
            <button
              disabled={currentQuestion === 1}
              onClick={() => setCurrentQuestion((prev) => prev - 1)}
              className="px-6 py-3 rounded-lg border-2 border-slate-200 cursor-pointer bg-brandColorThree text-white hover:bg-brandColorFour hover:text-white disabled:opacity-50"
            >
              ← Previous
            </button>
            <button
              onClick={handleMarkForReview}
              className="px-6 py-3 cursor-pointer rounded-lg border border-slate-300 text-slate-500 hover:bg-slate-100"
            >
              ⭐ Mark for Review
            </button>
            <button
              disabled={currentQuestion === questions.length}
              onClick={() => setCurrentQuestion((prev) => prev + 1)}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-orange-400 text-white font-semibold shadow-md hover:-translate-y-1 transition disabled:opacity-50 cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-6 sticky top-28 h-fit">
          <h3 className="text-lg font-bold mb-6 text-slate-900">Question Palette</h3>
          <div className="grid grid-cols-5 gap-2 justify-items-center">
            {questions.map((q, index) => {
              const number = index + 1;
              let style = "border border-slate-200 text-slate-500 bg-white";
              if (currentQuestion === number) style = "bg-indigo-500 text-white";
              else if (markedForReview.includes(number)) style = "bg-orange-500 text-white";
              else if (answers[q.id]) style = "bg-green-500 text-white";
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(number)}
                  className={`w-10 h-10 cursor-pointer rounded-md text-sm font-semibold flex items-center justify-center transition hover:scale-105 ${style}`}
                >
                  {number}
                </button>
              );
            })}
          </div>
          <div className="mt-6 border-t pt-4 text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Answered:</span>
              <span className="font-semibold">{answeredCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Not Answered:</span>
              <span className="font-semibold">{unansweredCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Marked:</span>
              <span className="font-semibold">{markedCount}</span>
            </div>
          </div>

          <button
            onClick={() => handleSubmit(false)}
            className="w-full cursor-pointer mt-6 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-orange-400 hover:bg-brandColorFour text-white font-semibold shadow-md hover:-translate-y-1 transition"
          >
            Submit Test
          </button>
        </div>
      </div>
      {showSubmitPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md text-center">
            <h2 className="text-xl font-bold mb-4 text-slate-800">
              {autoSubmit ? "Time's Up!" : "Confirm Submission"}
            </h2>
            <p className="text-slate-600 mb-6">
              {autoSubmit
                ? "Your exam time has ended. Do you want to submit your test?"
                : "Are you sure you want to submit your test?"}
            </p>
            <div className="flex justify-center gap-4">
              {!autoSubmit && (
                <button
                  onClick={() => setShowSubmitPopup(false)}
                  className="px-5 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
              )}
              <button
                onClick={confirmSubmit}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-400 text-white font-semibold shadow-md cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}