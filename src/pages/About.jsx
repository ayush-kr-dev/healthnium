import { CheckCircle, Send } from "lucide-react";

const About = () => {
  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-slate-100 to-slate-200
        dark:from-[#0B1218] dark:to-[#0F172A]
        text-gray-900 dark:text-white
        transition-colors duration-300
      "
    >
      {/* ================= HERO SECTION ================= */}
      <section className="pt-28 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">

          <span
            className="
              inline-block px-4 py-1 text-sm font-medium rounded-full
              bg-green-100 text-green-700 border border-green-200
              dark:bg-green-900/40 dark:text-green-400 dark:border-green-800
            "
          >
            Our Story
          </span>

          <h1 className="mt-8 text-5xl md:text-6xl font-bold leading-tight">
            About{" "}
            <span className="bg-gradient-to-r from-green-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">
              HealthEdu
            </span>
          </h1>

          <p className="mt-8 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to democratize health education by providing accessible,
            evidence-based content that empowers individuals to make informed decisions
            about their health.
          </p>
        </div>
      </section>

      {/* ================= OUR MISSION ================= */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">

          <div
            className="
              rounded-3xl
              bg-white dark:bg-[#0F172A]
              border border-gray-300 dark:border-gray-800
              shadow-lg p-10 text-center
            "
          >
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              Empowering health literacy through education
            </p>

            <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              At HealthEdu, we believe that everyone deserves access to clear,
              accurate, and actionable health information. Our platform bridges
              the gap between complex medical knowledge and everyday understanding,
              making health education accessible to all.
            </p>

            <div className="grid md:grid-cols-3 gap-10 mt-12">

              <div className="text-center">
                <CheckCircle className="mx-auto text-green-500 mb-4" size={30} />
                <h3 className="font-semibold text-lg">Evidence-Based</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                  All content is backed by scientific research and medical expertise
                </p>
              </div>

              <div className="text-center">
                <CheckCircle className="mx-auto text-blue-500 mb-4" size={30} />
                <h3 className="font-semibold text-lg">Accessible</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                  Complex concepts explained in clear, understandable language
                </p>
              </div>

              <div className="text-center">
                <CheckCircle className="mx-auto text-pink-500 mb-4" size={30} />
                <h3 className="font-semibold text-lg">Comprehensive</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                  Covering foundations, medicines, devices, and learning resources
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= OUR JOURNEY ================= */}
      <section className="px-6 pb-24 text-center">
        <div className="max-w-4xl mx-auto">

          <h2 className="text-3xl font-bold">Our Journey</h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            From humble beginnings to a comprehensive health education platform
          </p>

          <div className="mt-12 space-y-8">

            <div className="bg-white dark:bg-[#0F172A] border border-gray-300 dark:border-gray-800 rounded-2xl p-8 text-left shadow">
              <span className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                2020
              </span>
              <h3 className="text-xl font-semibold mt-4">The Beginning</h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Started the journey to make health education accessible to everyone through evidence-based content.
              </p>
            </div>

            <div className="bg-white dark:bg-[#0F172A] border border-gray-300 dark:border-gray-800 rounded-2xl p-8 text-left shadow">
              <span className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                2021
              </span>
              <h3 className="text-xl font-semibold mt-4">Expanding Content</h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Grew our library to include comprehensive guides on medicines, devices, and foundational health concepts.
              </p>
            </div>

            <div className="bg-white dark:bg-[#0F172A] border border-gray-300 dark:border-gray-800 rounded-2xl p-8 text-left shadow">
              <span className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                2022
              </span>
              <h3 className="text-xl font-semibold mt-4">Learning Hub Launch</h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Launched our curated learning hub featuring courses, books, and supplementary materials.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section className="px-6 pb-28 text-center">
        <div className="max-w-3xl mx-auto">

          <h2 className="text-3xl font-bold">Get In Touch</h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Have questions or feedback? We'd love to hear from you.
          </p>

          <div className="mt-10 bg-white dark:bg-[#0F172A] border border-gray-300 dark:border-gray-800 rounded-3xl p-10 shadow text-left">

            <div className="space-y-6">

              <div>
                <label className="block font-medium mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Message</label>
                <textarea
                  rows="5"
                  placeholder="Your message..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                ></textarea>
              </div>

              <button
                className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-medium transition"
              >
                Send Message <Send size={18} />
              </button>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};

export default About;