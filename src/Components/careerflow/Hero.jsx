import { motion } from "framer-motion";
import { Briefcase, Search, User } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-brand pt-24 md:pt-28 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-[2.4rem] sm:text-5xl md:text-6xl font-extrabold leading-[1.06] tracking-tight mb-6 text-white">
              Kelajak karyerangizni{" "}
              <span className="underline decoration-white/35 underline-offset-8">
                hozir
              </span>
              dan boshlang.
            </h1>
            <p className="text-base md:text-xl text-white/85 mb-8 max-w-xl leading-relaxed">
              O‘zbekistondagi zamonaviy karyera platformasi: vakansiyalar, freelance
              loyihalar va AI yordamida professional rezyume.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4 mb-8">
              <div className="flex items-center gap-3 px-5 py-4 bg-white/10 rounded-2xl border border-white/15">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Briefcase className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <div className="text-lg font-extrabold leading-none text-white">2,000+</div>
                  <div className="text-[11px] text-white/70 uppercase tracking-wider font-semibold mt-1">
                    Vakansiyalar
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 px-5 py-4 bg-white/10 rounded-2xl border border-white/15">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <User className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <div className="text-lg font-extrabold leading-none text-white">7,500+</div>
                  <div className="text-[11px] text-white/70 uppercase tracking-wider font-semibold mt-1">
                    Freelancerlar
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4">
              <div className="relative flex-1 max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Kasb, kompaniya yoki skill qidiring..."
                  className="w-full pl-12 pr-4 py-4 bg-white border border-white/40 rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white transition-all shadow-sm"
                />
              </div>
              <button
                type="button"
                className="px-8 py-4 bg-white text-brand font-extrabold rounded-2xl hover:brightness-95 transition-all shadow-lg shadow-black/10"
              >
                Qidirish
              </button>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            <div className="relative z-10 rounded-[2.25rem] overflow-hidden shadow-2xl border border-white/20 bg-white">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1400"
                alt="Career platform"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>

            <motion.div
              className="hidden sm:block absolute -right-5 md:-right-6 top-1/4 bg-white p-4 rounded-2xl shadow-xl z-20 border border-gray-50"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand/10 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-brand rounded-full animate-pulse" />
                </div>
                <div>
                  <div className="text-sm font-bold">Yangi vakansiya</div>
                  <div className="text-[10px] text-gray-500">
                    Frontend Developer — Remote
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

