import { useEffect, useState } from "react";
import { Briefcase, ChevronDown, Globe } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div
          className={[
            "rounded-full transition-all duration-300",
            isScrolled
              ? "bg-white border border-gray-200 shadow-sm"
              : "bg-transparent border border-transparent",
          ].join(" ")}
        >
          <div
            className={[
              "px-4 md:px-6 flex items-center justify-between transition-all duration-300",
              isScrolled ? "h-14 md:h-16" : "h-16 md:h-[76px]",
            ].join(" ")}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center shadow-sm">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span
                className={[
                  "text-base md:text-lg font-extrabold font-display tracking-tight transition-colors",
                  isScrolled ? "text-gray-900" : "text-white",
                ].join(" ")}
              >
                Career Edu
              </span>
            </div>

            <div
              className={[
                "hidden md:flex items-center gap-8 text-sm font-semibold transition-colors",
                isScrolled ? "text-gray-600" : "text-white/90",
              ].join(" ")}
            >
              <a
                href="#vacancies"
                className={isScrolled ? "hover:text-brand transition-colors" : "hover:text-white transition-colors"}
              >
                Vakansiyalar
              </a>
              <a
                href="#freelance"
                className={isScrolled ? "hover:text-brand transition-colors" : "hover:text-white transition-colors"}
              >
                Frilanserlar
              </a>
              <a
                href="#process"
                className={isScrolled ? "hover:text-brand transition-colors" : "hover:text-white transition-colors"}
              >
                Amaliyot
              </a>
              <a
                href="#about"
                className={isScrolled ? "hover:text-brand transition-colors" : "hover:text-white transition-colors"}
              >
                Platforma haqida
              </a>
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <button
                type="button"
                className={[
                  "hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-full border transition-colors",
                  isScrolled
                    ? "bg-gray-50 border-gray-200 text-gray-700 hover:bg-white"
                    : "bg-white/10 border-white/20 text-white hover:bg-white/15",
                ].join(" ")}
                aria-label="Tilni tanlash"
              >
                <Globe className={["w-4 h-4", isScrolled ? "text-gray-500" : "text-white/80"].join(" ")} />
                <span className="text-sm font-extrabold">UZ</span>
                <ChevronDown className={["w-4 h-4", isScrolled ? "text-gray-400" : "text-white/70"].join(" ")} />
              </button>

              <button
                type="button"
                className={[
                  "inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors sm:hidden",
                  isScrolled
                    ? "border-gray-200 text-gray-500 hover:text-brand hover:border-brand/30 hover:bg-white"
                    : "border-white/25 text-white hover:bg-white/10",
                ].join(" ")}
                aria-label="Til"
              >
                <Globe className="w-5 h-5" />
              </button>

              <button
                type="button"
                className={[
                  "px-4 md:px-5 py-2.5 text-sm font-extrabold rounded-full transition-all",
                  isScrolled
                    ? "text-white bg-brand hover:brightness-95 shadow-sm"
                    : "text-brand bg-white hover:brightness-95 shadow-sm shadow-black/10",
                ].join(" ")}
              >
                Kirish
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

