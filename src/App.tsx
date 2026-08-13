import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Highlights } from "./components/Highlights";
import { Story } from "./components/Story";
import { WhyUs } from "./components/WhyUs";
import { Spaces } from "./components/Spaces";
import { SignatureWedding } from "./components/SignatureWedding";
import { Gallery } from "./components/Gallery";
import { CinematicVideo } from "./components/CinematicVideo";
import { Events } from "./components/Events";
import { WeddingExperience } from "./components/WeddingExperience";
import { Catering } from "./components/Catering";
import { Amenities } from "./components/Amenities";
import { Planner } from "./components/Planner";
import { Testimonials } from "./components/Testimonials";
import { InstagramFeed } from "./components/InstagramFeed";
import { Location } from "./components/Location";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";
import { MobileStickyCTA } from "./components/MobileStickyCTA";

export default function App() {
  return (
    <div className="grain-overlay min-h-screen overflow-x-hidden bg-ivory pb-16 lg:pb-0">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Story />
        <WhyUs />
        <Spaces />
        <SignatureWedding />
        <Gallery />
        <CinematicVideo />
        <Events />
        <WeddingExperience />
        <Catering />
        <Amenities />
        <Planner />
        <Testimonials />
        <InstagramFeed />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
