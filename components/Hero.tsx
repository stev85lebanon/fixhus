import Image from "next/image";

type HeroProps = {
  title: string;
  subtitle: string;

  quoteButton: string;
  callButton: string;

  fastResponse: string;
  transparentPricing: string;
  insuredService: string;
  professionalWork: string;
};

export default function Hero({
  title,
  subtitle,
  quoteButton,
  callButton,
  fastResponse,
  transparentPricing,
  insuredService,
  professionalWork,
}: HeroProps) {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold text-[#1E3A5F] leading-tight">
              {title}
            </h1>

            <p className="mt-8 text-xl text-gray-600">{subtitle}</p>

            <div className="mt-10 flex gap-4">
              <button className="bg-[#4CAF50] text-white px-8 py-4 rounded-xl">
                {quoteButton}
              </button>

              <button className="border px-8 py-4 rounded-xl">
                {callButton}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-600">
              <span>✓ {fastResponse}</span>
              <span>✓ {transparentPricing}</span>
              <span>✓ {insuredService}</span>
              <span>✓ {professionalWork}</span>
            </div>
          </div>

          <div className="flex justify-center">
            <Image
              src="/images/handyman-scandinavian.png"
              alt="FixHus handyman"
              width={800}
              height={600}
              className="w-full max-w-md lg:max-w-2xl h-auto rounded-3xl shadow-xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
