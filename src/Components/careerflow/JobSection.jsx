import { motion } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Bookmark,
  ArrowRight,
  Briefcase,
  Building2,
} from "lucide-react";

const JOBS = [
  {
    title: "Sotuv operatori",
    company: "O‘zbekiston davlat jahon tillari universiteti",
    location: "Toshkent, Uchtepa tumani",
    salary: "1,500,000 so‘m +",
    tags: ["Ofis", "To‘liq bandlik", "Tajribasiz"],
    blurb: "Sotuv operatori. Kompaniya: O‘zbekiston davlat jahon tillari universiteti. Vakansiyalar soni: 4…",
    dateRange: "14.04.2026 - 30.04.2026",
    logo: "https://picsum.photos/seed/epam/120/120",
  },
  {
    title: "HR menejer",
    company: "DIL-RIZO GARANT xususiy korxona",
    location: "Yuqori Xo‘ja Soat 1-tor ko‘chasi",
    salary: "3,814,000 so‘m +",
    tags: ["Ofis", "To‘liq bandlik", "Tajribasiz"],
    blurb: "Yoshi: 18 yoshdan 25 yoshgacha; Ma’lumoti: Oliy yoki o‘rta maxsus; Til: o‘zbek tili…",
    dateRange: "14.04.2026 - 30.04.2026",
    logo: "https://picsum.photos/seed/payme/120/120",
  },
  {
    title: "MENEJER (Niyozbosh filiali)",
    company: "AL-AZIZ ACADEMY nodavlat ta’lim muassasasi",
    location: "Yangiyo‘l tumani, Niyozbosh",
    salary: "4,500,000 so‘m +",
    tags: ["Ofis", "To‘liq bandlik", "1 yilgacha"],
    blurb: "Talablar: menejer (Niyozbosh filiali). Asosiy talablar: erkak nomzod; ingliz va rus tillari…",
    dateRange: "14.04.2026 - 14.05.2026",
    logo: "https://picsum.photos/seed/beeline/120/120",
  },
  {
    title: "Frontend Developer (React)",
    company: "Payme",
    location: "Toshkent",
    salary: "5,000,000 so‘m +",
    tags: ["Remote", "To‘liq bandlik", "Middle"],
    blurb: "React + Tailwind bilan UI. API bilan ishlash, komponentlar arxitekturasi va jamoa bilan hamkorlik.",
    dateRange: "14.04.2026 - 30.04.2026",
    logo: "https://picsum.photos/seed/ucell/120/120",
  },
];

export default function JobSection() {
  return (
    <section id="vacancies" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 md:mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
              Eng so‘nggi vakansiyalar
            </h2>
            <p className="text-gray-500 max-w-md">
              Eng yaxshi kompaniyalardan eng so‘nggi ish o‘rinlari. Hoziroq ariza yuboring!
            </p>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 text-accent font-extrabold hover:gap-3 transition-all self-start sm:self-auto"
          >
            Barchasini ko‘rish <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {JOBS.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.08 }}
              className="group bg-white rounded-3xl border border-gray-100 hover:border-brand/20 hover:shadow-[0_18px_50px_-22px_rgba(15,23,42,0.25)] transition-all cursor-pointer overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 px-3 py-1 text-xs font-extrabold">
                      Yangi
                    </span>
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      className="p-2 rounded-xl text-gray-300 hover:text-brand hover:bg-gray-50 transition-colors"
                      aria-label="Saqlash"
                    >
                      <Bookmark className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-lg md:text-xl font-extrabold tracking-tight text-gray-900 line-clamp-1">
                    {job.title}
                  </h3>
                  <div className="mt-3 text-emerald-600 text-lg font-extrabold tabular-nums">
                    {job.salary}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-gray-50 text-gray-600 text-[11px] font-extrabold rounded-lg border border-gray-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm text-gray-500 leading-relaxed line-clamp-2">
                  {job.blurb}
                </p>

                <div className="mt-5 pt-5 border-t border-gray-100 space-y-2.5">
                  <div className="flex items-start gap-2 text-sm text-gray-700">
                    <Building2 className="w-4 h-4 mt-0.5 text-gray-400 shrink-0" />
                    <span className="font-extrabold text-gray-800 line-clamp-1">
                      {job.company}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mt-0.5 text-gray-400 shrink-0" />
                    <span className="line-clamp-1">{job.location}</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="inline-flex items-center justify-center w-4 h-4 mt-0.5 shrink-0">
                      <Briefcase className="w-4 h-4 text-gray-400" />
                    </span>
                    <span className="line-clamp-1">0</span>
                    <span className="text-gray-300">•</span>
                    <CalendarDays className="w-4 h-4 mt-0.5 text-gray-400 shrink-0" />
                    <span className="tabular-nums">{job.dateRange}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

