import Hero from "../home/Hero";
import TrustBar from "../home/TrustBar";
import Categories from "../home/Categories";
import FeaturedProduct from "../home/FeaturedProducts";
import CraftsMen from "../home/CraftsMen";
import Testimonials from "../home/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProduct />
      <CraftsMen />
      <Testimonials />
    </>
  );
}
