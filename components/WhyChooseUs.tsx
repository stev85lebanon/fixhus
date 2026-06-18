import { Clock, Shield, BadgeCheck, Wallet } from "lucide-react";
type WhyChooseUsProps = {
  translations: {
    title: string;

    fastResponse: string;
    fastResponseDescription: string;

    transparentPricing: string;
    transparentPricingDescription: string;

    insuredService: string;
    insuredServiceDescription: string;

    professionalWork: string;
    professionalWorkDescription: string;
  };
};

export default function WhyChooseUs({ translations }: WhyChooseUsProps) {
  const reasons = [
    {
      title: translations.fastResponse,
      description: translations.fastResponseDescription,
    },
    {
      title: translations.transparentPricing,
      description: translations.transparentPricingDescription,
    },
    {
      title: translations.insuredService,
      description: translations.insuredServiceDescription,
    },
    {
      title: translations.professionalWork,
      description: translations.professionalWorkDescription,
    },
  ];

  return (
    <section id="why" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          {translations.title}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-white p-6 rounded-xl shadow-sm"
            >
              <h3 className="font-semibold text-lg mb-2">{reason.title}</h3>

              <p className="text-gray-600">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
