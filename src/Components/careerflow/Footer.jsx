import { Facebook, Twitter, Instagram, Linkedin, Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pt-16 md:pt-24 pb-10 md:pb-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="grid md:grid-cols-4 gap-10 md:gap-12 mb-14 md:mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center shadow-sm">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg md:text-xl font-extrabold font-display tracking-tight">
                CareerFlow
              </span>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-7 md:mb-8">
              O‘zbekistonda karyera imkoniyatlari uchun platforma: vakansiyalar, freelance va AI rezyume.
            </p>
            <div className="flex gap-3 md:gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-brand hover:border-brand transition-all"
                  aria-label="Social link"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-extrabold mb-5 md:mb-6">Platforma</h4>
            <ul className="space-y-3 md:space-y-4 text-sm text-gray-500 font-semibold">
              <li>
                <a href="#vacancies" className="hover:text-brand transition-colors">
                  Vakansiyalar
                </a>
              </li>
              <li>
                <a href="#freelance" className="hover:text-brand transition-colors">
                  Freelance
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-brand transition-colors">
                  Jarayon
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-brand transition-colors">
                  Imkoniyatlar
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold mb-5 md:mb-6">Resurslar</h4>
            <ul className="space-y-3 md:space-y-4 text-sm text-gray-500 font-semibold">
              <li>
                <a href="#" className="hover:text-brand transition-colors">
                  AI Resume Builder
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand transition-colors">
                  Career Advice
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand transition-colors">
                  Success Stories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand transition-colors">
                  Help Center
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 md:pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-5 md:gap-6">
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} CareerFlow. All rights reserved.</p>
          <div className="flex gap-6 md:gap-8 text-sm text-gray-400 font-semibold">
            <a href="#" className="hover:text-brand transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-brand transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-brand transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

