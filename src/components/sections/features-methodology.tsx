import { SectionTitle } from "@/components/ui/section-title";
import { differentiators, steps } from "@/data/landing-data";

export function FeaturesMethodologySection() {
  return (
    <section className="border-y border-white/5 bg-white/[0.01]">
      <div className="mx-auto grid max-w-7xl gap-10 sm:gap-12 px-4 py-16 sm:py-24 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Diferenciais */}
        <div>
          <SectionTitle
            eyebrow="Diferenciais Métrica"
            title="Por que Líderes Escolhem Nosso Escritório"
            description="A comunicação é pensada para parecer executiva, clara e sofisticada, sem excesso de ruído visual."
          />

          <div className="mt-8 space-y-3">
            {differentiators.map((item, index) => (
              <div
                key={item}
                className="flex items-start sm:items-center gap-3 rounded-xl border border-white/5 bg-white/[0.01] p-4"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c7a45f] mt-2 sm:mt-0" />
                <p className="text-xs sm:text-sm leading-relaxed text-white/65">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Metodologia */}
        <div className="rounded-2xl sm:rounded-[2rem] border border-white/5 bg-[#0e1524] p-5 sm:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#c7a45f]">Metodologia de Atuação</p>
          <h3 className="mt-2 text-lg sm:text-xl font-medium text-white">Como Conduzimos Sua Demanda</h3>

          <div className="mt-6 space-y-3">
            {steps.map((step, index) => (
              <div key={step} className="flex items-start gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#c7a45f]/10 font-mono text-xs font-bold text-[#c7a45f]">
                  0{index + 1}
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-white/62">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}