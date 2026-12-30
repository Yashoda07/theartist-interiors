
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Palette,
  Ruler,
  Home,
  Award,
  ArrowUpRight,
  Linkedin,
} from "lucide-react";

import AnimatedSection from "./AnimatedSection";

const experiences = [
  {
    period: "Jan 2021 – Sep 2022",
    shortPeriod: "2021 — 2022",
    title: "3D Visualizer",
    company: "Shrishti Interior Designer Studio",
    responsibilities: [
      "Created photorealistic 3D renders for client presentations",
      "Collaborated with designers to translate concepts into visuals",
      "Mastered industry-standard visualization tools",
      "Optimized lighting and texture workflows for faster delivery",
    ],
    Icon: Palette,
  },
  {
    period: "Sep 2022 – Dec 2022",
    shortPeriod: "2022",
    title: "Jr. Interior Designer",
    company: "Transatlantic LTD",
    responsibilities: [
      "Assisted senior designers on large-scale projects",
      "Prepared design presentations and mood boards",
      "Coordinated with procurement teams",
      "Drafted technical layouts and revision sets",
    ],
    Icon: Ruler,
  },
  {
    period: "Jan 2023 – Dec 2024",
    shortPeriod: "2023 — 2024",
    title: "Interior Designer",
    company: "Mystique Design Studio UG",
    responsibilities: [
      "Conceptualized and executed residential projects",
      "Collaborated with vendors and contractors",
      "Material selection and space planning",
      "Led client presentations and design sign-offs",
    ],
    Icon: Home,
  },
  {
    period: "Sep 2022 – Present",
    shortPeriod: "2022 — Present",
    title: "Founder & CEO",
    company: "The Artist Interiors",
    responsibilities: [
      "Lead end-to-end residential interior design projects",
      "3D visualization services for global clients",
      "Site execution and project management in Mumbai & Pune",
      "Client relationship & business development",
    ],
    Icon: Award,
  },
];

