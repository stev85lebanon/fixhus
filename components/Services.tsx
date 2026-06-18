import Image from "next/image";
import {
  Tv,
  Sofa,
  Truck,
  Hammer,
  Trees,
  Scissors,
  Wrench,
  Trash2,
} from "lucide-react";
const services = [
  {
    key: "tvMounting",
    icon: Tv,
    image: "/images/tv-mounting.jpg",
  },
  {
    key: "furnitureAssembly",
    icon: Sofa,
    image: "/images/furniture-assembly.jpg",
  },
  {
    key: "movingAssistance",
    icon: Truck,
    image: "/images/moving-help.jpg",
  },
  {
    key: "gardenServices",
    icon: Trees,
    image: "/images/garden-services.jpg",
  },
  {
    key: "homeRepairs",
    icon: Hammer,
  },
  {
    key: "hedgeTrimming",
    icon: Scissors,
  },
  {
    key: "handymanTasks",
    icon: Wrench,
  },
  {
    key: "wasteRemoval",
    icon: Trash2,
  },
];
type ServicesProps = {
  translations: {
    title: string;
    tvMounting: string;
    furnitureAssembly: string;
    movingAssistance: string;
    gardenServices: string;
    homeRepairs: string;
    hedgeTrimming: string;
    handymanTasks: string;
    wasteRemoval: string;
  };
};

export default function Services({ translations }: ServicesProps) {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          {translations.title}
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.key}
                className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                {service.image && (
                  <Image
                    src={service.image}
                    alt={translations[service.key as keyof typeof translations]}
                    width={500}
                    height={300}
                    className="w-full aspect-[16/10] object-cover"
                  />
                )}

                <div className="p-6">
                  <Icon className="w-10 h-10 text-[#4CAF50] mb-4" />

                  <h3 className="font-semibold text-lg">
                    {translations[service.key as keyof typeof translations]}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
