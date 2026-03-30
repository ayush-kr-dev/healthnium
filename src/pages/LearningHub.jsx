import { useState } from "react";
import { Mail } from "lucide-react";

const LearningHub = () => {
  const [activeTab, setActiveTab] = useState("Courses");

  const tabs = ["Courses", "Books", "Supplements"];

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
              bg-pink-100 text-pink-600 border border-pink-200
              dark:bg-pink-900/40 dark:text-pink-400 dark:border-pink-800
            "
          >
            Curated Resources
          </span>

          <h1 className="mt-8 text-5xl md:text-6xl font-bold leading-tight">
            Learning{" "}
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
              Hub
            </span>
          </h1>

          <p className="mt-8 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Access carefully curated online courses, books, references, and supplementary
            materials to enhance your health education journey.
          </p>

          {/* ================= TABS ================= */}
          <div className="mt-14 flex justify-center">
            <div className="bg-gray-200 dark:bg-[#1F2937] rounded-full p-1 flex gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition ${
                    activeTab === tab
                      ? "bg-white dark:bg-[#0F172A] shadow text-gray-900 dark:text-white"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ================= CONTENT SECTION ================= */}
      <section className="px-6 pb-20 text-center">
        <div className="max-w-4xl mx-auto">

          {activeTab === "Courses" && (
            <>
              <h2 className="text-3xl font-bold">Online Courses</h2>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Structured learning paths from leading educational platforms
              </p>
            </>
          )}

          {activeTab === "Books" && (
            <>
              <h2 className="text-3xl font-bold">Recommended Books</h2>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Carefully selected books to deepen your knowledge
              </p>
            </>
          )}

          {activeTab === "Supplements" && (
            <>
              <h2 className="text-3xl font-bold">Supplementary Resources</h2>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Additional materials and references to support learning
              </p>
            </>
          )}

        </div>
      </section>

      {/* ================= STAY INFORMED ================= */}
      <section className="pb-28 px-6">
        <div className="max-w-5xl mx-auto">

          <div
            className="
              rounded-3xl
              bg-white/70 dark:bg-white/5
              backdrop-blur-md
              border border-gray-200 dark:border-white/10
              shadow-lg
              p-12 text-center
            "
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-teal-100 dark:bg-teal-900/40">
                <Mail className="text-teal-600 dark:text-teal-400" size={22} />
              </div>
            </div>

            <h2 className="text-3xl font-bold">Stay Informed</h2>

            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Subscribe to our newsletter for the latest health education insights,
              articles, and resources.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full sm:w-96 px-5 py-3 rounded-xl
                  border border-gray-300 dark:border-gray-600
                  bg-white dark:bg-gray-900
                  text-gray-800 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-teal-500
                "
              />

              <button
                className="
                  px-6 py-3 rounded-xl font-medium text-white
                  bg-teal-600 hover:bg-teal-700
                  transition-all duration-200 shadow-md
                "
              >
                Subscribe
              </button>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};

export default LearningHub;