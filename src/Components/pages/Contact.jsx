import Navbar from "../Navbar";

function Contact() {
  return (
    <div>
        <Navbar />
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-gray-100 py-16 px-6 mt-10">

      <div className="max-w-6xl mx-auto space-y-20">

        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-purple-600 mb-4">
            Get In Touch With Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have doubts about your career path? We're here to guide you.
            Reach out and let’s build your future together.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white shadow-xl rounded-2xl p-8 space-y-6">
            <h3 className="text-xl font-semibold text-orange-500">
              Contact Information
            </h3>

            <div className="space-y-3 text-gray-600">
              <p>📧 support@artha.com</p>
              <p>📞 +91 98765 43210</p>
              <p>📍 Hyderabad, India</p>
            </div>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-orange-500 mb-6">
              Send a Message
            </h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-gray-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-gray-400"
              />

              <textarea
                placeholder="Your Message"
                rows="4"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-gray-200"
              ></textarea>

              <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
                Send Message
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
    </div>
  );
}

export default Contact;