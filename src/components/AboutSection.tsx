import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Gem,
  House,
  Handshake,
  ArrowRight,
  Linkedin,
} from "lucide-react";

import profileImage from "@/assets/aadarsh-profile.webp";

const linkedInUrl = "https://www.linkedin.com/in/aadarsh-chaubey";

const principles = [
  {
    title: "Design Integrity",
    description:
      "Every detail is considered, from spatial planning to material selection.",
    icon: Gem,
  },
  {
    title: "Functional Excellence",
    description:
      "Beautiful spaces must also work effortlessly in everyday life.",
    icon: House,
  },
  {
    title: "Execution Focus",
    description:
      "Design intent must translate accurately into the completed space.",
    icon: Handshake,
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="section-padding py-20 md:py-24 lg:py-28 bg-[#F4EEE5] text-[#30271F]"
    >
      <div className="max-w-[1440px] mx-auto">

        {/* Main About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-7 xl:gap-10 items-center">

          {/* Left: Studio Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-5 mb-7">
              <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] whitespace-nowrap">
                About the Studio
              </p>
              <div className="w-20 h-px bg-[#987653]" />
            </div>

            {/* Heading */}
            <h2 className="font-display text-[46px] sm:text-6xl lg:text-[58px] xl:text-[68px] font-light leading-[0.96] tracking-[-0.035em] mb-8">
              Crafting Spaces,
              <br />
              <span className="italic text-[#987653]">
                Building Dreams.
              </span>
            </h2>

            {/* Studio Description */}
            <div className="max-w-[650px] space-y-5 text-[14px] md:text-base leading-[1.85] text-[#51473E]">
              <p>
                At The Artist Interiors, we believe that exceptional
                interiors are created through a balance of thoughtful
                planning, refined aesthetics and practical functionality.
              </p>

              <p>
                From conceptual development and detailed 3D visualisation
                to material selection and on-site execution, our focus
                remains on creating timeless, elegant and highly
                functional spaces.
              </p>
            </div>

            {/* CTA Links */}
            <div className="flex flex-wrap items-center gap-7 mt-9">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-4 px-7 py-4 bg-[#624936] text-white text-[10px] md:text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#806044] transition-colors duration-300"
              >
                Explore Our Projects
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#experience"
                className="group relative text-[10px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#47382C] pb-2"
              >
                Our Approach
                <span className="absolute bottom-0 left-0 w-full h-px bg-[#987653] transition-all duration-300 group-hover:w-1/2" />
              </a>
            </div>
          </motion.div>

          {/* Center: Founder Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-3 flex justify-center items-end"
          >
            <div className="relative w-full max-w-[340px] h-[390px] md:h-[460px] lg:h-[420px] xl:h-[500px]">

              {/* Decorative Arch Border */}
              <div className="absolute inset-0 -translate-x-2 -translate-y-2 border border-[#B39A7D] rounded-t-full" />

              {/* Portrait */}
              <div className="absolute inset-0 overflow-hidden rounded-t-full bg-[#E5D8C8]">
                <img
                  src={profileImage}
                  alt="Aadarsh Chaubey, Founder and Principal Designer of The Artist Interiors"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.035]"
                />
              </div>

            </div>
          </motion.div>

          {/* Right: Founder Profile */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:col-span-3 flex flex-col justify-center"
          >
            <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.19em] leading-[2] mb-5">
              The Vision Behind
              <br />
              The Studio
            </p>

            <div className="w-16 h-px bg-[#987653] mb-7" />

            <h3 className="font-display text-3xl md:text-4xl xl:text-[38px] font-normal leading-tight mb-3">
              Aadarsh Chaubey
            </h3>

            <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.17em] leading-relaxed text-[#80644B] mb-7">
              Founder & Principal Designer
            </p>

            <p className="text-sm md:text-[15px] leading-[1.85] text-[#51473E] max-w-[300px]">
              With a passion for design and a commitment to excellence,
              I lead The Artist Interiors in creating spaces that
              inspire, connect and elevate everyday living.
            </p>

            {/* Know More */}
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 mt-8 w-fit"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.15em] border-b border-[#987653] pb-1">
                Know More
              </span>
            
              <ArrowRight
                size={15}
                className="text-[#80644B] transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            
            {/* Connect on LinkedIn */}
            <a
              href="https://www.linkedin.com/company/theartistinteriors"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 mt-5 w-fit"
            >
              <span className="flex items-center justify-center w-8 h-8 bg-[#30271F] text-white rounded-sm">
                <Linkedin size={17} />
              </span>
            
              <span className="text-xs font-medium border-b border-[#987653] pb-1">
                Connect on LinkedIn
              </span>
            
              <ArrowRight
                size={14}
                className="text-[#80644B] transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </div>

        {/* Design Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-20 lg:mt-24"
        >
          {/* Section Divider and Heading */}
          <div className="flex items-center gap-5 mb-10">
            <div className="flex-1 h-px bg-[#B9A58F]" />

            <h3 className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] whitespace-nowrap">
              Our Design Principles
            </h3>

            <div className="flex-1 h-px bg-[#B9A58F]" />
          </div>

          {/* Three Principles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.title}
                  className={`flex items-start gap-5 md:px-7 lg:px-9 ${
                    index !== 0
                      ? "md:border-l md:border-[#B9A58F]"
                      : "md:pl-0"
                  } ${index === 2 ? "md:pr-0" : ""}`}
                >
                  {/* Icon */}
                  <div className="shrink-0 text-[#987653] pt-1">
                    <Icon size={43} strokeWidth={1.15} />
                  </div>

                  {/* Text */}
                  <div>
                    <h4 className="font-display text-2xl md:text-[25px] font-normal mb-2">
                      {principle.title}
                    </h4>

                    <p className="text-sm leading-relaxed text-[#62564B] max-w-[300px]">
                      {principle.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
