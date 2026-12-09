import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import ImageLightbox from "@/components/ImageLightbox";
import SEO from "@/components/SEO";

type Project = { src: string; title?: string; category: string };

const livingRoomBase = [
  "https://i.postimg.cc/J4tz97sp/prachi-living-sofa-corner.png",
  "https://i.postimg.cc/vH7VZZYc/prachi-living-sofa-full-wall.png",
  "https://i.postimg.cc/7YzffQmS/prachi-living-sofa-dining.png",
  "https://i.postimg.cc/d1F9xy3k/prachi-living-mandir.png",
  "https://i.postimg.cc/sgDdtMB8/prachi-living-full2.png",
  "https://i.postimg.cc/3wqTj3w5/prachi-living-full1.png",
  "https://i.postimg.cc/wMJbmp1J/prachi-living-tv-front.png",
  "https://i.postimg.cc/qBZFD1cz/prachi-living-full-sofa.png",
  "https://i.postimg.cc/6qQD2SdY/prachi-living-tv.png",
  "https://i.postimg.cc/prXtQyt7/prachi-living-sofa.png",
  "https://i.postimg.cc/bNyvLNTp/prachi-living-dining.png",
  "https://i.postimg.cc/gJQzNZw9/design-philosophy.png",
  "https://i.postimg.cc/9F7Z1Lc4/Untitled-design5.png",
  "https://i.postimg.cc/8PD52GvX/Untitled-design112.png",
  "https://i.postimg.cc/jjrW8TZc/Untitled-design2.png",
  "https://i.postimg.cc/mrd2M16b/Untitled-design111.png",
  "https://i.postimg.cc/Dw80MXgX/design3.png",
  "https://i.postimg.cc/NjnrqVBd/Untitled-design115.png",
  "https://i.postimg.cc/hP5Gfdwk/Untitled-design116.png",
  "https://i.postimg.cc/jjQKQwgf/Untitled-design117.png",
  "https://i.postimg.cc/jdbKqBrN/living118.png",
  "https://i.postimg.cc/BnJGZQQb/Untitled-design119.png",
  "https://i.postimg.cc/ZKcMcP4t/Untitled-design120.png",
  "https://i.postimg.cc/wx5fq5tw/Untitled-design121.png",
  "https://i.postimg.cc/PJKQm4ZS/Untitled-design122.png",
  "https://i.postimg.cc/85RG4FZM/Untitled-design113.png",
  "https://i.postimg.cc/Sx9d2ynr/Untitled-design4.png",
  "https://i.postimg.cc/7L3GD3rZ/entrance2.jpg",
  "https://i.postimg.cc/15NHjppv/Untitled-design114.png",
  "https://i.postimg.cc/9fdRVd5v/entrance1.png",
];
const livingRoom: Project[] = livingRoomBase.map((src, i) => ({ src, category: "Living Room" }));

const bedroom: Project[] = [
  "https://i.postimg.cc/DfjTh218/2-20261005-200339-0001.png",
  "https://i.postimg.cc/W35Qsnqj/3-20261005-200339-0002.png",
  "https://i.postimg.cc/5yjDyC8W/4-20261005-200340-0003.png",
  "https://i.postimg.cc/ZRLJpp9N/5-20261005-200340-0004.png",
  "https://i.postimg.cc/RFyP63Mv/bedroom1.png",
  "https://i.postimg.cc/6Qzg352t/bedroom2.png",
  "https://i.postimg.cc/k4KjSJDx/bedroom3.png",
  "https://i.postimg.cc/4yGWbD9Z/bedroom4.png",
  "https://i.postimg.cc/D0qL5mKB/bedroom6.png",
  "https://i.postimg.cc/fRMj27y5/bedroom5.png",
  "https://i.postimg.cc/1XSpYWhV/Untitled-designb.png",
  "https://i.postimg.cc/QxQX3fLh/Untitled-designbb.png",
  "https://i.postimg.cc/BQHxGfQY/Untitled-designbbbbb.png",
  "https://i.postimg.cc/7ZB1KMZn/Untitled-designb9.png",
  "https://i.postimg.cc/cH0RF9NX/Untitled-designbbbb.png",
  "https://i.postimg.cc/0jc1zB9n/Untitled-designb7.png",
  "https://i.postimg.cc/kGyrzXGj/Untitled-designb13.png",
  "https://i.postimg.cc/x8TTpH80/Untitled-designb11.png",
  "https://i.postimg.cc/rmGkkpbv/Untitled-designb6.png",
  "https://i.postimg.cc/bwf4zP0J/Untitled-designb12.png",
  "https://i.postimg.cc/ZnLDfBg8/Untitled-designbbb.png",
].map((src, i) => ({ src, category: "Bedroom" }));

