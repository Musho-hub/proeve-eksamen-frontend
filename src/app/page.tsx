import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import TreatmentsStrip from "@/components/home/TreatmentsStrip";
import PopularProcedures from "@/components/home/PopularProcedures";
import RecommendationsSlider from "@/components/home/RecommendationsSlider";
import TeamSection from "@/components/home/TeamSection";
import AppointmentSection from "@/components/home/AppointmentSection";

export default function Home() {
  return (
    <section>
      <div className="relative">
        {/* Decorative background images (desktop only). pointer-events-none so they never block clicks. */}
        <img src="/images/ui/deco/spa.png" alt="span" className="hidden pointer-events-none absolute -top-21 right-0 -z-10 w-2/5 lg:block" />
        <img src="/images/ui/deco/leaf.png" alt="leaf" className="hidden pointer-events-none absolute left-0 -z-10 h-120 lg:block" />

        {/* Home page sections. */}
        <Hero />
        <AboutSection />
        <TreatmentsStrip />
        <PopularProcedures />
        <RecommendationsSlider />
        <TeamSection />
        <AppointmentSection />
      </div>
    </section>
  );
}
