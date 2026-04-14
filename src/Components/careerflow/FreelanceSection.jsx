import { motion } from "framer-motion";
import { ArrowRight, Building2, GraduationCap, Eye, ArrowUpRight } from "lucide-react";

const FREELANCERS = [
  {
    name: "Orinbasarova Kaljan",
    role: "Kimyo",
    university: "Nukus davlat pedagogika instituti",
    level: "Bakalavr · 3-kurs",
    note: "300000 mln kem bolmasin",
    expectedSalary: "5,000,000 - 15,000,000 UZS",
    views: 0,
    date: "14.04.2026",
  },
  {
    name: "Karimov Jasur",
    role: "Frontend",
    university: "Toshkent axborot texnologiyalari universiteti",
    level: "Bakalavr · 4-kurs",
    note: "React/Next.js bilan ishlayman, portfolio bor",
    expectedSalary: "6,000,000 - 18,000,000 UZS",
    views: 12,
    date: "14.04.2026",
  },
  {
    name: "Madina Karimova",
    role: "UI/UX",
    university: "Toshkent arxitektura-qurilish universiteti",
    level: "Magistr · 1-kurs",
    note: "Figma, Design system, UX research",
    expectedSalary: "7,000,000 - 20,000,000 UZS",
    views: 5,
    date: "14.04.2026",
  },
];

export default function FreelanceSection() {
  return (
    <section id="freelance" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 md:mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Freelancerlar rezyumelari</h2>
            <p className="text-gray-500 max-w-md">Eng yaxshi nomzodlar rezyumelarini ko‘rib chiqing.</p>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 text-accent font-extrabold hover:gap-3 transition-all self-start sm:self-auto"
          >
            Barchasini ko‘rish <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {FREELANCERS.map((freelancer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-3xl border border-gray-100 hover:border-brand/25 hover:shadow-[0_18px_55px_-28px_rgba(15,23,42,0.25)] transition-all group overflow-hidden"
            >
              <div className="p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-base md:text-lg font-extrabold tracking-tight text-gray-900 uppercase line-clamp-1">
                      {freelancer.name}
                    </h3>
                    <p className="text-brand font-extrabold text-sm mt-1">{freelancer.role}</p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-[#eaf3ff] border border-brand/10 p-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-gray-900">
                    <Building2 className="w-4 h-4 text-brand" />
                    <span className="line-clamp-1">{freelancer.university}</span>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white border border-brand/20 px-3 py-2 text-sm font-extrabold text-brand">
                    <GraduationCap className="w-4 h-4" />
                    {freelancer.level}
                  </div>
                </div>

                <p className="mt-5 text-sm text-gray-700 line-clamp-2">{freelancer.note}</p>

                <div className="mt-8">
                  <div className="text-xs text-gray-500 mb-1.5">Kutilayotgan maosh</div>
                  <div className="text-xl md:text-2xl font-extrabold text-emerald-600 tabular-nums">
                    {freelancer.expectedSalary}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-gray-500 text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-gray-400" />
                      <span className="tabular-nums font-semibold">{freelancer.views}</span>
                    </span>
                    <span className="text-gray-300">|</span>
                    <span className="tabular-nums">{freelancer.date}</span>
                  </div>

                  <button
                    type="button"
                    className="inline-flex items-center gap-2 bg-brand text-white font-extrabold text-sm px-5 py-3 rounded-2xl hover:brightness-95 transition-all"
                  >
                    Rezyume <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

