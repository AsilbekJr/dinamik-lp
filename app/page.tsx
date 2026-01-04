import About from "@/components/about";
import Carousel from "@/components/carousel";
import ContactForm from "@/components/contact-form";
import FaqSection from "@/components/faq";
import Features from "@/components/featurs";
import Footer from "@/components/footer";
import Navigation from "@/components/navigation";
import Testimonials from "@/components/testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Carousel />
        <About />
        <Features />
        <Testimonials />
        <FaqSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
