import education1 from "../../assets/education2.jpg";
import education2 from "../../assets/education-bg.jpg";
import education3 from "../../assets/education3.jpg";
import Navbar from "../Navbar";

function About() {
  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar />
      <section className="w-full bg-gray-50 py-20 mt-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6 md:gap-2 items-center">

          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-600 mb-6">
              About Artha Career Readiness Test
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed text-lg">
              Artha’s Career Readiness Test is a scientifically designed
              assessment that helps students identify their strengths,
              interests, and future career paths.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed text-lg">
              Instead of confusion between exams like JEE, NEET, UPSC or SSC,
              our test provides personalized insights based on aptitude,
              personality, and academic preferences.
            </p>

            <p className="text-gray-600 leading-relaxed text-lg">
              With detailed analytics and expert-backed recommendations,
              Artha empowers students to make confident and informed
              career decisions.
            </p>

            <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-400 hover:scale-105 transition duration-300">
              Explore More
            </button>
          </div>

          <div className="flex justify-center md:justify-end">
            <img
              src={education1}
              alt="Education"
              className="xl:w-100 xl:h-100 md:w-76 md:h-76 rounded-full object-cover shadow-lg hover:scale-105 transition duration-500"
            />
          </div>

        </div>
      </section>

      <section className="w-full bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6 md:gap-8 items-center">

          <div className="flex justify-center md:justify-start order-1 md:order-0">
            <img
              src={education3}
              alt="Career Guidance"
              className="xl:w-100 xl:h-100 md:w-76 md:h-76 rounded-full object-cover shadow-lg hover:scale-105 transition duration-500"
            />
          </div>

          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-600 mb-6">
              Why Career Readiness Matters
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed text-lg">
              Choosing the right career at the right time can define your
              future success. Many students struggle due to lack of proper
              guidance and clarity.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed text-lg">
              Artha bridges this gap by offering data-driven insights and
              expert-backed analysis tailored to each student.
            </p>

            <p className="text-gray-600 leading-relaxed text-lg">
              Our mission is to eliminate confusion and empower students
              with confidence in their career decisions.
            </p>

            <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-400 hover:scale-105 transition duration-300">
              Learn More
            </button>
          </div>

        </div>
      </section>

      <section className="w-full bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6 md:gap-8 items-center">

          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-600 mb-6">
              Discover Your True Potential
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed text-lg">
              Every student has unique strengths and abilities. Artha helps
              uncover hidden talents and aligns them with the right career path.
            </p>

            <p className="text-gray-600 leading-relaxed text-lg">
              Through structured assessments and expert insights, we ensure
              students move forward with clarity and confidence.
            </p>

            <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-400 hover:scale-105 transition duration-300">
              Get Started
            </button>
          </div>

          <div className="flex justify-center md:justify-end">
            <img
              src={education2}
              alt="Career Success"
              className="xl:w-100 xl:h-100 md:w-76 md:h-76 rounded-full object-cover shadow-lg hover:scale-105 transition duration-500"
            />
          </div>

        </div>
      </section>

    </div>
  );
}

export default About;