import ContactHeroBanner from "@/components/contact/ContactHeroBanner";
import ContactForm from "@/components/contact/ContactForm";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function ContactPage() {
  return (
    <div id="contact-section">
      <ContactHeroBanner />
      <AnimatedSection><ContactForm /></AnimatedSection>
    </div>
  );
}