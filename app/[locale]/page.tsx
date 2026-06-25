import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import HowItWorks from "@/components/HowItWorks";
import FloatingQuoteButton from "@/components/FloatingQuoteButton";

import en from "@/messages/en.json";
import da from "@/messages/da.json";
import de from "@/messages/de.json";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const messages = {
    en,
    da,
    de,
  };

  const t = messages[locale as keyof typeof messages] || messages.da;

  return (
    <>
      <Navbar
        locale={locale}
        services={t.navbar.services}
        howItWorks={t.navbar.howItWorks}
        whyUs={t.navbar.whyUs}
        contact={t.navbar.contact}
        quote={t.navbar.quote}
      />
      <Hero
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        quoteButton={t.hero.quoteButton}
        callButton={t.hero.callButton}
        fastResponse={t.hero.fastResponse}
        transparentPricing={t.hero.transparentPricing}
        insuredService={t.hero.insuredService}
        professionalWork={t.hero.professionalWork}
      />
      <Stats />
      <Services translations={t.services} />
      <HowItWorks translations={t.howItWorks} />
      <WhyChooseUs translations={t.whyChooseUs} />
      <Testimonials translations={t.testimonials} />
      <QuoteForm translations={t.quoteForm} services={t.services} />{" "}
      <FloatingQuoteButton />
      <Footer translations={t.footer} />
    </>
  );
}
