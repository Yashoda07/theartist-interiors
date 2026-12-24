
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";

type NavItem = {
  label: string;
  href: string;
  type: "hash" | "route";
};

const navItems: NavItem[] = [
  { label: "Studio", href: "#about", type: "hash" },
  { label: "Projects", href: "/portfolio", type: "route" },
  { label: "Services", href: "#skills", type: "hash" },
  { label: "Our Approach", href: "#experience", type: "hash" },
  { label: "Testimonials", href: "#testimonials", type: "hash" },
  { label: "Contact", href: "#contact-footer", type: "hash" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (item: NavItem) => {
    if (item.type === "route") {
      navigate(item.href);
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const id = item.href.replace("#", "");

    if (location.pathname !== "/") {
      navigate("/" + item.href);
      return;
    }

    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = item.href;
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();

    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-[100] bg-[#EAE2D7] transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-none"
        }`}
      >
        <div className="section-padding flex items-center justify-between h-14 md:h-[90px] gap-4">

          {/* Logo */}
          <a
            href="/"
            onClick={handleLogoClick}
            className="flex items-center justify-center cursor-pointer shrink-0 pr-5 md:pr-8 border-r border-[#806C5B]/50"
            aria-label="The Artist Interiors — back to top"
          >
            <img
              src={logo}
              alt="The Artist Interiors"
              className="h-9 md:h-[66px] w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex flex-1 items-center justify-center gap-6 2xl:gap-8 whitespace-nowrap">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item)}
                className="text-[11px] 2xl:text-xs font-medium uppercase tracking-[0.12em] text-[#46382F] hover:text-[#98704F] transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center pl-6 border-l border-[#806C5B]/50">
            <button
              onClick={() =>
                handleNav({
                  label: "Start a Project",
                  href: "#contact-footer",
                  type: "hash",
                })
              }
              className="px-7 py-3.5 bg-[#594333] hover:bg-[#74563F] text-white text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors duration-300 whitespace-nowrap"
            >
              Start a Project
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="xl:hidden text-[#46382F] p-2"
            aria-label="Open menu"
          >
            <Menu size={25} strokeWidth={1.5} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[110] bg-[#EAE2D7] flex flex-col items-center justify-center gap-7 overflow-y-auto py-20"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-6 text-[#46382F]"
              aria-label="Close menu"
            >
              <X size={26} strokeWidth={1.5} />
            </button>

            {navItems.map((item, i) => (
              <motion.button
                key={item.href}
                onClick={() => {
                  setMobileOpen(false);
                  setTimeout(() => handleNav(item), 60);
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="font-display text-3xl md:text-4xl font-light text-[#46382F] hover:text-[#98704F] transition-colors"
              >
                {item.label}
              </motion.button>
            ))}

            <button
              onClick={() => {
                setMobileOpen(false);
                setTimeout(() => {
                  handleNav({
                    label: "Start a Project",
                    href: "#contact-footer",
                    type: "hash",
                  });
                }, 60);
              }}
              className="mt-4 px-8 py-4 bg-[#594333] text-white text-xs font-semibold uppercase tracking-[0.15em]"
            >
              Start a Project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
