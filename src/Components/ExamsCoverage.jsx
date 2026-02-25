import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function ExamsCoverage() {
  const navigate = useNavigate();

  const exams = [
    {
      name: "JEE",
      shortdescription: [
        "Joint Entrance Examination for engineering admissions.",
        "Required for IITs, NITs and top engineering colleges."
      ],
      date: "April 2026",
      description: "National level engineering entrance exam."
    },
    {
      name: "NEET",
      shortdescription: [
        "National Eligibility cum Entrance Test for medical courses.",
        "Mandatory for MBBS and BDS admissions in India."
      ],
      date: "May 2026",
      description: "National medical entrance examination."
    },
    {
      name: "UPSC",
      shortdescription: [
        "Union Public Service Commission Civil Services Exam.",
        "Conducted for IAS, IPS and other government posts."
      ],
      date: "June 2026",
      description: "Top-level government recruitment exam."
    },
  ];

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredExams = exams
    .filter((exam) =>
      exam.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((exam) =>
      filter === "All" ? true : exam.name === filter
    );

  return (
    <div>
      <Navbar />
      <section className="min-h-screen bg-gray-50 pt-20 pb-10 px-6">

        <div className="max-w-6xl mx-auto">
          <div className="flex justify-end gap-4 mb-6 flex-wrap">
            <input
              type="text"
              placeholder="Search Exam..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-orange-400"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-orange-400 bg-white"
            >
              <option value="All">All</option>
              <option value="JEE">JEE</option>
              <option value="NEET">NEET</option>
              <option value="UPSC">UPSC</option>
            </select>
          </div>
          <div className="overflow-x-auto bg-white shadow">

            <table className="w-full text-left border-collapse">

              <thead className="bg-purple-700 text-white">
                <tr>
                  <th className="p-4">Exam</th>
                  <th className="p-4">Details</th>
                  <th className="p-4 text-center">Mock Test</th>
                  <th className="p-4 text-center">Description</th>
                </tr>
              </thead>

              <tbody>
                {filteredExams.map((exam, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-300 hover:bg-gray-50 transition"
                  >
                    <td className="p-4 font-semibold text-purple-700">
                      {exam.name}
                    </td>
                    <td className="p-4 text-gray-600">
                      {exam.shortdescription.map((point, i) => (
                        <p key={i} className="mb-1">
                          {point}
                        </p>
                      ))}

                      <p className="mt-2">
                        <strong>Date:</strong> {exam.date}
                      </p>
                    </td>
                    <td className="p-4 text-center">
                      <button className="bg-orange-500 cursor-pointer text-white px-5 py-2 rounded-lg hover:bg-orange-400 transition">
                        Mock Test
                      </button>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => navigate(`/exams/${exam.name}`)}
                        className="border border-purple-600 text-purple-600 px-5 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition cursor-pointer"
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
      </section>
    </div>
  );
}

export default ExamsCoverage;
