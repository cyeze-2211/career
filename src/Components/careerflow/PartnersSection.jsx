const PARTNERS = ["Beeline", "Payme", "EPAM", "Ucell", "Korzinka", "HamkorBank", "Mobiuz", "Uztelecom"];

export default function PartnersSection() {
  return (
    <section className="py-14 md:py-20 border-y border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <p className="text-center text-[11px] font-extrabold text-gray-400 uppercase tracking-widest mb-10 md:mb-12">
          Bizga ishonadigan kompaniyalar
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 md:gap-x-16 gap-y-8 opacity-50 grayscale hover:grayscale-0 hover:opacity-80 transition-all">
          {PARTNERS.map((partner) => (
            <div
              key={partner}
              className="text-xl md:text-2xl font-display font-extrabold tracking-tighter text-gray-700"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

