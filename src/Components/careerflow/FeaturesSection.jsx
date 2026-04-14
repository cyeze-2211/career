import { motion } from "framer-motion";
import { FileText, Zap, Users, TrendingUp } from "lucide-react";

const FEATURES = [
  {
    icon: FileText,
    title: "AI Resume Builder",
    desc: "Bir necha daqiqada professional rezyume yarating.",
  },
  {
    icon: Zap,
    title: "Quick Apply",
    desc: "Saqlangan sozlamalar bilan tezkor ariza topshiring.",
  },
  {
    icon: Users,
    title: "Community",
    desc: "Mutaxassislar bilan aloqa qiling va tajriba ulashing.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    desc: "Kurslar va skillar bo‘yicha tavsiyalar oling.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight tracking-tight">
              Muvaffaqiyat uchun kerak bo‘lgan{" "}
              <span className="text-accent">hammasi</span>.
            </h2>

            <div className="grid sm:grid-cols-2 gap-7 md:gap-8">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="group">
                  <div className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand group-hover:text-white transition-all">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="aspect-square bg-surface rounded-[3rem] overflow-hidden border border-gray-100 p-6 md:p-8">
              <div className="w-full h-full bg-white rounded-[2rem] shadow-xl shadow-gray-200/40 p-6 md:p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Zap className="w-6 h-6 text-brand" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold">AI Resume Analysis</div>
                    <div className="text-xs text-gray-400">Ma’lumotlar tahlil qilinmoqda…</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {[85, 92, 78].map((val, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-extrabold">
                        <span>{["Texnik skillar", "Tajriba", "Dizayn"][i]}</span>
                        <span>{val}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${val}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.25 + i * 0.12 }}
                          className="h-full bg-brand"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 md:mt-12 p-6 bg-brand rounded-2xl text-white">
                  <div className="text-sm font-extrabold mb-2">Pro maslahat</div>
                  <p className="text-xs opacity-85 leading-relaxed">
                    Rezyumeingiz Senior rollar talabi bilan 92% mos. Skillaringizga “System Design”
                    qo‘shishni o‘ylab ko‘ring.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

