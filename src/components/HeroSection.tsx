
import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import type { MotionValue } from "framer-motion";

import heroInterior from "@/assets/hero-interior.webp";
import fullHome from "@/assets/project-fullhome.jpg";
import livingOne from "@/assets/project-living1.jpg";
import livingTwo from "@/assets/project-living2.jpg";
import kitchen from "@/assets/project-kitchen.jpg";

const heroSlides = [
  {
    image: heroInterior,
    alt: "Contemporary residential interior with warm neutral finishes",
    eyebrow: "THE ARTIST INTERIORS / INTERIOR DESIGN STUDIO",
    titleLine1: "Spaces Designed",
    titleLine2: "Around the Art of Living.",
    description:
      "Thoughtfully designed residential interiors, from concept to considered execution.",
  },
  {
    image: fullHome,
    alt: "Contemporary residential living space",
    eyebrow: "THOUGHTFUL SPATIAL PLANNING",
    titleLine1: "A Thoughtful Balance",
    titleLine2: "of Form & Function.",
    description:
      "Every space begins with a clear understanding of how it should look, feel and function.",
  },
  {
    image: livingOne,
    alt: "Warm contemporary living room with rich material finishes",
    eyebrow: "MATERIALS / LIGHT / DETAIL",
    titleLine1: "Interiors Defined",
    titleLine2: "by Timeless Details.",
    description:
      "A considered approach to textures, materials and lighting creates spaces with lasting character.",
  },
  {
    image: livingTwo,
    alt: "Contemporary residence with expansive windows and warm interiors",
    eyebrow: "DESIGN THAT FEELS PERSONAL",
    titleLine1: "Designed Around",
    titleLine2: "the Way You Live.",
    description:
      "Personalised interiors shaped around individual lifestyles, spatial needs and everyday experiences.",
  },
  {
    image: kitchen,
    alt: "Contemporary kitchen with warm wood cabinetry and refined finishes",
    eyebrow: "FROM CONCEPT TO EXECUTION",
    titleLine1: "From First Sketch",
    titleLine2: "to Final Detail.",
    description:
      "From conceptual development and 3D visualisation to material selection and on-site execution.",
  },
];

type HeroImageLayerProps = {
  progress: MotionValue<number>;
  image: string;
  alt: string;
  index: number;
  total: number;
};

const HeroImageLayer = ({
  progress,
  image,
  alt,
  index,
  total,
}: HeroImageLayerProps) => {
  const start = index / total;
  const end = (index + 1) / total;

  const fadeInStart = Math.max(0, start - 0.06);
  const fadeInEnd = start + 0.06;
  const fadeOutStart = end - 0.06;
  const fadeOutEnd = Math.min(1, end + 0.06);

  const opacity = useTransform(
    progress,
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
    [
      index === 0 ? 1 : 0,
      1,
      1,
      index === total - 1 ? 1 : 0,
    ]
  );

  const scale = useTransform(
    progress,
    [start, end],
    [1.09, 1]
  );

  return (
    <motion.div
      aria-label={alt}
      role="img"
      className="absolute inset-0 bg-cover bg-center will-change-[opacity,transform]"
      style={{
        opacity,
        scale,
        backgroundImage: `url("${image}")`,
      }}
    />
  );
};

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Update the accompanying text as the visitor scrolls.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextSlide = Math.min(
      heroSlides.length - 1,
      Math.floor(latest * heroSlides.length)
    );

    setActiveSlide((current) =>
      current === nextSlide ? current : nextSlide
    );
  });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative mt-14 md:mt-[90px] h-[500svh] bg-[#45382F]"
    >
      {/* Sticky Cinematic Hero Frame */}
      <div className="sticky top-14 md:top-[90px] h-[calc(100svh-3.5rem)] md:h-[calc(100svh-90px)] w-full overflow-hidden bg-[#45382F]">

        {/* Scroll-driven Background Images */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <HeroImageLayer
              key={slide.image}
              progress={scrollYProgress}
              image={slide.image}
              alt={slide.alt}
              index={index}
              total={heroSlides.length}
            />
          ))}
        </div>

        {/* Image Overlays */}
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#211913]/80 via-[#211913]/45 to-transparent pointer-events-none" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-10 w-full h-full section-padding flex flex-col justify-center pt-8 pb-24 md:pb-28">

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="max-w-[1050px]"
            >
              {/* Eyebrow */}
              <div className="mb-7">
                <p className="text-[9px] sm:text-[10px] md:text-xs font-medium uppercase tracking-[0.19em] text-white/90">
                  {heroSlides[activeSlide].eyebrow}
                </p>

                <div className="mt-5 w-full max-w-[470px] h-px bg-white/35" />
              </div>

              {/* Main Heading */}
              <h1 className="font-display font-light text-white tracking-[-0.035em] leading-[0.98] text-[43px] sm:text-5xl md:text-7xl lg:text-[82px] xl:text-[90px] max-w-[1000px] mb-7">
                <span className="block">
                  {heroSlides[activeSlide].titleLine1}
                </span>

                <span className="block italic text-[#E8D2B7]">
                  {heroSlides[activeSlide].titleLine2}
                </span>
              </h1>

              {/* Supporting Description */}
              <p className="font-body text-sm sm:text-base md:text-xl text-white/90 leading-relaxed max-w-[550px] mb-9">
                {heroSlides[activeSlide].description}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start">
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
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Information Strip */}
        <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/25 px-6 md:px-12 lg:px-20 xl:px-32 py-4 md:py-5">

          <div className="flex items-center justify-between gap-4">

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[8px] sm:text-[9px] md:text-[11px] font-medium uppercase tracking-[0.13em] text-white/90">
              <span>Mumbai, India</span>
              <span className="text-white/60">·</span>
              <span>Design & Execution</span>
              <span className="hidden sm:inline text-white/60">·</span>
              <span className="hidden sm:inline">Remote Design Consultancy</span>
            </div>

            {/* Slide Progress */}
            <div className="shrink-0 flex items-center gap-3 text-white">
              <span className="text-[10px] md:text-xs tracking-[0.12em] tabular-nums">
                0{activeSlide + 1}
              </span>

              <div className="w-10 md:w-16 h-px bg-white/40 overflow-hidden">
                <motion.div
                  className="h-full bg-white"
                  animate={{
                    width: `${((activeSlide + 1) / heroSlides.length) * 100}%`,
                  }}
                  transition={{ duration: 0.35 }}
                />
              </div>

              <span className="text-[10px] md:text-xs tracking-[0.12em] text-white/65">
                0{heroSlides.length}
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
