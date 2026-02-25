import Navbar from "./Navbar";
import RadarChartComponent from "./RadarChartComponent";
import StrengthHeatMap from "./StrengthHeatMap";

function FullReport() {

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-brandColorOne">

      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-10">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
            Comprehensive Career Readiness Report
          </h1>

          <button
            onClick={handleDownload}
            className="bg-brandColorThree text-white px-6 py-3 rounded-lg shadow-lg hover:bg-purple-700 transition duration-200"
          >
            Download Report
          </button>

        </div>

        <div className="mt-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 md:p-12 max-h-[80vh] overflow-y-auto">
            <ReportPage title="Page 1 – Executive Summary">
              <p>
                This Comprehensive Career Readiness Report has been generated after a
                detailed evaluation of your aptitude profile, analytical ability,
                cognitive strengths, learning adaptability, and competitive exam
                alignment metrics. The purpose of this assessment is to identify
                your most suitable examination pathways and provide a structured,
                data-backed preparation direction.
              </p>

              <p className="mt-4">
                The evaluation framework compares your performance indicators with
                national-level exam benchmarks and peer percentile standards. Based
                on this analysis, we have calculated suitability scores, risk
                factors, success probability ranges, and estimated preparation
                timelines.
              </p>

              <p className="mt-4">
                Your overall performance indicates strong logical reasoning,
                solid quantitative aptitude, and above-average analytical
                interpretation skills. With disciplined preparation and structured
                revision cycles, you demonstrate high potential for competitive
                entrance and government examinations.
              </p>

              <p className="mt-6 font-semibold">
                🎯 Top 5 Recommended Exams Based on Suitability Analysis:
              </p>

              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>
                  <strong>JEE Main – 88% Suitability:</strong> Strong alignment with
                  analytical reasoning and physics-based problem-solving ability.
                </li>
                <li>
                  <strong>NEET – 84% Suitability:</strong> Good conceptual clarity and
                  retention capability for science-intensive preparation.
                </li>
                <li>
                  <strong>EAMCET – 82% Suitability:</strong> High compatibility due to
                  balanced quantitative and reasoning strengths.
                </li>
                <li>
                  <strong>SSC CGL – 78% Suitability:</strong> Suitable due to strong
                  logical reasoning and numerical aptitude.
                </li>
                <li>
                  <strong>Bank PO – 75% Suitability:</strong> Competitive potential with
                  moderate improvement required in speed and verbal reasoning.
                </li>
              </ul>

              <p className="mt-6">
                📊 <strong>Overall Aptitude Snapshot:</strong> You fall within the
                top performance quartile in logical reasoning and quantitative
                aptitude. Verbal and general awareness areas show moderate
                performance with scope for rapid improvement through daily
                reading and mock analysis.
              </p>

              <p className="mt-4">
                📈 <strong>Success Probability Estimate:</strong> If you follow a
                structured 6-month disciplined study roadmap with consistent mock
                testing and performance tracking, your projected success probability
                ranges between <strong>72% – 85%</strong> depending on exam choice.
              </p>

              <p className="mt-4">
                ⏳ <strong>Recommended Preparation Strategy:</strong> Minimum 3–5
                focused study hours daily, weekly mock tests, monthly performance
                audits, and structured revision cycles are advised for optimal
                results.
              </p>

              <p className="mt-6">
                This report will now guide you through a detailed breakdown of your
                aptitude profile, subject-level strengths, exam-wise compatibility,
                preparation roadmap, curated resources, and backup career paths to
                ensure strategic and confident decision-making.
              </p>
            </ReportPage>
            <ReportPage title="Page 2 – Executive Summary: Overall Aptitude Snapshot">

              <p>
                This section presents a consolidated view of your overall aptitude
                performance across key cognitive domains including Quantitative
                Aptitude, Logical Reasoning, Analytical Thinking, Verbal Ability,
                and General Awareness. The radar chart below visually represents
                your performance distribution and relative strength positioning.
              </p>

              <p className="mt-4">
                Your performance curve demonstrates a strong dominance in Logical
                Reasoning and Analytical Processing, indicating high problem-solving
                intelligence and structured thinking ability. Quantitative Aptitude
                also reflects solid numerical confidence and calculation accuracy.
                Verbal and General Awareness scores are comparatively moderate,
                suggesting improvement opportunities rather than performance risks.
              </p>

              <p className="mt-4">
                When benchmarked against competitive exam aspirant averages, your
                analytical performance falls within the upper percentile range.
                This significantly enhances your eligibility for high-difficulty
                examinations such as engineering entrances, government recruitment
                exams, and structured aptitude-based assessments.
              </p>

              <p className="mt-4">
                📊 <strong>Interpretation of Radar Distribution:</strong>
              </p>

              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>
                  Strong logical axis indicates high decision-making clarity and
                  reasoning depth.
                </li>
                <li>
                  Balanced quantitative score suggests reliable mathematical
                  execution with scope for speed optimization.
                </li>
                <li>
                  Moderate verbal performance can be enhanced rapidly with
                  consistent reading and comprehension practice.
                </li>
                <li>
                  Stable cognitive balance reduces burnout risk during long-term
                  exam preparation cycles.
                </li>
              </ul>

              <p className="mt-6">
                🎯 <strong>Strategic Implication:</strong> Based on your aptitude
                spread, exams that prioritize reasoning depth, structured problem
                solving, and numerical application offer the highest probability
                of competitive success. With targeted verbal enhancement and
                revision discipline, your overall competitive readiness can
                increase significantly within a 3–6 month improvement window.
              </p>

              <RadarChartComponent />

              <p className="mt-6">
                The visual representation above confirms a strong analytical
                core supported by quantitative reliability. This balanced profile
                positions you favorably for structured competitive exams requiring
                sustained concentration, accuracy, and logical deduction skills.
              </p>

            </ReportPage>
            <ReportPage title="Page 3 – Section-Wise Aptitude Analysis (Quantitative & Logical)">

              <p>
                This section provides a percentile-based analysis of your performance
                in core competitive exam domains. Percentiles indicate your ranking
                relative to peer aspirants appearing for similar level assessments.
              </p>

              <p className="mt-4">
                📊 <strong>Quantitative Aptitude – 85 Percentile</strong>
              </p>

              <p className="mt-3">
                Your quantitative reasoning demonstrates strong numerical clarity,
                arithmetic accuracy, and structured problem-solving skills.
                Algebraic interpretation and data handling ability are above
                benchmark standards. Speed optimization in high-pressure timed
                environments will further increase scoring potential.
              </p>

              <p className="mt-4">
                🧠 <strong>Logical Reasoning – 90 Percentile</strong>
              </p>

              <p className="mt-3">
                Logical deduction, pattern recognition, and critical reasoning are
                your strongest performance indicators. This places you in the top
                competitive band for engineering, government, and analytical
                recruitment examinations.
              </p>

              <p className="mt-4">
                Candidates with similar reasoning profiles typically demonstrate
                higher exam consistency and reduced negative marking risk.
              </p>

              <StrengthHeatMap />

            </ReportPage>
            <ReportPage title="Page 4 – Analytical, Verbal & General Awareness Profile">

              <p>
                Beyond numerical strength, exam success requires cognitive
                flexibility and information processing balance. This section
                evaluates your secondary performance domains.
              </p>

              <p className="mt-4">
                📈 <strong>Analytical Ability – 88 Percentile</strong>
              </p>

              <p className="mt-3">
                High analytical percentile reflects strong comprehension,
                structured evaluation of complex problems, and logical sequencing.
                This improves long-case problem accuracy and reduces conceptual
                confusion during exam conditions.
              </p>

              <p className="mt-4">
                📚 <strong>Verbal Ability – 72 Percentile</strong>
              </p>

              <p className="mt-3">
                Moderate verbal strength indicates adequate reading comprehension
                and grammar fundamentals. With daily reading habits and mock
                exposure, this can increase rapidly within 60–90 days.
              </p>

              <p className="mt-4">
                🌍 <strong>General Awareness – 68 Percentile</strong>
              </p>

              <p className="mt-3">
                Awareness-based performance depends on consistency rather than
                aptitude. Structured current affairs tracking and monthly revision
                capsules can significantly boost this score.
              </p>

              <StrengthHeatMap />

            </ReportPage>
            <ReportPage title="Page 5 – Strength & Weakness Heat Map with Strategy">

              <p>
                The heat map below visually represents your cognitive dominance
                areas and improvement zones. Green zones indicate strong scoring
                reliability, yellow indicates moderate performance, and red
                indicates priority development areas.
              </p>

              <StrengthHeatMap />

              <p className="mt-6">
                🎯 <strong>Primary Strengths:</strong>
              </p>

              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Logical deduction and analytical depth</li>
                <li>Numerical accuracy with low conceptual error rate</li>
                <li>Structured approach to multi-step problems</li>
              </ul>

              <p className="mt-6">
                ⚠️ <strong>Improvement Areas:</strong>
              </p>

              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Reading speed and comprehension agility</li>
                <li>Current affairs retention strategy</li>
                <li>Timed mock test execution efficiency</li>
              </ul>

              <p className="mt-6">
                📌 <strong>Strategic Recommendation:</strong>
                A 3-month targeted enhancement plan focusing on verbal strengthening
                and awareness consistency can elevate your overall readiness score
                by 8–12 percentile points.
              </p>

            </ReportPage>
            <ReportPage title="Page 6 – JEE Main Examination Analysis">

              <p>
                The Joint Entrance Examination (JEE Main) is a high-competition
                engineering entrance exam that evaluates conceptual clarity,
                analytical reasoning, numerical speed, and subject-depth mastery
                across Physics, Chemistry, and Mathematics.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 88%</strong>
              </p>

              <p className="mt-3">
                Your strong logical reasoning (90 percentile) and analytical ability
                (88 percentile) align extremely well with JEE’s problem-solving
                requirements. Quantitative aptitude strength further enhances
                your mathematics readiness.
              </p>

              <p className="mt-4">
                📊 <strong>Gap Analysis:</strong>
              </p>

              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Advanced Physics numerical depth requires structured revision.</li>
                <li>Speed optimization in lengthy calculation-based questions.</li>
                <li>Time allocation balance across 3 subjects.</li>
              </ul>

              <p className="mt-4">
                📈 <strong>Estimated Success Probability:</strong> 75–85%
                (with disciplined 6–9 month structured preparation).
              </p>

              <p className="mt-4">
                ⏳ <strong>Recommended Preparation Time:</strong>
                6–12 months depending on baseline conceptual clarity.
              </p>

              <p className="mt-4">
                ⚠️ <strong>Risk Factors:</strong>
                High competition density and negative marking sensitivity.
              </p>

              <p className="mt-4">
                🧠 <strong>Strategic Recommendation:</strong>
                Weekly full-length mock tests, daily concept reinforcement,
                and monthly performance audit cycles.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Verdict:</strong>
                Strongly Recommended as Primary Target Exam.
              </p>

            </ReportPage>
            <ReportPage title="Page 7 – JEE Advanced Examination Analysis">

              <p>
                JEE Advanced represents one of the most intellectually demanding
                entrance examinations in India, requiring deep conceptual mastery,
                multi-layered problem solving, and exceptional accuracy under pressure.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 82%</strong>
              </p>

              <p className="mt-3">
                Your analytical depth and reasoning clarity make you capable of
                handling complex multi-step problems. However, this exam demands
                extraordinary conceptual refinement and advanced-level application.
              </p>

              <p className="mt-4">
                📊 <strong>Gap Analysis:</strong>
              </p>

              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Advanced theoretical problem exposure required.</li>
                <li>Multi-concept integration practice needed.</li>
                <li>High-pressure mock simulation training required.</li>
              </ul>

              <p className="mt-4">
                📈 <strong>Estimated Success Probability:</strong>
                65–75% with 9–12 months focused preparation.
              </p>

              <p className="mt-4">
                ⏳ <strong>Preparation Intensity:</strong>
                5–6 hours structured daily study recommended.
              </p>

              <p className="mt-4">
                ⚠️ <strong>Competitive Risk:</strong>
                Extremely low margin for conceptual gaps.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Verdict:</strong>
                Recommended if aiming for top-tier engineering institutions.
              </p>

            </ReportPage>
            <ReportPage title="Page 8 – NEET Examination Analysis">

              <p>
                The National Eligibility cum Entrance Test (NEET) evaluates deep
                conceptual clarity in Biology, Physics, and Chemistry along with
                sustained memory retention and accuracy under time pressure.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 84%</strong>
              </p>

              <p className="mt-3">
                Your analytical strength and structured problem-solving ability
                align well with Physics and Chemistry sections. Logical reasoning
                strength enhances elimination techniques in MCQ-based medical exams.
              </p>

              <p className="mt-4">
                📊 <strong>Gap Analysis:</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Biology conceptual depth and diagram retention must be strengthened.</li>
                <li>High-speed accuracy in Physics numericals required.</li>
                <li>Negative marking control through smart attempt strategy.</li>
              </ul>

              <p className="mt-4">
                📈 <strong>Success Probability:</strong> 70–82% with 8–12 months preparation.
              </p>

              <p className="mt-4">
                ⏳ <strong>Preparation Intensity:</strong> 4–6 hours daily structured revision.
              </p>

              <p className="mt-4">
                ⚠️ <strong>Risk Factor:</strong> High competition ratio and cutoff fluctuations.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Recommendation:</strong> Strong secondary target exam if medical field interest is high.
              </p>

            </ReportPage>
            <ReportPage title="Page 9 – EAMCET Examination Analysis">

              <p>
                EAMCET assesses intermediate-level subject mastery across Mathematics,
                Physics, and Chemistry with emphasis on speed and conceptual clarity.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 80%</strong>
              </p>

              <p className="mt-3">
                Your logical and quantitative strengths position you well for
                engineering-track state-level entrance examinations.
              </p>

              <p className="mt-4">
                📊 <strong>Gap Analysis:</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Revision consistency across core formulas.</li>
                <li>Time management during subject switching.</li>
                <li>Mock-based exam temperament training.</li>
              </ul>

              <p className="mt-4">
                📈 <strong>Success Probability:</strong> 75–85% with structured 6-month plan.
              </p>

              <p className="mt-4">
                ⏳ <strong>Preparation Duration:</strong> 6–9 months.
              </p>

              <p className="mt-4">
                ⚠️ <strong>Risk Factor:</strong> Overconfidence leading to reduced revision discipline.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Recommendation:</strong> Highly recommended as a secure parallel option.
              </p>

            </ReportPage>
            <ReportPage title="Page 10 – UPSC Civil Services Examination Analysis">

              <p>
                UPSC Civil Services Examination tests multi-dimensional aptitude
                including reasoning, general awareness, analytical writing,
                decision-making, and long-term preparation endurance.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 72%</strong>
              </p>

              <p className="mt-3">
                Your reasoning and analytical foundation supports UPSC preparation,
                but verbal articulation and current affairs depth require strengthening.
              </p>

              <p className="mt-4">
                📊 <strong>Gap Analysis:</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Essay writing and descriptive articulation improvement.</li>
                <li>Long-term current affairs integration.</li>
                <li>Optional subject mastery.</li>
              </ul>

              <p className="mt-4">
                📈 <strong>Success Probability:</strong> 55–65% with 12–18 months preparation.
              </p>

              <p className="mt-4">
                ⏳ <strong>Preparation Commitment:</strong> 6–8 hours daily for sustained period.
              </p>

              <p className="mt-4">
                ⚠️ <strong>Risk Factor:</strong> High attrition due to prolonged preparation cycle.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Recommendation:</strong> Recommended only if long-term civil services aspiration exists.
              </p>

            </ReportPage>
            <ReportPage title="Page 11 – SSC CGL Examination Analysis">

              <p>
                SSC CGL evaluates reasoning, quantitative aptitude, English
                comprehension, and general awareness in tier-based format.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 78%</strong>
              </p>

              <p className="mt-3">
                Your reasoning dominance significantly supports SSC preparation,
                while moderate verbal improvement can raise scoring reliability.
              </p>

              <p className="mt-4">
                📊 <strong>Gap Analysis:</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>English grammar precision improvement.</li>
                <li>Current affairs revision cycles.</li>
                <li>Speed-based quantitative drills.</li>
              </ul>

              <p className="mt-4">
                📈 <strong>Success Probability:</strong> 70–80%.
              </p>

              <p className="mt-4">
                ⏳ <strong>Preparation Timeline:</strong> 6–8 months.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Recommendation:</strong> Strong government sector option.
              </p>

            </ReportPage>
            <ReportPage title="Page 12 – Bank PO Examination Analysis">

              <p>
                Bank PO examinations emphasize speed-based reasoning,
                quantitative aptitude, and English proficiency under strict timing.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 75%</strong>
              </p>

              <p className="mt-3">
                Strong reasoning aligns well; verbal fluency must be upgraded
                for mains-level descriptive tests.
              </p>

              <p className="mt-4">
                📊 <strong>Gap Analysis:</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Reading comprehension speed.</li>
                <li>Data interpretation accuracy under time pressure.</li>
                <li>Interview stage personality grooming.</li>
              </ul>

              <p className="mt-4">
                📈 <strong>Success Probability:</strong> 65–75%.
              </p>

              <p className="mt-4">
                ⏳ <strong>Preparation Duration:</strong> 6–9 months.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Recommendation:</strong> Recommended as stable career pathway.
              </p>

            </ReportPage>
            <ReportPage title="Page 13 – Railway Recruitment Examination Analysis">

              <p>
                Railway recruitment exams test structured aptitude,
                technical knowledge (if applicable), and reasoning accuracy.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 74%</strong>
              </p>

              <p className="mt-3">
                Your reasoning profile supports railway exam structure,
                though speed consistency must improve.
              </p>

              <p className="mt-4">
                📈 <strong>Success Probability:</strong> 70–80%.
              </p>

              <p className="mt-4">
                ⏳ <strong>Preparation Timeline:</strong> 5–7 months.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Recommendation:</strong> Good backup government option.
              </p>

            </ReportPage>
            <ReportPage title="Page 14 – Defence Examination Analysis">

              <p>
                Defence exams evaluate reasoning, general awareness,
                mathematical ability, and personality assessment stages.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 70%</strong>
              </p>

              <p className="mt-3">
                Analytical strength supports written stage; leadership
                and physical readiness must be evaluated separately.
              </p>

              <p className="mt-4">
                📈 <strong>Success Probability:</strong> 60–72%.
              </p>

              <p className="mt-4">
                ⏳ <strong>Preparation Commitment:</strong> 6–9 months.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Recommendation:</strong> Suitable if strong defence career aspiration exists.
              </p>

            </ReportPage>
            <ReportPage title="Page 15 – State Public Service Commission Analysis">

              <p>
                State PSC examinations assess reasoning, general awareness,
                state-specific knowledge, and descriptive articulation.
              </p>

              <p className="mt-4">
                🎯 <strong>Suitability Score: 73%</strong>
              </p>

              <p className="mt-3">
                Your reasoning capability supports prelims stage; long-form
                answer writing preparation required for mains stage.
              </p>

              <p className="mt-4">
                📊 <strong>Gap Analysis:</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>State-specific syllabus coverage.</li>
                <li>Answer structuring skills.</li>
                <li>Consistent current affairs tracking.</li>
              </ul>

              <p className="mt-4">
                📈 <strong>Success Probability:</strong> 60–70%.
              </p>

              <p className="mt-4">
                ⏳ <strong>Preparation Timeline:</strong> 8–12 months.
              </p>

              <p className="mt-4">
                ✅ <strong>Final Recommendation:</strong> Balanced long-term government career option.
              </p>

            </ReportPage>
            <ReportPage title="Page 16 – 6-Month Strategic Preparation Roadmap Overview">

              <p>
                This structured 6-month roadmap is designed to transform aptitude
                potential into measurable exam performance. The plan is divided
                into three progressive phases: Foundation Building, Performance
                Strengthening, and Competitive Optimization.
              </p>

              <p className="mt-4">
                🎯 <strong>Overall Study Target:</strong> 3–6 focused hours daily,
                increasing gradually as exam proximity approaches.
              </p>

              <p className="mt-4">
                📘 <strong>Phase 1: Foundation Building (Month 1–2)</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Complete core syllabus coverage.</li>
                <li>Strengthen conceptual clarity.</li>
                <li>Daily practice of 40–60 MCQs.</li>
                <li>Weekly sectional tests.</li>
              </ul>

              <p className="mt-4">
                📊 <strong>Phase 2: Performance Strengthening (Month 3–4)</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Introduce full-length mock tests.</li>
                <li>Analyze mistakes deeply.</li>
                <li>Identify weak sections for targeted revision.</li>
                <li>Improve speed and attempt accuracy balance.</li>
              </ul>

              <p className="mt-4">
                🚀 <strong>Phase 3: Competitive Optimization (Month 5–6)</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>2–4 full mocks per week.</li>
                <li>Focus on exam temperament control.</li>
                <li>Revision cycles of high-weightage topics.</li>
                <li>Negative marking risk reduction strategy.</li>
              </ul>

              <p className="mt-6">
                📌 By Month 6, your accuracy should consistently exceed 80% in
                practice tests with stable time management efficiency.
              </p>

            </ReportPage>
            <ReportPage title="Page 17 – Month 1 to Month 3: Foundation & Stabilization Phase">

              <p>
                The first three months establish your preparation backbone.
                Concept mastery and disciplined routine building are the
                primary objectives.
              </p>

              <p className="mt-4">
                📅 <strong>Month 1 – Concept Mastery</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Daily Study Hours: 3–4 focused hours.</li>
                <li>Cover 60% of syllabus fundamentals.</li>
                <li>Practice 50 questions daily.</li>
                <li>Weekly revision day (every Sunday).</li>
              </ul>

              <p className="mt-4">
                📅 <strong>Month 2 – Practice Reinforcement</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Daily Study Hours: 4–5 hours.</li>
                <li>Complete remaining syllabus.</li>
                <li>Begin sectional mock tests twice per week.</li>
                <li>Track accuracy percentage weekly.</li>
              </ul>

              <p className="mt-4">
                📅 <strong>Month 3 – Performance Calibration</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Daily Study Hours: 5 hours.</li>
                <li>1 Full-Length Mock per week.</li>
                <li>Deep error log maintenance.</li>
                <li>Time allocation experimentation strategy.</li>
              </ul>

              <p className="mt-6">
                🎯 <strong>Milestone Checkpoint (End of Month 3):</strong>
                Achieve 65–70% mock test consistency.
              </p>

            </ReportPage>
            <ReportPage title="Page 18 – Month 4 to Month 6: Optimization & Peak Performance Phase">

              <p>
                The final three months focus on competitive conditioning,
                accuracy maximization, and psychological stability.
              </p>

              <p className="mt-4">
                📅 <strong>Month 4 – Performance Strengthening</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Daily Study Hours: 5–6 hours.</li>
                <li>2 Full-Length Mocks per week.</li>
                <li>Weak topic revision cycles.</li>
                <li>Improve question selection strategy.</li>
              </ul>

              <p className="mt-4">
                📅 <strong>Month 5 – Competitive Simulation</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>3 Full-Length Mocks weekly.</li>
                <li>Maintain error tracking sheet.</li>
                <li>Revision of high-weightage topics twice.</li>
                <li>Focus on speed without accuracy compromise.</li>
              </ul>

              <p className="mt-4">
                📅 <strong>Month 6 – Final Peak Conditioning</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>4 Mocks per week.</li>
                <li>Daily revision of formula/notes summary.</li>
                <li>Sleep discipline & mental calmness strategy.</li>
                <li>Avoid new topics — focus on retention.</li>
              </ul>

              <p className="mt-6">
                🎯 <strong>Final Milestone:</strong>
                Achieve 80%+ mock consistency with reduced negative marking.
              </p>

              <p className="mt-4">
                🧠 <strong>Burnout Prevention Strategy:</strong>
                Schedule 1 half-day break weekly, maintain physical activity,
                and follow 7-hour sleep discipline.
              </p>

            </ReportPage>
            <ReportPage title="Page 19 – Curated Books & Core Study Material Strategy">

              <p>
                Selecting the right study material significantly impacts preparation
                efficiency. Instead of overwhelming yourself with multiple sources,
                this curated list prioritizes depth, clarity, and exam relevance.
              </p>

              <h3 className="mt-6 font-semibold text-lg">📘 Quantitative Aptitude</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>
                  <strong>Objective Mathematics – R.S. Aggarwal</strong>
                  Ideal for strengthening arithmetic fundamentals and improving calculation speed.
                </li>
                <li>
                  <strong>Fast Track Objective Arithmetic – Rajesh Verma</strong>
                  Advanced-level practice with shortcut methods for competitive exams.
                </li>
                <li>
                  <strong>NCERT Mathematics (Class 9–12)</strong>
                  Essential for conceptual clarity in algebra and geometry (especially for engineering/technical exams).
                </li>
              </ul>

              <h3 className="mt-6 font-semibold text-lg">🧠 Logical Reasoning</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>
                  <strong>A Modern Approach to Verbal & Non-Verbal Reasoning – R.S. Aggarwal</strong>
                  Covers foundational to moderate difficulty reasoning patterns.
                </li>
                <li>
                  <strong>Analytical Reasoning – M.K. Pandey</strong>
                  Highly recommended for advanced puzzle-solving and logical structuring.
                </li>
              </ul>

              <h3 className="mt-6 font-semibold text-lg">📖 Verbal Ability</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>
                  <strong>Word Power Made Easy – Norman Lewis</strong>
                  Vocabulary expansion through structured learning.
                </li>
                <li>
                  <strong>High School English Grammar – Wren & Martin</strong>
                  Strengthens grammar fundamentals for error detection.
                </li>
              </ul>

              <p className="mt-6">
                🎯 <strong>Usage Strategy:</strong> Limit yourself to 1 primary book
                per subject and 1 supplementary book for practice. Avoid switching
                materials frequently to prevent fragmented preparation.
              </p>

              <p className="mt-4">
                ⚠️ <strong>Common Mistake:</strong> Collecting too many books but
                not completing even one thoroughly.
              </p>

            </ReportPage>
            <ReportPage title="Page 20 – Digital Learning Resources & YouTube Strategy">

              <p>
                Online platforms accelerate learning when used strategically.
                However, passive watching without active note-making reduces
                retention significantly.
              </p>

              <h3 className="mt-6 font-semibold text-lg">🎥 Quantitative & Aptitude Channels</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>
                  <strong>Unacademy</strong> – Structured free lectures & strategy discussions.
                </li>
                <li>
                  <strong>Takshzila Shikshak</strong> – Conceptual clarity in reasoning.
                </li>
                <li>
                  <strong>CareerRide</strong> – Quick concept revision videos.
                </li>
              </ul>

              <h3 className="mt-6 font-semibold text-lg">📊 Engineering/Technical Prep</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>
                  <strong>Physics Wallah</strong> – Affordable concept-driven lectures.
                </li>
                <li>
                  <strong>Gate Smashers</strong> – Excellent for technical and analytical subjects.
                </li>
              </ul>

              <p className="mt-6">
                🎯 <strong>Smart Usage Model:</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Watch concept video (30–40 mins)</li>
                <li>Create handwritten summary notes</li>
                <li>Solve 20–30 practice questions immediately</li>
                <li>Revisit notes within 48 hours</li>
              </ul>

              <p className="mt-6">
                📌 <strong>Time Allocation Rule:</strong> Limit video learning to
                25% of total study time. 75% must be practice-based.
              </p>

              <p className="mt-4">
                ⚠️ Avoid binge-watching strategy videos instead of actual practice.
              </p>

            </ReportPage>
            <ReportPage title="Page 21 – Mock Test Platforms & Performance Analytics Framework">

              <p>
                Mock testing is the most critical element in competitive exam
                preparation. Real exam performance depends heavily on simulation
                consistency rather than theoretical knowledge alone.
              </p>

              <h3 className="mt-6 font-semibold text-lg">📝 Recommended Mock Platforms</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>
                  <strong>Testbook</strong> – Wide exam coverage & affordable mock series.
                </li>
                <li>
                  <strong>Oliveboard</strong> – High-quality analytical mock interface.
                </li>
                <li>
                  <strong>Gradeup (BYJU’S Exam Prep)</strong> – Sectional performance insights.
                </li>
                <li>
                  <strong>Embibe</strong> – AI-based performance analytics & gap detection.
                </li>
              </ul>

              <h3 className="mt-6 font-semibold text-lg">📊 Mock Attempt Strategy</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Month 1–2: Sectional tests only</li>
                <li>Month 3–4: 1–2 full mocks per week</li>
                <li>Month 5–6: 3–4 full mocks per week</li>
                <li>Analyze each mock for at least 2 hours</li>
              </ul>

              <p className="mt-6">
                🎯 <strong>Performance Tracking Metrics:</strong>
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Accuracy Percentage</li>
                <li>Time per Question</li>
                <li>Negative Mark Ratio</li>
                <li>Section-wise Strength Index</li>
                <li>Consistency Score (Last 5 mocks average)</li>
              </ul>

              <p className="mt-6">
                📌 <strong>Golden Rule:</strong> One analyzed mock equals three
                unreviewed mocks.
              </p>

              <p className="mt-4">
                🚀 By the final month, your performance curve should show stable
                upward progression with reduced volatility in scores.
              </p>

            </ReportPage>
            <ReportPage title="Page 22 – Plan B Strategy: High-Suitability Backup Exam Path">

              <p>
                While your primary target exam remains the top priority, a strong
                Plan B ensures strategic security without diluting preparation focus.
                This backup option has been selected based on aptitude alignment,
                syllabus overlap, competition density, and success probability.
              </p>

              <h3 className="mt-6 font-semibold text-lg">🎯 Recommended Plan B Exam</h3>
              <p>
                This exam demonstrates a high suitability match (75–85%) with your
                quantitative reasoning strength and structured problem-solving ability.
              </p>

              <h3 className="mt-6 font-semibold text-lg">📊 Why This Exam Fits You</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Strong overlap with quantitative & logical syllabus.</li>
                <li>Moderate competition intensity compared to Tier-1 exams.</li>
                <li>Lower cut-off volatility historically.</li>
                <li>Stable career growth & government/private security.</li>
              </ul>

              <h3 className="mt-6 font-semibold text-lg">📈 Success Probability Estimate</h3>
              <p>
                Based on current performance trajectory and aptitude profile,
                success probability within 6–9 months of structured preparation
                is estimated at 70–80%.
              </p>

              <h3 className="mt-6 font-semibold text-lg">📅 Preparation Adjustment Strategy</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>No major syllabus reset required.</li>
                <li>Add 1–2 subject-specific modules weekly.</li>
                <li>Start sectional mocks by Month 3.</li>
                <li>Parallel preparation without stress overload.</li>
              </ul>

              <p className="mt-6">
                💡 <strong>Psychological Advantage:</strong> Having a structured
                Plan B reduces performance anxiety and improves confidence in the
                primary exam attempt.
              </p>

            </ReportPage>
            <ReportPage title="Page 23 – Plan C Strategy: Stability-Oriented Backup Option">

              <p>
                Plan C represents a lower-risk, high-stability career alternative.
                This path ensures employment security even if high-competition
                exams are delayed or deferred.
              </p>

              <h3 className="mt-6 font-semibold text-lg">🎯 Recommended Plan C Exam</h3>
              <p>
                This exam has a moderate suitability match (65–75%) but offers
                consistent recruitment cycles and stable job roles.
              </p>

              <h3 className="mt-6 font-semibold text-lg">📊 Why It Is Considered Low Risk</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Predictable exam pattern.</li>
                <li>Lower negative marking pressure.</li>
                <li>Shorter preparation timeline (4–6 months).</li>
                <li>Wide number of vacancies annually.</li>
              </ul>

              <h3 className="mt-6 font-semibold text-lg">📈 Suitability Analysis</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Strong fit for analytical & reasoning skills.</li>
                <li>Minimal reliance on high-level conceptual depth.</li>
                <li>Balanced sectional difficulty.</li>
              </ul>

              <p className="mt-6">
                📌 This option serves as a stability anchor while continuing to
                aim for higher competitive benchmarks.
              </p>

              <p className="mt-4">
                ⚠️ Recommended approach: Prepare Plan C only after Month 3
                once foundational topics are strong.
              </p>

            </ReportPage>
            <ReportPage title="Page 24 – Next Steps: Action Plan & Counselling Support">

              <p>
                You now have a data-driven understanding of your aptitude profile,
                recommended exams, preparation roadmap, and alternative strategies.
                The next step is structured execution.
              </p>

              <h3 className="mt-6 font-semibold text-lg">🚀 Immediate Action Steps (Next 7 Days)</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Select Primary Exam and confirm Plan B backup.</li>
                <li>Create a fixed daily study schedule (minimum 3 hours).</li>
                <li>Purchase / finalize 1 core book per subject.</li>
                <li>Register on 1 reliable mock test platform.</li>
                <li>Take a baseline diagnostic mock test.</li>
              </ul>

              <h3 className="mt-6 font-semibold text-lg">📅 30-Day Execution Goal</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Complete 40–50% of core syllabus.</li>
                <li>Attempt 8–10 sectional tests.</li>
                <li>Build personal error analysis notebook.</li>
                <li>Track weekly accuracy percentage.</li>
              </ul>

              <h3 className="mt-6 font-semibold text-lg">🎓 Book a Career Counselling Session</h3>
              <p>
                If you need clarity on exam selection, strategy customization,
                or performance bottlenecks, schedule a one-on-one counselling session.
              </p>

              <div className="mt-4 border rounded-xl p-5 bg-gray-50">
                <p><strong>✔ Personalized Exam Strategy Planning</strong></p>
                <p><strong>✔ Strength–Weakness Breakdown Discussion</strong></p>
                <p><strong>✔ Mock Performance Optimization Plan</strong></p>
                <p><strong>✔ Alternative Path Evaluation</strong></p>
              </div>

              <p className="mt-6">
                📌 Structured guidance accelerates progress by eliminating
                confusion and random preparation.
              </p>

              <p className="mt-4 font-semibold text-brandColorOne">
                Take action now — momentum matters more than motivation.
              </p>

            </ReportPage>

            <ReportPage title="Page 25 – Exam Calendar, Ongoing Support & Helpline">

              <p>
                Timely awareness of exam notifications and deadlines ensures
                you never miss critical opportunities. Strategic preparation
                must align with official exam calendars.
              </p>

              <h3 className="mt-6 font-semibold text-lg">📆 Exam Calendar Planning</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Track notification release months.</li>
                <li>Note application start & closing dates.</li>
                <li>Mark admit card release period.</li>
                <li>Identify tentative exam month.</li>
              </ul>

              <p className="mt-4">
                Maintain a digital or physical calendar with reminders 15 days
                before application deadlines.
              </p>

              <h3 className="mt-6 font-semibold text-lg">📊 Quarterly Review System</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Review mock average every 30 days.</li>
                <li>Recalculate suitability alignment.</li>
                <li>Adjust preparation intensity if needed.</li>
              </ul>

              <h3 className="mt-6 font-semibold text-lg">📞 Student Support & Helpline</h3>

              <div className="mt-4 border rounded-xl p-5 bg-gray-50 space-y-2">
                <p><strong>Email Support:</strong> support@artha.com</p>
                <p><strong>Helpline Number:</strong> +91-XXXXXXXXXX</p>
                <p><strong>Working Hours:</strong> Monday–Saturday, 10 AM – 6 PM</p>
                <p><strong>Response Time:</strong> Within 24 hours</p>
              </div>

              <h3 className="mt-6 font-semibold text-lg">🧠 Ongoing Mentorship Benefits</h3>
              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Monthly performance review sessions.</li>
                <li>Strategy correction guidance.</li>
                <li>Mock analysis assistance.</li>
                <li>Motivational accountability check-ins.</li>
              </ul>

              <p className="mt-6">
                🌟 Remember: Success in competitive exams is not about talent alone —
                it is about structured consistency, intelligent planning, and disciplined execution.
              </p>

              <p className="mt-4 font-semibold text-brandColorOne">
                Your journey begins now. Stay consistent. Stay focused. Stay ahead.
              </p>

            </ReportPage>

          </div>
        </div>
      </div>
    </div>
  );
}

function ReportPage({ title, children }) {
  return (
    <div className="mb-16 p-10 bg-gray-50 rounded-2xl border border-gray-200 shadow-sm print:page-break-after-always">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">{title}</h2>
      <div className="text-gray-700 leading-relaxed text-lg space-y-3">
        {children}
      </div>
    </div>
  );
}

export default FullReport;