import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import HowItWorks from "@/components/HowItWorks";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { buildFaqJsonLd, buildHowToJsonLd, buildLocalBusinessJsonLd, buildWebsiteJsonLd } from "@/lib/schema";
import { steps } from "@/lib/content";

export default function HomePage() {
  return (
    <main id="main">
      <JsonLd data={[buildLocalBusinessJsonLd(), buildWebsiteJsonLd(), buildFaqJsonLd(), buildHowToJsonLd(steps)]} />
      <Hero />
      <TrustStrip />
      <Services />
      <WhyUs />
      <HowItWorks />
      <Projects />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
  );
}
