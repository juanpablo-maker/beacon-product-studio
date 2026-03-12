import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Contacto | Beacon Product Studio",
  description:
    "Cuéntanos tu proyecto. Te respondemos en 24–48 horas laborables.",
};

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
