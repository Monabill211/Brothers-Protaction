import Navbar from "./navbar";
import HeroPage from "./HeroPage";
import About from "./about";
import Reviews from "./rivews";
import Booking from "./Booking";
import ClientSection from "./clintrivews";

import Footer from "./Footer";
import BeforeAfterSlider from "./beforaftar";
import ComparisonTable from "./tible";
import CarFilmScroll from "./carscroll";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroPage />
        <About />
        <CarFilmScroll lang="ar" model="/car.glb" reverse={false} />
        <BeforeAfterSlider />
        <ComparisonTable />
        <Booking />
        <Reviews />
        <ClientSection />
      </main>
      <Footer />
    </>
  );
}
