"use client";

import { useState } from "react";
type QuoteFormProps = {
  translations: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    phone: string;
    service: string;
    description: string;
    submit: string;
  };

  services: {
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
export default function QuoteForm({ translations, services }: QuoteFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    description: "",
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(formData);

    alert("Quote request submitted!");
  };
  return (
    <section id="quote" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          {translations.title}
        </h2>

        <p className="text-center text-gray-600 mb-12">
          {translations.subtitle}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            placeholder={translations.name}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border rounded-xl p-4"
          />

          <input
            type="email"
            placeholder={translations.email}
            className="w-full border rounded-xl p-4"
          />

          <input
            type="tel"
            placeholder={translations.phone}
            className="w-full border rounded-xl p-4"
          />

          <select className="w-full border rounded-xl p-4" defaultValue="">
            <option value="" disabled>
              {translations.service}
            </option>
            <option value="tv-mounting">{services.tvMounting}</option>

            <option value="furniture-assembly">
              {services.furnitureAssembly}
            </option>

            <option value="moving-assistance">
              {services.movingAssistance}
            </option>

            <option value="garden-services">{services.gardenServices}</option>

            <option value="home-repairs">{services.homeRepairs}</option>

            <option value="hedge-trimming">{services.hedgeTrimming}</option>

            <option value="handyman-tasks">{services.handymanTasks}</option>

            <option value="waste-removal">{services.wasteRemoval}</option>
          </select>

          <textarea
            rows={5}
            placeholder={translations.description}
            className="w-full border rounded-xl p-4"
          />

          <button
            type="submit"
            className="w-full bg-[#4CAF50] text-white py-4 rounded-xl font-semibold"
          >
            {translations.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
