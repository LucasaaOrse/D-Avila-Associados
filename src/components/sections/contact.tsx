import { ArrowRight, Mail, PhoneCall, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contato" className="mx-auto max-w-7xl px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
      <div className="grid gap-8 rounded-3xl sm:rounded-[2.5rem] border border-white/5 bg-gradient-to-br from-[#0e1524] to-[#0b1220] p-6 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#c7a45f]">Iniciar Atendimento</p>
          <h2 className="mt-3 text-2xl font-normal tracking-tight text-white sm:text-4xl">
            Agende uma Reunião Estratégica
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-white/60 sm:text-base">
            Analisaremos seu caso sob estrito sigilo. Escolha o canal de preferência ou envie um e-mail para nossa
            equipe de triagem sênior.
          </p>
        </div>

        <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 sm:p-6 backdrop-blur-sm">
          <div className="space-y-4 text-xs sm:text-sm text-white/70">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-[#c7a45f]" />
              <span className="break-all sm:break-normal">banca@davilaassociados.com.br</span>
            </div>
            <div className="flex items-center gap-3">
              <PhoneCall className="h-4 w-4 shrink-0 text-[#c7a45f]" />
              <span>+55 (11) 3000-0000</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-[#c7a45f]" />
              <span className="line-clamp-2 sm:line-clamp-none">Av. Faria Lima, São Paulo • Presencial ou Online</span>
            </div>
          </div>

          <a
            href="mailto:banca@davilaassociados.com.br"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c7a45f] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#10131a] transition duration-300 hover:scale-[1.01] hover:bg-[#d8b570]"
          >
            Falar com um Especialista
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}