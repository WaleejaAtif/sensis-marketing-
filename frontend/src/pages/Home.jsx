import Hero from "../components/home/Hero";
import IntroSection from "../components/home/IntroSection";
import ServicesPreview from "../components/home/ServicesPreview";
import VisionMission from "../components/home/VisionMission";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ClientsSection from "../components/home/ClientsSection";
import ContactCTA from "../components/home/ContactCTA";

const Home = () => {
  return (
    <>
      <Hero />
      <IntroSection />
      <ServicesPreview />
      <VisionMission />
      <WhyChooseUs />
      <ClientsSection />
      <ContactCTA />
    </>
  );
};

export default Home;