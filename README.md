# ⚖️ D'Avila & Associados — Landing Page Jurídica Premium

Uma landing page de alta conversão, performance e sofisticação desenvolvida para um escritório boutique de advocacia corporativa. O projeto foi projetado com uma estética premium (dark mode nativo, detalhes em dourado e tipografia fluida) e otimizado com foco rigoroso em engenharia de software voltada para o usuário final.

---

## 📱 Diferenciais Técnicos & Mobile-First

Este projeto não é apenas um layout bonito; ele foi construído pensando nas melhores práticas de desenvolvimento moderno:

* **Responsividade Cirúrgica:** Totalmente adaptado para dispositivos móveis, desde telas extremamente compactas (como o iPhone SE de 320px de largura) até monitores ultrawide. Elementos como botões que se empilham em telas menores, quebras de texto de segurança (`break-all`) para e-mails longos e grids flexíveis garantem um layout inquebrável.
* **Arquitetura Modular (Clean Code):** O projeto foi completamente componentizado, aplicando o princípio de responsabilidade única. Dados textuais estáticos foram isolados em uma camada de dados dedicada (`src/data/`), separando o conteúdo da lógica visual das seções.
* **Prevenção de Layout Shift (CLS):** Uso de propriedades como `shrink-0` em ícones dinâmicos para evitar oscilações visuais durante o carregamento ou renderização em telas menores.
* **Estética Premium Estilizada:** Efeitos visuais avançados como gradientes de luz de fundo (`radial-gradient`), malhas de pontos sutis via CSS puro e animações de brilho dourado (`gold-shine`) que enriquecem a experiência do usuário sem comprometer a performance.

---

## 🛠️ Tecnologias Utilizadas

* **Framework:** [Next.js](https://nextjs.org/) (App Router)
* **Biblioteca Visual:** [React](https://reactjs.org/)
* **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) (Uso nativo de variáveis CSS de nova geração e `@theme inline`)
* **Ícones:** [Lucide React](https://lucide.dev/)
* **Componentes Core:** Componentes customizados e otimizados (`PremiumCard`, `AnimatedText`, `FadeSection`)

---

## 📂 Estrutura do Projeto

A organização de pastas segue os padrões de escalabilidade e fácil manutenção:

```text
src/
├── data/
│   └── landing-data.ts           # Centralização de textos, métricas e frentes de atuação
├── components/
│   ├── ui/
│   │   └── section-title.tsx     # Componente atômico para títulos de seção padronizados
│   └── sections/                 # Seções modulares da página
│       ├── hero.tsx
│       ├── areas.tsx
│       ├── features-methodology.tsx
│       └── contact.tsx
└── app/
    └── page.tsx                  # Ponto de entrada limpo e declarativo da aplicação
