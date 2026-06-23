import { ArrowRight, Scale, ShieldCheck, FileText, Gavel, BadgeCheck, PhoneCall } from "lucide-react";
import { AnimatedText } from "@/components/animated-text";
import { GoldText } from "@/components/gold-text";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(199,164,95,0.12),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.03),transparent_35%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(rgba(255,255,255,0.9)_0.5px,transparent_0.5px)] [background-size:18px_18px]" />

      <div className="relative mx-auto flex min-h-[95vh] max-w-7xl flex-col px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        {/* Header */}
        <header className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-[#c7a45f]/30 bg-[#c7a45f]/10 shadow-lg shadow-black/40">
              <Scale className="h-4 w-4 sm:h-5 sm:w-5 text-[#c7a45f]" />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs font-bold tracking-[0.24em] text-[#c7a45f] uppercase">D'Avila & Associados</p>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-white/40">Advocacia Estratégica</p>
            </div>
          </div>
          <a
            href="#contato"
            className="hidden rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-medium tracking-wide text-white/90 transition duration-300 hover:border-[#c7a45f]/40 hover:bg-[#c7a45f]/5 sm:inline-flex"
          >
            Consultoria Especializada
          </a>
        </header>

        {/* Content */}
        <div className="grid flex-1 items-center gap-8 py-8 sm:gap-12 sm:py-12 lg:grid-cols-2 lg:gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#c7a45f]/20 bg-[#c7a45f]/5 px-3 py-1.5 text-[11px] sm:text-xs tracking-wide text-[#f3dfb0]">
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#c7a45f]" />
              <span className="truncate">Excelência Jurídica e Absoluto Sigilo</span>
            </span>

            <AnimatedText
              text="Soluções Jurídicas Inteligentes para Cenários Complexos."
              className="mt-6 block text-3xl font-normal leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-6xl"
            />

            <p className="mt-4 sm:mt-6 max-w-xl text-sm leading-relaxed text-white/65 sm:text-lg">
              Protegemos o seu patrimônio e viabilizamos seus negócios através de uma assessoria jurídica sênior,
              preventiva e altamente resolutiva.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contato"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#c7a45f] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#10131a] shadow-lg shadow-[#c7a45f]/10 transition duration-300 hover:scale-[1.02] hover:bg-[#d8b570]"
              >
                Agendar Consulta
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#areas"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white/90 transition duration-300 hover:bg-white/10"
              >
                Áreas de Atuação
              </a>
            </div>

            {/* Metrics */}
            <div className="mt-10 sm:mt-12 grid gap-3 grid-cols-1 sm:grid-cols-3">
              {[
                { value: "+18 anos", label: "de tradição e foco corporativo" },
                { value: "94.2%", label: "de resoluções favoráveis" },
                { value: "R$ 45M+", label: "em patrimônio defendido" },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-4 backdrop-blur-sm"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <p className="text-lg sm:text-xl font-medium text-[#f3dfb0]">{item.value}</p>
                  <p className="mt-1 text-[11px] sm:text-xs leading-normal text-white/55">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Card Side */}
          <div className="w-full max-w-md lg:justify-self-end">
            <div className="rounded-3xl sm:rounded-[2.5rem] border border-white/5 bg-white/[0.01] p-2 sm:p-3 shadow-2xl shadow-black/50 backdrop-blur-md">
              <div className="rounded-2xl sm:rounded-[2rem] border border-white/5 bg-[#0e1524] p-5 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#c7a45f]">
                      <GoldText>Atendimento Privado</GoldText>
                    </p>
                    <h2 className="mt-1 text-lg sm:text-xl font-medium text-white">Prática Consultiva</h2>
                  </div>
                  <div className="rounded-xl border border-[#c7a45f]/20 bg-[#c7a45f]/5 p-2.5 shrink-0">
                    <ShieldCheck className="h-5 w-5 text-[#c7a45f]" />
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    { icon: FileText, title: "Diagnóstico Preventivo", desc: "Identificação cirúrgica de passivos e contingências potenciais." },
                    { icon: Gavel, title: "Estratégia Customizada", desc: "Construção de teses customizadas com foco em blindagem jurídica." },
                    { icon: PhoneCall, title: "Canal Corporativo Dedicado", desc: "Comunicação direta com o sócio responsável pelo seu caso." },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/5 bg-white/[0.02] p-4 transition duration-300 hover:bg-white/[0.04]"
                      style={{ animationDelay: `${idx * 0.08}s` }}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 rounded-lg bg-[#c7a45f]/10 p-2 text-[#c7a45f] shrink-0">
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{item.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-white/55">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}