const kitchen: Project[] = [
  "https://i.postimg.cc/CMQzrPGB/kitchen1.png",
  "https://i.postimg.cc/s2x2J5Br/kitchen2.png",
  "https://i.postimg.cc/NM1v80km/kitchen3.png",
  "https://i.postimg.cc/VkcM4ZwB/kitchen4.png",
  "https://i.postimg.cc/PqS68pc6/kitchen5.png",
  "https://i.postimg.cc/cLr6NVWs/kitchen7.png",
  "https://i.postimg.cc/13wh6Hcd/kitchen8.png",
  "https://i.postimg.cc/05BLB3VG/kitchen9.png",
  "https://i.postimg.cc/YSXHqSzR/kitchen10.png",
].map((src, i) => ({ src, category: "Kitchen" }));

const fullHome: Project[] = [
  "https://i.postimg.cc/fb6kYmT0/hero-section-bg.png",
  "https://i.postimg.cc/D0WT6Yjw/hero-Section-BG.png",
  "https://i.postimg.cc/G3PVwRDx/full-home-3.png",
  "https://i.postimg.cc/zvn14Rr4/full-home-4.png",
  "https://i.postimg.cc/SxYwWrqS/fh5.png",
  "https://i.postimg.cc/nV6KXYdK/fh2.png",
  "https://i.postimg.cc/wTGCyPKz/fh3.png",
  "https://i.postimg.cc/02BTM3g9/fh4.png",
  "https://i.postimg.cc/WpQmd69G/fh1.png",
  "https://i.postimg.cc/15m1rjGn/Untitled-design3.png",
].map((src, i) => ({ src, category: "Full Home" }));

// Existing renders archive
const renders3d: Project[] = [
  ...[
    "https://i.postimg.cc/yxWMfw5y/3D1.png",
    "https://i.postimg.cc/tJ7KrLwj/3D2.png",
    "https://i.postimg.cc/Rh8j2gxq/3D3.png",
    "https://i.postimg.cc/v8NF1Zxm/3D4.png",
    "https://i.postimg.cc/SNBBr1GP/3D5.png",
    "https://i.postimg.cc/1zPLxg2w/3D6.png",
    "https://i.postimg.cc/76Zd6FxH/3D7.png",
    "https://i.postimg.cc/mkcn37zn/3D8.png",
    "https://i.postimg.cc/gjw7y3Lw/3D9.png",
    "https://i.postimg.cc/kMZzJYLJ/3D10.png",
    "https://i.postimg.cc/yxVmsKBL/3D11.png",
    "https://i.postimg.cc/6qYdQPpp/3D12.png",
    "https://i.postimg.cc/XN8KxrkY/3D13.png",
    "https://i.postimg.cc/HskwNT69/3D14.png",
    // "https://i.postimg.cc/MK372g42/3D15.png",
    "https://i.postimg.cc/mg07hCB9/3D16.png",
    "https://i.postimg.cc/cJww3CJd/3D17.png",
    "https://i.postimg.cc/3RZGLqp4/3D18.png",
    "https://i.postimg.cc/cHc3DzYb/3D19.png",
    "https://i.postimg.cc/VvLC2FWP/3DLAST.png",
    "https://i.postimg.cc/pT0T5Mzk/3DLast-Last.png",
  ].map((src) => ({ src, category: "3D Visualization" })),
  ...Object.values(import.meta.glob("../assets/renders/*.jpg", { eager: true, query: "?url", import: "default" }) as Record<string, string>).map((src) => ({
    src,
    category: "3D Visualization",
  })),
];

const floorPlans: Project[] = [
  "https://i.postimg.cc/7PQkNrWJ/1-FURNITURE-PLAN-1.png",
  "https://i.postimg.cc/TYzvZqGT/2-FURNITURE-PLAN-LABELLING-1.png",
  "https://i.postimg.cc/JhmVhrsC/3-PLAN-5.png",
  "https://i.postimg.cc/7LVvGFzM/4-FURNITURE-LAYOUT.png",
  "https://i.postimg.cc/DZjt515R/5-PLAN-4.png",
  "https://i.postimg.cc/PJ00nhgb/6-FLOOR-PLAN.png",
  "https://i.postimg.cc/J7FfkcsK/7-FURNITURE-PLAN-LABELLING.png",
  "https://i.postimg.cc/W1Lx9N6q/8-FURNITURE-PLAN-2.png",
  "https://i.postimg.cc/QMjw3fyP/9-PLAN-6.png",
].map((src, i) => ({ src, category: "2D Floor Plans" }));





const projects: Project[] = [
  ...livingRoom,
  ...bedroom,
  ...kitchen,
  ...fullHome,
  ...renders3d,
  ...floorPlans,
];
const categories = ["Living Room", "Bedroom", "Kitchen", "Full Home", "3D Visualization", "2D Floor Plans"];

