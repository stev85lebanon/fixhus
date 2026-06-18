type TestimonialsProps = {
  translations: {
    title: string;

    customer1Name: string;
    customer1Text: string;

    customer2Name: string;
    customer2Text: string;

    customer3Name: string;
    customer3Text: string;
  };
};
export default function Testimonials({ translations }: TestimonialsProps) {
  const testimonials = [
    {
      name: translations.customer1Name,
      text: translations.customer1Text,
    },
    {
      name: translations.customer2Name,
      text: translations.customer2Text,
    },
    {
      name: translations.customer3Name,
      text: translations.customer3Text,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          {translations.title}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-gray-50 p-6 rounded-xl">
              <p className="text-gray-600 mb-4">{testimonial.text}</p>

              <h3 className="font-semibold">{testimonial.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