const ExperienceSection = () => {
  const [active, setActive] = useState(experiences.length - 1);

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#F4EEE5] text-[#30271F] section-padding py-20 md:py-28 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto">

        {/* Section Heading */}
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-14 md:mb-20">

            <div>
              <div className="flex items-center gap-4 mb-6">
                <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em]">
                  Experience
                </p>
                <div className="w-16 h-px bg-[#987653]" />
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-light tracking-[-0.035em] leading-[1.05]">
                A Journey of{" "}
                <span className="italic text-[#987653]">
                  Growth.
                </span>
              </h2>
            </div>

            <p className="max-w-[320px] text-sm md:text-[15px] leading-relaxed text-[#77695D]">
              Every experience has shaped the way we approach design,
              from visualising ideas to bringing thoughtfully designed
              spaces to life.
            </p>
          </div>
        </AnimatedSection>

        {/* Experience Timeline */}
        <AnimatedSection>
          <div className="relative">

            {/* Desktop Timeline Line */}
            <div className="hidden md:block absolute top-[11px] left-0 right-0 h-px bg-[#C9B9A6]" />

            {/* Milestone Selection */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-9 md:gap-8">

              {experiences.map((exp, i) => {
                const isActive = active === i;
                const Icon = exp.Icon;

                return (
                  <button
                    key={exp.title}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group relative text-left focus:outline-none"
                  >
                    {/* Timeline Marker */}
                    <div className="hidden md:flex relative z-10 items-center justify-center w-[23px] h-[23px] mb-8 rounded-full border border-[#B49A7D] bg-[#F4EEE5] transition-all duration-300">
                      <span
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "bg-[#806044] scale-100"
                            : "bg-[#C9B9A6] scale-75 group-hover:bg-[#987653]"
                        }`}
                      />
                    </div>

                    {/* Mobile Icon */}
                    <div className="md:hidden flex items-center gap-2 mb-3">
                      <Icon
                        size={17}
                        strokeWidth={1.4}
                        className={
                          isActive
                            ? "text-[#806044]"
                            : "text-[#A28A70]"
                        }
                      />
                      <span className="text-[9px] uppercase tracking-[0.15em] text-[#8A7969]">
                        Phase 0{i + 1}
                      </span>
                    </div>

                    {/* Desktop Phase */}
                    <p className="hidden md:block text-[10px] uppercase tracking-[0.17em] text-[#947C65] mb-3">
                      Phase 0{i + 1}
                    </p>

                    <p
                      className={`text-[10px] md:text-[11px] uppercase tracking-[0.09em] mb-3 transition-colors duration-300 ${
                        isActive
                          ? "text-[#806044]"
                          : "text-[#918477]"
                      }`}
                    >
                      {exp.shortPeriod}
                    </p>

                    <h3
                      className={`font-display text-xl sm:text-2xl lg:text-[26px] leading-tight mb-4 transition-colors duration-300 ${
                        isActive
                          ? "text-[#30271F]"
                          : "text-[#74675B] group-hover:text-[#30271F]"
                      }`}
                    >
                      {exp.title}
                    </h3>

                    {/* Active Underline */}
                    <div
                      className={`h-[2px] transition-all duration-500 ${
                        isActive
                          ? "w-full bg-[#987653]"
                          : "w-8 bg-[#D2C4B4] group-hover:w-1/2 group-hover:bg-[#987653]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* Selected Experience Details */}
        <div className="mt-12 md:mt-16 border-t border-[#CBBBA8] pt-9 md:pt-12">

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-14"
            >

              {/* Left: Role and Company */}
              <div className="lg:col-span-5">

                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.16em] text-[#987653]">
                    {experiences[active].period}
                  </span>

                  <span className="w-8 h-px bg-[#B9A58F]" />
                </div>

                <h3 className="font-display text-3xl md:text-4xl lg:text-[46px] font-light leading-tight mb-3">
                  {experiences[active].title}
                </h3>

                <p className="text-sm md:text-base text-[#987653] font-medium">
                  {experiences[active].company}
                </p>

                <div className="flex items-center gap-3 mt-9 text-[10px] uppercase tracking-[0.15em] text-[#8C7A68]">
                  <span>Professional Journey</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>

              {/* Right: Responsibilities */}
              <div className="lg:col-span-7 lg:border-l lg:border-[#CBBBA8] lg:pl-12">

                <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.18em] text-[#806044] mb-7">
                  Key Contributions
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-9 gap-y-6">

                  {experiences[active].responsibilities.map((item, i) => (
                    <motion.div
                      key={`${active}-${i}`}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07, duration: 0.35 }}
                      className="flex items-start gap-3"
                    >
                      <ChevronRight
                        size={15}
                        strokeWidth={1.5}
                        className="shrink-0 mt-1 text-[#987653]"
                      />

                      <p className="text-sm md:text-[15px] leading-[1.8] text-[#62564B]">
                        {item}
                      </p>
                    </motion.div>
                  ))}

                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Studio, LinkedIn & Closing Note */}
        <div className="mt-16 md:mt-20 pt-6 border-t border-[#CBBBA8] grid grid-cols-1 md:grid-cols-3 items-center gap-5">
        
          {/* Left: Studio Name */}
          <div className="text-center md:text-left">
            <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.17em] text-[#51473E]">
              The Artist Interiors
            </p>
          </div>
        
          {/* Center: LinkedIn */}
          <div className="flex justify-center">
            <a
              href="https://www.linkedin.com/company/theartistinteriors"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 w-fit"
            >
              <span className="flex items-center justify-center w-7 h-7 bg-[#30271F] text-white rounded-sm">
                <Linkedin size={15} />
              </span>
        
              <span className="text-xs font-medium text-[#51473E] border-b border-[#987653] pb-1">
                Connect on LinkedIn
              </span>
        
              <ArrowUpRight
                size={14}
                className="text-[#80644B] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        
          {/* Right: Closing Note */}
          <div className="text-center md:text-right">
            <p className="text-xs leading-relaxed text-[#8C7A68]">
              Experience shaped by creativity, precision and execution.
            </p>
          </div>
        
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
