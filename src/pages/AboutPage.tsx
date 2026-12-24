
import Navbar from "@/components/Navbar";
import ExperienceSection from "@/components/ExperienceSection";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import AnimatedSection from "@/components/AnimatedSection";

const AboutPage = () => {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F4EEE5]">

      <SEO
        title="About the Studio | The Artist Interiors"
        description="Discover the journey, experience and design philosophy behind The Artist Interiors, founded by Aadarsh Chaubey."
        path="/about"
      />

      <Navbar />

      {/* About Page Introduction */}
      <section className="section-padding pt-32 md:pt-44 pb-12 md:pb-20">
        <div className="max-w-[1440px] mx-auto">

          <AnimatedSection>
            <div className="flex items-center gap-4 mb-7">
              <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-[#51473E]">
                About the Founder
              </p>

              <div className="w-16 h-px bg-[#987653]" />
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[88px] font-light tracking-[-0.04em] leading-[1.02] text-[#30271F] max-w-[950px]">
              A Journey of
              <br />
              <span className="italic text-[#987653]">
                Design & Growth.
              </span>
            </h1>

            <div className="mt-8 max-w-[650px]">
              <p className="text-sm md:text-base leading-[1.9] text-[#62564B]">
                Every space begins with an idea. Behind every idea is a
                journey of learning, experience and an understanding of
                how people live. Explore the professional journey behind
                The Artist Interiors and the experiences that continue
                to shape our approach to design.
              </p>
            </div>
          </AnimatedSection>

        </div>
      </section>

      {/* Professional Experience */}
      <ExperienceSection />

      <Footer />

    </main>
  );
};

export default AboutPage;
