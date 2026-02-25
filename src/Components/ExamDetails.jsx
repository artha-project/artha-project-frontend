import { useParams } from "react-router-dom";
import Navbar from "./Navbar";

function ExamDetails() {
  const { examName } = useParams();

  const examData = {
    JEE: {
      title: "JEE - Joint Entrance Examination",

      overview:
        "JEE (Joint Entrance Examination) is India's most prestigious engineering entrance exam conducted for admission into IITs, NITs, IIITs and other centrally funded technical institutions. It evaluates deep conceptual understanding and analytical skills.",

      students:
        "Approximately 12 lakh students register every year, making it highly competitive.",

      expectedStudents:
        "Around 13 lakh students are expected to appear in 2026.",

      examDate: "JEE Main – April 2026 | Advanced – June 2026",
      resultDate: "May 2026 | July 2026",
      cutoff: "General cutoff approx 88–90 percentile.",

      salary:
        "₹10–25 LPA average from IITs. International offers can exceed ₹1 Crore.",

      eligibility:
        "10+2 with Physics, Chemistry & Mathematics. Max 2 attempts for Advanced.",

      examPattern:
        "MCQs + Numerical based questions. Negative marking applicable.",

      syllabus: {
        Physics: ["Mechanics", "Electrodynamics", "Thermodynamics"],
        Chemistry: ["Organic", "Inorganic", "Physical Chemistry"],
        Mathematics: ["Algebra", "Calculus", "Coordinate Geometry"],
      },

      subTopics: {
        Physics: ["Kinematics", "Work & Energy", "Current Electricity"],
        Chemistry: ["Chemical Bonding", "Electrochemistry"],
        Mathematics: ["Limits", "Matrices", "3D Geometry"],
      },

      lastYearCutoffs: [
        { category: "General", cutoff: "88.4 Percentile" },
        { category: "OBC", cutoff: "67 Percentile" },
        { category: "SC", cutoff: "43 Percentile" },
      ],

      benefits: [
        "Admission into IITs & NITs",
        "Top placements",
        "Global exposure",
      ],

      roadmap:
        "Month1: Complete full NCERT revision of Physics, Chemistry and Mathematics.\nMonth2: Start advanced problem solving and previous year questions topic-wise.\nMonth3: Complete syllabus coverage and attempt weekly mock tests.\nMonth4: Identify weak areas and improve accuracy.\nMonth5: Attempt 10–15 full-length mock tests. Improve time management.\nMonth6: Final revision. Solve last 10 years papers. Avoid new topics.",

      careerScope:
        "Engineering, Data Science, Core Jobs, Research, Product Roles, Civil Services.",
    },

    NEET: {
      title: "NEET - National Eligibility cum Entrance Test",

      overview:
        "NEET is India's only medical entrance exam for MBBS, BDS and allied courses.",

      students:
        "More than 20 lakh students appear every year.",

      expectedStudents:
        "Over 21 lakh students expected in 2026.",

      examDate: "May 2026",
      resultDate: "July 2026",
      cutoff: "600+ marks for top colleges.",

      salary:
        "₹6–12 LPA after MBBS. Specialists earn ₹20–50 LPA.",

      eligibility:
        "10+2 with Physics, Chemistry & Biology.",

      examPattern:
        "180 MCQs (Physics, Chemistry, Biology). 720 marks total.",

      syllabus: {
        Biology: ["Human Physiology", "Genetics", "Ecology"],
        Physics: ["Mechanics", "Optics"],
        Chemistry: ["Organic", "Biochemistry"],
      },

      subTopics: {
        Biology: ["Cell Structure", "Reproduction"],
        Physics: ["Laws of Motion"],
        Chemistry: ["Chemical Kinetics"],
      },

      lastYearCutoffs: [
        { category: "General", cutoff: "720–137 Marks" },
        { category: "OBC/SC/ST", cutoff: "136–107 Marks" },
      ],

      benefits: [
        "Doctor title",
        "High respect",
        "Stable career",
      ],

      roadmap:
        "Month1: Complete NCERT Biology thoroughly.\nMonth2: Strengthen Physics numericals and Chemistry basics.\nMonth3: Solve 100+ MCQs daily. Weekly mock tests.\nMonth4: Full syllabus revision 1.\nMonth5: Attempt 15+ full-length mock tests.\nMonth6: Revise NCERT line by line and previous year papers.",

      careerScope:
        "Doctor, Specialist, Government Medical Officer, Private Practice, Abroad Practice.",
    },

    UPSC: {
      title: "UPSC - Civil Services Examination",

      overview:
        "UPSC recruits IAS, IPS, IFS officers for top government administrative roles.",

      students:
        "Around 10 lakh apply every year.",

      expectedStudents:
        "11 lakh applications expected in 2026.",

      examDate: "Prelims – June 2026 | Mains – Sept 2026",
      resultDate: "April 2027",
      cutoff: "Prelims cutoff approx 90 marks.",

      salary:
        "₹56,100 per month + DA + Government benefits.",

      eligibility:
        "Graduate degree. Age 21–32 years (General).",

      examPattern:
        "Prelims (Objective), Mains (Descriptive), Interview.",

      syllabus: {
        Prelims: ["History", "Geography", "Polity"],
        Mains: ["GS Papers", "Essay", "Optional"],
      },

      subTopics: {
        Prelims: ["Indian Constitution", "Economic Development"],
        Mains: ["Ethics Case Studies"],
      },

      lastYearCutoffs: [
        { category: "General", cutoff: "90 Marks" },
        { category: "OBC", cutoff: "87 Marks" },
      ],

      benefits: [
        "Authority & respect",
        "Government perks",
        "Policy making role",
      ],

      roadmap:
        "Month1: Complete NCERT basics.\nMonth2: Finish Optional subject basics.\nMonth3: Start weekly Prelims mock tests.\nMonth4: Answer writing practice daily.\nMonth5: Full-length mock tests.\nMonth6: Revise notes multiple times.",

      careerScope:
        "IAS, IPS, IFS, Policy Making, Diplomacy, Governance.",
    },
  };

  const exam = examData[examName];

  if (!exam) {
    return <div className="pt-24 text-center text-red-500">Exam Not Found</div>;
  }

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-gray-50 pt-24 px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-purple-600 mb-8">
            {exam.title}
          </h1>

          <div className="bg-white shadow-xl rounded-3xl p-8 space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Overview</h2>
              <p className="text-gray-600">{exam.overview}</p>
              <p className="mt-2"><strong>Students Appearing:</strong> {exam.students}</p>
              <p><strong>Expected Students (2026):</strong> {exam.expectedStudents}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Important Dates</h2>
              <p><strong>Exam Date:</strong> {exam.examDate}</p>
              <p><strong>Result Date:</strong> {exam.resultDate}</p>
              <p><strong>Last Year Cutoff:</strong> {exam.cutoff}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Eligibility & Exam Pattern</h2>
              <p><strong>Eligibility:</strong> {exam.eligibility}</p>
              <p className="mt-2"><strong>Exam Pattern:</strong> {exam.examPattern}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Complete Syllabus</h2>
              {Object.entries(exam.syllabus).map(([subject, topics], i) => (
                <div key={i} className="mb-4">
                  <h3 className="font-semibold text-purple-600">{subject}</h3>
                  <ul className="list-disc pl-6 text-gray-600">
                    {topics.map((topic, index) => (
                      <li key={index}>{topic}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Sub Topics</h2>
              {Object.entries(exam.subTopics).map(([subject, topics], i) => (
                <div key={i} className="mb-4">
                  <h3 className="font-semibold text-purple-600">{subject}</h3>
                  <ul className="list-disc pl-6 text-gray-600">
                    {topics.map((topic, index) => (
                      <li key={index}>{topic}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Last Year Cut-Offs</h2>
              <table className="w-full border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2">Category</th>
                    <th className="border p-2">Cut-Off</th>
                  </tr>
                </thead>
                <tbody>
                  {exam.lastYearCutoffs.map((item, i) => (
                    <tr key={i}>
                      <td className="border p-2">{item.category}</td>
                      <td className="border p-2">{item.cutoff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Career & Salary</h2>
              <p><strong>Salary:</strong> {exam.salary}</p>
              <p className="mt-2">{exam.careerScope}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Benefits</h2>
              <ul className="list-disc pl-6 text-gray-600">
                {exam.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Preparation Roadmap</h2>
              <p className="whitespace-pre-line text-gray-600">
                {exam.roadmap}
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default ExamDetails;
