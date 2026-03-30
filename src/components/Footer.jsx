import { Heart, Facebook, Linkedin, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="
      bg-gray-100 dark:bg-[#0B1218]
      border-t border-gray-200 dark:border-gray-800
      transition-colors duration-300
    ">
      <div className="max-w-7xl mx-auto px-6 py-20">

        {/* Top Grid */}
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <Heart className="text-teal-500" size={22} />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                HealthEdu
              </h3>
            </div>

            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              Empowering health education through accessible,
              evidence-based content.
            </p>

            <div className="flex gap-4 mt-6 text-gray-500 dark:text-gray-400">
              <Facebook className="hover:text-teal-500 cursor-pointer transition" size={20} />
              <Linkedin className="hover:text-teal-500 cursor-pointer transition" size={20} />
              <Instagram className="hover:text-teal-500 cursor-pointer transition" size={20} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              {["Foundations", "Medicines & Devices", "Learning Hub", "About"].map((item) => (
                <li key={item} className="hover:text-teal-500 cursor-pointer transition">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-gray-600 dark:text-gray-400">
              <p>info@healthed u.com</p>
              <p>+1 (234) 567-890</p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Newsletter
            </h4>

            <p className="text-gray-600 dark:text-gray-400">
              Stay updated with the latest health education content.
            </p>

            <div className="mt-5 flex">
              <input
                type="email"
                placeholder="Your email"
                className="
                  flex-1 px-4 py-3 rounded-l-xl
                  bg-white dark:bg-[#111827]
                  border border-gray-300 dark:border-gray-700
                  text-gray-800 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-teal-500
                "
              />
              <button
                className="
                  px-4 rounded-r-xl
                  bg-teal-600 hover:bg-teal-700
                  text-white transition
                  flex items-center justify-center
                "
              >
                <Mail size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">

          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
            This website may contain affiliate links. We may earn a commission from qualifying purchases.
          </p>

          <p className="mt-3 text-sm text-gray-500 dark:text-gray-500">
            © 2025. All right reserve
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
