import { motion } from "framer-motion";
import { Send, Search, CheckCircle, Award } from "lucide-react";

const STEPS = [
  {
    icon: Send,
    title: "Ariza yuboring",
    desc: "Profilingiz orqali bir tugma bilan vakansiyalarga topshiring.",
  },
  {
    icon: Search,
    title: "Ko‘rib chiqish",
    desc: "Kompaniyalar ariza va portfoliongizni tekshiradi.",
  },
  {
    icon: CheckCircle,
    title: "Intervyu",
    desc: "Intervyuga taklif olinadi va skillaringizni ko‘rsatasiz.",
  },
  {
    icon: Award,
    title: "Ishga kiring",
    desc: "Taklif oling va professional yo‘lingizni boshlang.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Jarayon qanday ishlaydi</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Karyerangizga yo‘l oddiy va shaffof — bosqichma-bosqich.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-10 md:gap-12 relative">
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-0" />

          {STEPS.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.08 }}
              className="relative z-10 text-center"
            >
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-gray-200/50 border-4 border-surface group">
                <step.icon className="w-8 h-8 text-accent group-hover:scale-110 transition-transform" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand text-white text-xs font-extrabold rounded-full flex items-center justify-center border-4 border-surface">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-lg font-extrabold mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

