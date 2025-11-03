import React from "react";

type Feature = {
  icon: string;
  title: string;
  description: string;
};

const featureData: Feature[] = [
  {
    icon: "💸",
    title: "Sem dinheiro (opcional)",
    description: "Troque sem custos financeiros",
  },
  {
    icon: "🤝",
    title: "Match inteligente",
    description: "Sugerimos trocas compatíveis",
  },
  {
    icon: "🔒",
    title: "Segurança",
    description: "Intermediação e verificação de itens",
  },
  {
    icon: "🌱",
    title: "Sustentabilidade",
    description: "Economia circular na prática",
  },
];

export default function HeroFeature() {
  return (
    <div className="max-w-[1060px] w-full mx-auto px-4 sm:px-8 xl:px-0">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        {featureData.map((item, idx) => (
          <div className="flex items-center gap-4" key={idx}>
            <span aria-hidden className="text-3xl leading-none">{item.icon}</span>
            <div>
              <h3 className="font-medium text-lg text-dark">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
