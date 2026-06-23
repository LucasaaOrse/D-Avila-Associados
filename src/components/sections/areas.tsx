import { PremiumCard } from "@/components/premium-card";
import { SectionTitle } from "@/components/ui/section-title";
import { areas } from "@/data/landing-data";

export function AreasSection() {
  return (
    <section id="areas" className="mx-auto max-w-7xl px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Frentes de Especialidade"
        title="Solidez Jurídica para Garantir sua Tranquilidade"
        description="Estrutura pensada para leitura rápida, boa hierarquia visual e navegação confortável em qualquer tela."
      />

      <div className="mt-10 sm:mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {areas.map((area, index) => (
          <PremiumCard key={area.title}>
            <div className="flex h-full min-h-[160px] sm:min-h-[180px] flex-col justify-between p-1">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c7a45f]/80">
                  Área {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-base sm:text-lg font-semibold text-white">{area.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/60">{area.description}</p>
              </div>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-[#c7a45f]/40 via-white/10 to-transparent" />
            </div>
          </PremiumCard>
        ))}
      </div>
    </section>
  );
}