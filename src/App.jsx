import Hero from "./sections/Hero.jsx";
import ShowcaseSection from "./sections/ShowcaseSection.jsx";
import Navbar from "./components/Navbar.jsx";
import LogoSection from "./sections/LogoSection.jsx";
import FeatureCard from "./sections/FeatureCard.jsx";
import ExperienceSection from "./sections/ExperienceSection.jsx";
import TechStack from "./sections/TechStack.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";
import Testimonials from "./sections/Testimonials.jsx";

const App = () => {
    return (
     <>
     <Navbar />
     <Hero />
     <ShowcaseSection />
     <LogoSection />
      <FeatureCard />
       <TechStack />
       <Testimonials />
       <Contact />
       <Footer />


     </>
    )
}
export default App
