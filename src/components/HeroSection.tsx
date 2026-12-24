import { motion } from "framer-motion";
import heroImage from "@/assets/hero-interior.webp";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative mt-14 md:mt-[90px] min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-90px)] flex items-center overflow-hidden bg-[#45382F]"
    >
      {/* Background Image */}
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-black/25" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#211913]/75 via-[#211913]/45 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

      {/* Hero Content */}
      <div className="relative z-10 w-full section-padding pt-20 pb-36 md:pt-24 md:pb-40">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-7"
        >
          <p className="text-[10px] md:text-xs font-medium uppercase tracking-[0.19em] text-white/90">
            THE ARTIST INTERIORS
            <span className="mx-3 text-white/60">/</span>
            INTERIOR DESIGN STUDIO
          </p>

          <div className="mt-5 w-full max-w-[470px] h-px bg-white/35" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="font-display font-light text-white tracking-[-0.035em] leading-[0.98] text-[43px] sm:text-5xl md:text-7xl lg:text-[82px] xl:text-[90px] max-w-[1000px] mb-7"
        >
          Spaces Designed
          <br />
          Around the Art of Living.
        </motion.h1>

        {/* Supporting Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-body text-sm sm:text-base md:text-xl text-white/90 leading-relaxed max-w-[550px] mb-9"
        >
          Thoughtfully designed residential interiors,
          <br className="hidden sm:block" />
          from concept to considered execution.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start"
        >
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center min-h-[54px] px-8 md:px-9 bg-[#98704F] hover:bg-[#805D40] text-white text-[11px] md:text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300"
          >
            Explore Projects
          </a>

          <a
            href="#contact-footer"
            className="inline-flex items-center justify-center min-h-[54px] px-8 md:px-9 border border-white/85 text-white text-[11px] md:text-xs font-semibold uppercase tracking-[0.16em] hover:bg-white hover:text-[#3B3028] transition-all duration-300"
          >
            Start a Project
          </a>
        </motion.div>
      </div>

      {/* Bottom Information Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 1 }}
        className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/25 px-6 md:px-12 lg:px-20 xl:px-32 py-5 md:py-6"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] sm:text-[10px] md:text-xs font-medium uppercase tracking-[0.13em] text-white/90">
          <span>Mumbai, India</span>
          <span className="text-white/60">·</span>
          <span>Design & Execution</span>
          <span className="text-white/60">·</span>
          <span>Remote Design Consultancy</span>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
