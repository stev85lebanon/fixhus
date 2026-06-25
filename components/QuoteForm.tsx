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

    nameRequired: string;
    emailRequired: string;
    invalidEmail: string;
    serviceRequired: string;

    sending: string;
    success: string;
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

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    service: "",
  });
  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      service: "",
    };

    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = translations.nameRequired;
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = translations.emailRequired;
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = translations.invalidEmail;
      isValid = false;
    }

    if (!formData.service) {
      newErrors.service = translations.serviceRequired;
      isValid = false;
    }

    setErrors(newErrors);

    return isValid;
  };
  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();

  //   console.log(formData);

  //   alert("Quote request submitted!");
  // };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    try {
      setLoading(true);

      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess(true);

        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          description: "",
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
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
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          <input
            type="email"
            placeholder={translations.email}
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
            className="w-full border rounded-xl p-4"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
          <input
            type="tel"
            placeholder={translations.phone}
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
            className="w-full border rounded-xl p-4"
          />
          <select
            value={formData.service}
            onChange={(e) =>
              setFormData({
                ...formData,
                service: e.target.value,
              })
            }
            className="w-full border rounded-xl p-4"
          >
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
          {errors.service && (
            <p className="text-red-500 text-sm">{errors.service}</p>
          )}
          <textarea
            rows={5}
            placeholder={translations.description}
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
            className="w-full border rounded-xl p-4"
          />

          <button
            type="submit"
            className="w-full bg-[#4CAF50] text-white py-4 rounded-xl font-semibold"
          >
            {loading ? "Sending..." : translations.submit}{" "}
          </button>
          {success && (
            <p className="text-green-600 text-center">
              Quote request sent successfully!
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
