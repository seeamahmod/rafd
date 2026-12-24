import { FaqSection } from "../sections/FaqSection";
import { Hero } from "../sections/Hero";
import { PlansSection } from "../sections/PlansSection";
import { Products } from "../sections/Products";
import { ShariaSection } from "../sections/ShariaSection";
import { StorySection } from "../sections/StorySection";
import { ZakatSection } from "../sections/ZakatSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <ZakatSection />
      <StorySection />
      <PlansSection />
      <ShariaSection />
      <FaqSection />
    </>
  );
}
