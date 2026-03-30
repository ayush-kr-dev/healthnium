import { useState } from "react";
import { Search, ChevronDown, Pill, Stethoscope } from "lucide-react";

const Medicines = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const medicinesCategories = [
    { title: "Antibiotics", items: 0 },
    { title: "Antihistamines", items: 0 },
    { title: "Analgesics & Antipyretics", items: 0 },
    { title: "Antidiabetics", items: 0 },
  ];

  const deviceCategories = [
    { title: "Diagnostic Devices", items: 0 },
    { title: "Therapeutic Devices", items: 0 },
    { title: "Monitoring Devices", items: 0 },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
        <div className="max-w-5xl mx-auto">

          <span
            className="
              inline-block px-4 py-1 text-sm font-medium rounded-full
              bg-blue-100 text-blue-700 border border-blue-200
              dark:bg-blue-900/40 dark:text-blue-400 dark:border-blue-800
            "
          >
            Conceptual Learning
          </span>

          <h1 className="mt-8 text-5xl md:text-6xl font-bold leading-tight">
            Medicines & Medical <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Devices
            </span>
          </h1>

          <p className="mt-8 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Explore comprehensive information about various medicines and medical devices.
            Learn about their mechanisms, uses, and applications in healthcare.
          </p>

          <div className="mt-14 flex justify-center">
            <div className="relative w-full max-w-2xl">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400"
              />
              <input
                type="text"
                placeholder="Search medicines or devices..."
                className="
                  w-full pl-14 pr-6 py-4 rounded-2xl
                  bg-white dark:bg-[#0F172A]
                  border border-gray-300 dark:border-gray-800
                  text-gray-900 dark:text-white
                  placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                  transition
                "
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= MEDICINES SECTION ================= */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">

          <div className="flex items-center gap-3 mb-2">
            <Pill className="text-purple-500" size={26} />
            <h2 className="text-3xl font-bold">Medicines</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-10">
            Explore different categories of medications
          </p>

          {medicinesCategories.map((category, index) => (
            <div
              key={index}
              className="
                mb-6 rounded-2xl
                bg-white dark:bg-[#0F172A]
                border border-gray-300 dark:border-gray-800
                overflow-hidden
                transition
              "
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    {category.items} items
                  </p>
                </div>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-600 dark:text-gray-400">
                  No items available yet.
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ================= MEDICAL DEVICES SECTION ================= */}
      <section className="px-6 pb-28">
        <div className="max-w-6xl mx-auto">

          <div className="flex items-center gap-3 mb-2">
            <Stethoscope className="text-pink-500" size={26} />
            <h2 className="text-3xl font-bold">Medical Devices</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-10">
            Learn about diagnostic, therapeutic, and monitoring devices
          </p>

          {deviceCategories.map((category, index) => (
            <div
              key={index}
              className="
                mb-6 rounded-2xl
                bg-white dark:bg-[#0F172A]
                border border-gray-300 dark:border-gray-800
                overflow-hidden
                transition
              "
            >
              <button
                onClick={() => toggleAccordion(index + 100)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    {category.items} items
                  </p>
                </div>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    openIndex === index + 100 ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index + 100 && (
                <div className="px-6 pb-6 text-gray-600 dark:text-gray-400">
                  No items available yet.
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Medicines;