const PortfolioPage = () => {
  const location = useLocation();
  const [active, setActive] = useState("3D Vizualization");
  const [hidden, setHidden] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [showTop, setShowTop] = useState(false);
  const savedScroll = useRef(0);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get("category");
    if (cat && categories.includes(cat)) setActive(cat);
    else setActive("3D Visualization");
  }, [location.search]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openLightbox = (p: Project) => {
    savedScroll.current = window.scrollY;
    setLightbox({ src: p.src, title: p.title || "" });
  };
  const closeLightbox = () => {
    setLightbox(null);
    window.scrollTo({ top: savedScroll.current, behavior: "auto" });
  };

  const filtered = projects
  .filter((p) => p.category === active)
  .filter((p) => !hidden[p.src]);

  return (
    <main className="overflow-x-hidden">
      <SEO
        title="Portfolio — Interior Design Projects | The Artist Interiors"
        description="Browse residential interior design and 3D visualization projects by The Artist Interiors — living rooms, bedrooms, kitchens, full-home makeovers across Mumbai & Pune."
        path="/portfolio"
      />
      <Navbar />
      <div className="pt-14 md:pt-20" />

      <section className="section-padding pt-6 pb-20 md:pt-10 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <p className="text-label mb-4">Portfolio</p>
            <div className="gold-line mb-6" />
            <h2 className="text-display-lg text-foreground mb-4">
              Our <span className="italic text-accent">Projects</span>
            </h2>
            <p className="text-body text-foreground/70 mb-12 italic">
              Explore Our Latest Interior Transformations
            </p>
          </AnimatedSection>

          <AnimatedSection
            delay={0.2}
            className="grid grid-cols-3 mb-8 md:mb-12 border border-border rounded-lg overflow-hidden bg-card"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative
                h-[58px] sm:h-[62px] md:h-[66px]
                px-2 sm:px-3 md:px-4
                flex items-center justify-center
                text-center
                
                text-[9px]
                sm:text-[10px]
                md:text-xs
                xl:text-sm
                
                font-medium uppercase
                
                tracking-[0.18em]
                md:tracking-[0.22em]
                
                leading-[1.25]
                
                border-r border-b border-border
                nth-[3n]:border-r-0
                xl:border-b-0
                
                transition-all duration-300
                
                ${
                  active === cat
                    ? "bg-[#2a1d14] text-white"
                    : "bg-card text-foreground/75 hover:bg-secondary hover:text-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {filtered.map((p, i) => {
              const isConcept = p.category === "3D Concepts";
              const isFloor = p.category === "2D Floor Planning";
              return (
                <div
                  key={p.src + i}
                  onClick={() => openLightbox(p)}
                  className={`mb-4 md:mb-5 break-inside-avoid group cursor-zoom-in overflow-hidden rounded-lg shadow-sm hover:shadow-xl transition-all duration-500 active:scale-[0.99] ${
                    isConcept ? "bg-[hsl(30,18%,86%)] ring-1 ring-accent/20" : "bg-muted"
                  }`}
                  style={{ contentVisibility: "auto", containIntrinsicSize: "1px 360px" }}
                >
                  <img
                    src={p.src}
                    alt={`${p.title} — ${p.category} interior design project by The Artist Interiors`}
                    loading={i < 3 ? "eager" : "lazy"}
                    decoding="async"
                    onError={() => setHidden((h) => ({ ...h, [p.src]: true }))}
                    className={`w-full aspect-[4/5] object-cover block transition-transform duration-700 group-hover:scale-[1.03] ${
                      isFloor ? "bg-white" : ""
                    }`}
                  />
                  <div className={`p-3 ${isConcept ? "bg-[hsl(30,22%,82%)]" : ""}`}>
                    <h3 className="font-display text-lg text-foreground">{p.title}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>




      <Footer />
      {/* <FloatingContactIcons /> */}

      {/* Back-to-top button */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="group fixed bottom-6 left-6 z-40 flex items-center gap-2 overflow-hidden rounded-full bg-foreground/90 text-background backdrop-blur shadow-lg transition-all duration-300 hover:bg-accent active:scale-95 px-3 py-3"
        >
          <ArrowUp className="w-5 h-5 shrink-0" />

          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100">Go to Top</span>
        </button>
      )}

      {/* Image Lightbox with pinch/zoom/pan + swipe/arrow nav */}
      <ImageLightbox
        src={lightbox?.src ?? null}
        alt={lightbox?.title ? `${lightbox.title} — enlarged view` : "Portfolio image enlarged view"}
        onClose={closeLightbox}
        hasNav
        onPrev={() => {
          const idx = filtered.findIndex((p) => p.src === lightbox?.src);
          if (idx < 0) return;
          const next = filtered[(idx - 1 + filtered.length) % filtered.length];
          setLightbox({ src: next.src, title: next.title || "" });
        }}
        onNext={() => {
          const idx = filtered.findIndex((p) => p.src === lightbox?.src);
          if (idx < 0) return;
          const next = filtered[(idx + 1) % filtered.length];
          setLightbox({ src: next.src, title: next.title || "" });
        }}
      />

    </main>
  );
};

export default PortfolioPage;
