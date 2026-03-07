// TODO: Replace placeholder text logos with real brand logo images
// Example: { name: "Glossier", logo: "/assets/brands/glossier.svg" }
const brands = [
  "GLOSSIER",
  "FENTY BEAUTY",
  "CERAVE",
  "THE ORDINARY",
  "GLOW RECIPE",
  "RARE BEAUTY",
  "SUMMER FRIDAYS",
  "TATCHA",
];

function BrandMarquee() {
  return (
    <div className="w-full">
      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marqueeScroll 22s linear infinite;
        }
        .marquee-wrapper:hover .marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* top divider */}
      <div className="w-full h-px bg-stone-200 mb-10" />

      {/* marquee with edge fade */}
      <div
        className="marquee-wrapper overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
      >
        {/*
          Each item has mr-12 (48px) instead of flex gap.
          This gives every item — including the last — equal spacing,
          so translateX(-50%) lands exactly on item 9 with no jump.
        */}
        <div className="marquee-track flex items-center w-max py-2">
          {[...brands, ...brands].map((brand, i) => (
            <div key={i} className="shrink-0 mr-12">
              <div className="px-6 py-3 rounded-full border border-stone-200 bg-white shadow-sm">
                <span className="text-[13px] sm:text-[15px] font-black uppercase tracking-widest text-stone-400 whitespace-nowrap transition-colors duration-300 hover:text-stone-800">
                  {brand}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* bottom divider */}
      <div className="w-full h-px bg-stone-200 mt-10" />
    </div>
  );
}

export default BrandMarquee;
