type FooterProps = {
  translations: {
    description: string;
    phone: string;
    email: string;
    location: string;
  };
};
export default function Footer({ translations }: FooterProps) {
  return (
    <footer className="bg-[#1E3A5F] text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold">
          Fix<span className="text-[#4CAF50]">Hus</span>
        </h2>

        <p className="mt-4 text-gray-400">{translations.description}</p>

        <div className="mt-8 space-y-2">
          <p>📞 {translations.phone}</p>
          <p>✉️ {translations.email}</p>
          <p>📍 {translations.location}</p>
        </div>
      </div>
    </footer>
  );
}
