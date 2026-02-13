"use client";
import { usePathname } from "next/navigation";

/**
 * Footer Component
 * Contact information and social links
 */
export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  // Hide footer on admin pages
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">WB</span>
              </div>
              <h3 className="font-bold text-lg">Workshop Hub</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Professional journalism workshops and training programs for
              aspiring and experienced journalists.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="#workshops"
                  className="hover:text-green-400 transition-colors"
                >
                  Browse Workshops
                </a>
              </li>
              <li>
                <a
                  href="#upcoming"
                  className="hover:text-green-400 transition-colors"
                >
                  Upcoming Events
                </a>
              </li>
              <li>
                <a
                  href="#resources"
                  className="hover:text-green-400 transition-colors"
                >
                  Learning Resources
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-green-400 transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <div className="text-gray-400 text-sm space-y-2">
              <p>
                Email:{" "}
                <a
                  href="mailto:info@workshophub.com"
                  className="hover:text-green-400 transition-colors"
                >
                  info@workshophub.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+1234567890"
                  className="hover:text-green-400 transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </p>
              <p>Address: 123 Journalism Lane, Media City, MC 12345</p>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex gap-4 mb-4 sm:mb-0">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
              title="Twitter"
            >
              <span className="text-sm">𝕏</span>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
              title="Facebook"
            >
              <span className="text-sm">f</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
              title="LinkedIn"
            >
              <span className="text-sm">in</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
              title="YouTube"
            >
              <span className="text-sm">▶</span>
            </a>
          </div>

          <div className="text-gray-400 text-sm">
            <p>&copy; {currentYear} Workshop Hub. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
