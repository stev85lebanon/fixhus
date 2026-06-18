type HowItWorksProps = {
  translations: {
    title: string;
    step1: string;
    step1Description: string;
    step2: string;
    step2Description: string;
    step3: string;
    step3Description: string;
  };
};
export default function HowItWorks({ translations }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          {translations.title}
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="text-center">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="font-bold text-xl">{translations.step1}</h3>
            <p className="mt-2 text-gray-600">
              {translations.step1Description}
            </p>
          </div>

          <div className="text-center">
            <div className="text-6xl mb-4">📞</div>
            <h3 className="font-bold text-xl">{translations.step2}</h3>
            <p className="mt-2 text-gray-600">
              {translations.step2Description}
            </p>
          </div>

          <div className="text-center">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="font-bold text-xl">{translations.step3}</h3>
            <p className="mt-2 text-gray-600">
              {translations.step3Description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
