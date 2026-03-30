import foundationImage from "../assets/foundation.png";
import { Stethoscope, Pill, GraduationCap, BookOpen } from "lucide-react";

const Foundations = () => {
    return (
        <div className="bg-gradient-to-br 
      from-slate-100 to-slate-200 
      dark:from-[#0B1218] dark:to-[#0F172A] 
      transition-colors duration-300">

            {/* ================= HERO SECTION ================= */}
            <section className="min-h-screen flex items-center pt-20">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                    {/* LEFT */}
                    <div>
                        <span className="inline-block px-4 py-1 text-sm font-medium rounded-full
              bg-teal-100 text-teal-700 
              dark:bg-teal-900/40 dark:text-teal-400">
                            Evidence-Based Learning
                        </span>

                        <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight text-gray-900 dark:text-white">
                            Empowering <br />
                            Health{" "}
                            <span className="bg-gradient-to-r from-teal-500 via-blue-500 to-purple-500 
                bg-clip-text text-transparent">
                                Education
                            </span>
                        </h1>

                        <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl">
                            Discover foundational health concepts, explore medicines and medical
                            devices, and access curated learning resources—all in one place.
                        </p>

                        <div className="mt-8 flex gap-4 flex-wrap">
                            <button className="px-6 py-3 rounded-xl font-medium text-white 
                bg-teal-600 hover:bg-teal-700 
                transition-all duration-200 shadow-md">
                                Explore Foundations →
                            </button>

                            <button className="px-6 py-3 rounded-xl font-medium 
                border border-gray-300 dark:border-gray-600
                text-gray-700 dark:text-gray-300
                hover:bg-gray-100 dark:hover:bg-gray-800
                transition-all duration-200">
                                Medicines & Devices →
                            </button>
                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="flex justify-center">
                        <img
                            src={foundationImage}
                            alt="Health Education Illustration"
                            className="rounded-2xl shadow-xl 
                border border-gray-200 dark:border-gray-800 
                max-w-full"
                        />
                    </div>
                </div>
            </section>

            {/* ================= QUICK ACCESS SECTION ================= */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 text-center">

                    {/* Heading */}
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                        Quick Access
                    </h2>

                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        Navigate to your area of interest and start learning today
                    </p>

                    {/* Cards */}
                    <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

                        {/* Card 1 */}
                        <div className="p-8 rounded-2xl bg-white/70 dark:bg-white/5 
              backdrop-blur-md border border-gray-200 dark:border-white/10
              shadow-md hover:shadow-xl hover:-translate-y-2
              transition-all duration-300 text-left">
                            <Stethoscope className="text-teal-500 mb-6" size={28} />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Foundations
                            </h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                Core health concepts and principles
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="p-8 rounded-2xl bg-white/70 dark:bg-white/5 
              backdrop-blur-md border border-gray-200 dark:border-white/10
              shadow-md hover:shadow-xl hover:-translate-y-2
              transition-all duration-300 text-left">
                            <Pill className="text-teal-500 mb-6" size={28} />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Medicines & Devices
                            </h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                Learn about treatments and tools
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="p-8 rounded-2xl bg-white/70 dark:bg-white/5 
              backdrop-blur-md border border-gray-200 dark:border-white/10
              shadow-md hover:shadow-xl hover:-translate-y-2
              transition-all duration-300 text-left">
                            <GraduationCap className="text-teal-500 mb-6" size={28} />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Learning Hub
                            </h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                Courses, books, and resources
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="p-8 rounded-2xl bg-white/70 dark:bg-white/5 
              backdrop-blur-md border border-gray-200 dark:border-white/10
              shadow-md hover:shadow-xl hover:-translate-y-2
              transition-all duration-300 text-left">
                            <BookOpen className="text-teal-500 mb-6" size={28} />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                About
                            </h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                Our mission and journey
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* ================= FEATURED ARTICLES ================= */}
            <section className="py-24">
                <div className="max-w-6xl mx-auto px-6 text-center">

                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                        Featured Articles
                    </h2>

                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        Explore our most popular and impactful health education content
                    </p>

                    <div className="mt-16 text-gray-600 dark:text-gray-400 text-lg">
                        No featured articles available yet.
                    </div>

                </div>
            </section>

            {/* ================= STAY INFORMED ================= */}
            <section className="pb-28">
                <div className="max-w-5xl mx-auto px-6">

                    <div className="rounded-3xl 
      bg-white/70 dark:bg-white/5 
      backdrop-blur-md 
      border border-gray-200 dark:border-white/10
      shadow-lg p-12 text-center">

                        {/* Icon */}
                        <div className="flex justify-center mb-6">
                            <div className="p-4 rounded-full bg-teal-100 dark:bg-teal-900/40">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-teal-600 dark:text-teal-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M16 12H8m8 0l-4-4m4 4l-4 4"
                                    />
                                </svg>
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Stay Informed
                        </h2>

                        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Subscribe to our newsletter for the latest health education insights, articles, and resources.
                        </p>

                        {/* Form */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">

                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full sm:w-96 px-5 py-3 rounded-xl 
            border border-gray-300 dark:border-gray-600
            bg-white dark:bg-gray-900
            text-gray-800 dark:text-white
            focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />

                            <button
                                className="px-6 py-3 rounded-xl font-medium text-white 
            bg-teal-600 hover:bg-teal-700
            transition-all duration-200 shadow-md">
                                Subscribe
                            </button>

                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};



export default Foundations;
