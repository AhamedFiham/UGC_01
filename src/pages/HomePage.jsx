import React, { useEffect, useRef, useState } from "react";
import heroImage from "../assets/hero.png";
import profileImage from "../assets/profile.jpg";
import contactImage from "../assets/1img.jpg";
import video1 from "../assets/1.mp4";
import video2 from "../assets/2.mp4";
import video3 from "../assets/3.mp4";
import BrandMarquee from "../components/BrandMarquee";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("home");

  const aboutRef = useRef(null);
  const zipRef = useRef(null);
  const julyRef = useRef(null);
  const jeansRef = useRef(null);

  const folders = [
    {
      id: "about",
      label: "ABOUT ME",
      className: "absolute left-2 top-4 sm:-left-24 sm:top-6",
      ref: aboutRef,
    },
    {
      id: "wony",
      label: "GAllERY",
      className: "absolute right-2 top-4 sm:-right-24 sm:top-6",
      ref: zipRef,
    },
    {
      id: "july",
      label: "COLLABORATION",
      className: "absolute left-2 bottom-4 sm:-left-24 sm:bottom-6",
      ref: julyRef,
    },
    {
      id: "jeans",
      label: "CONTACT ME",
      className: "absolute right-2 bottom-4 sm:-right-24 sm:bottom-6",
      ref: jeansRef,
    },
  ];

  const scrollToSection = (id, ref) => {
    setActiveSection(id);
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    const sections = [
      { id: "about", ref: aboutRef },
      { id: "wony", ref: zipRef },
      { id: "july", ref: julyRef },
      { id: "jeans", ref: jeansRef },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const found = sections.find((sec) => sec.ref.current === entry.target);
            if (found) setActiveSection(found.id);
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((section) => {
      if (section.ref.current) observer.observe(section.ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-stone-100 text-stone-900">
      {/* HOME / HERO */}
      <section className="relative min-h-screen overflow-hidden bg-stone-100">
        {/* background glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-200/30 blur-3xl" />
          <div className="absolute bottom-20 left-10 h-44 w-44 rounded-full bg-blue-200/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-52 w-52 rounded-full bg-violet-200/20 blur-3xl" />
        </div>

        <main className="relative max-w-4xl mx-auto px-4 pt-16 sm:pt-20 pb-10 flex flex-col items-center gap-8">
          {/* top mini nav text */}


          {/* title */}
          <div className="text-center z-10 mt-4">
            <p className="text-lg sm:text-2xl italic font-light text-stone-500 mb-2">
              Hello
            </p>

            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase leading-none tracking-tight">
              <span className="text-indigo-600">[</span>
              BRANDS
              <span className="text-indigo-600">]</span>
            </h1>

            <div className="mt-3 inline-block border border-indigo-600 rounded-full px-4 py-1 bg-white/60 backdrop-blur-sm">
              <span className="text-sm sm:text-base font-semibold uppercase tracking-widest text-indigo-600">
                I'm Karsyn
              </span>
            </div>
          </div>

          {/* hero with folder nav */}
          <div className="relative w-full max-w-md sm:max-w-lg min-h-[320px] sm:min-h-[380px] flex items-center justify-center">
            <div className="w-[220px] h-[300px] sm:w-[280px] sm:h-[360px] md:w-[320px] md:h-[400px] rounded-[30px] overflow-hidden relative z-10 flex items-center justify-center">
              <img
                src={heroImage}
                alt="Hero"
                className="w-full h-full object-cover drop-shadow-[0_25px_35px_rgba(0,0,0,0.14)]"
              />
            </div>

            {folders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => scrollToSection(folder.id, folder.ref)}
                className={`${folder.className} z-20 w-[110px] sm:w-[125px] rounded-[30px] border border-stone-300/80 bg-white/90 px-3 py-4 shadow-[0_10px_25px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:scale-105 ${activeSection === folder.id ? "ring-2 ring-indigo-500/40 scale-105" : ""
                  }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="relative w-14 h-11 sm:w-16 sm:h-12">
                    <div className="absolute left-0 top-1 h-8 w-14 sm:h-9 sm:w-16 rounded-xl bg-gradient-to-b from-blue-400 to-blue-600" />
                    <div className="absolute left-1 top-0 h-3 w-6 sm:w-7 rounded-t-lg bg-blue-500" />
                  </div>

                  <p className="text-[11px] sm:text-[13px] font-black tracking-wide text-stone-700">
                    {folder.label}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <p className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-stone-400 uppercase">
            By CreatorFrame
          </p>

          {/* scroll hint */}
          <button
            onClick={() => scrollToSection("about", aboutRef)}
            className="mt-2 flex flex-col items-center gap-2 text-stone-400 hover:text-indigo-600 transition"
          >
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold">
              Scroll
            </span>
            <span className="animate-bounce text-xl">↓</span>
          </button>
        </main>
      </section>

      {/* ABOUT SECTION */}
      <SectionShell
        refProp={aboutRef}
        mini="ABOUT ME"
        align="left"
      >
        <div className="relative">

          {/* A) BIO AREA — text left, image right */}
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start mb-10">

            {/* Left: Bio text */}
            <div>
              <h3 className="text-3xl sm:text-5xl font-black text-stone-900 leading-tight mb-5">
                Hey, I'm Kar
              </h3>
              <p className="text-stone-600 leading-8 text-base sm:text-lg mb-6">
                I'm a UGC creator and content strategist who helps brands turn viewers
                into customers. I produce scroll-stopping ad content with a signature
                bright, bold visual style — think patterned nails, natural lighting,
                and energy that jumps off the screen. From script optimization to final
                delivery, I craft UGC that doesn't just look good — it converts.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-indigo-600 px-4 py-2 text-sm font-bold text-indigo-600">
                  Content Strategist
                </span>
                <span className="rounded-full border border-indigo-600 px-4 py-2 text-sm font-bold text-indigo-600">
                  Ad Creative Specialist
                </span>
              </div>
            </div>

            {/* Right: Profile image */}
            <div className="relative">
              {/* TODO: Replace with Kar's professional headshot */}
              <div className="absolute -inset-3 rounded-[30px] bg-gradient-to-br from-indigo-200/50 to-violet-200/50 blur-2xl" />
              <div className="relative rounded-[30px] overflow-hidden border border-stone-200 shadow-[0_20px_40px_rgba(0,0,0,0.10)] bg-stone-100">
                <img
                  src={profileImage}
                  alt="Kar — UGC Creator"
                  className="w-full h-[360px] object-cover"
                />
              </div>
              <div className="absolute left-4 bottom-4 rounded-full bg-white/90 backdrop-blur px-4 py-2 shadow-md border border-stone-200">
                <p className="text-[11px] uppercase tracking-[0.25em] text-stone-500 font-black">
                  @ugckar
                </p>
              </div>
            </div>
          </div>

          {/* B) STATS ROW */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            <div className="group rounded-2xl border border-stone-200 bg-stone-50 p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <p className="text-3xl sm:text-4xl font-black text-indigo-600 mb-1">30+</p>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-stone-500">Brand Collaborations</p>
              {/* TODO: Update with real number */}
            </div>
            <div className="group rounded-2xl border border-stone-200 bg-stone-50 p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <p className="text-3xl sm:text-4xl font-black text-indigo-600 mb-1">100+</p>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-stone-500">UGC Videos Delivered</p>
              {/* TODO: Update with real number */}
            </div>
            <div className="group rounded-2xl border border-stone-200 bg-stone-50 p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <p className="text-3xl sm:text-4xl font-black text-indigo-600 mb-1">3+</p>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-stone-500">Years of Experience</p>
              {/* TODO: Update with real number */}
            </div>
          </div>

          {/* C) MINI INSIGHT CARDS */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <div className="group rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:-translate-y-1 hover:shadow-md">
              <div className="text-2xl mb-3">🎬</div>
              <h4 className="text-lg font-black text-stone-900 mb-2">What I Create</h4>
              <p className="text-stone-600 leading-7 text-sm">
                High-converting UGC ads, product demos, testimonials, and hook-driven
                short-form content for beauty and lifestyle brands.
              </p>
            </div>
            <div className="group rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:-translate-y-1 hover:shadow-md">
              <div className="text-2xl mb-3">⚡</div>
              <h4 className="text-lg font-black text-stone-900 mb-2">How I Work</h4>
              <p className="text-stone-600 leading-7 text-sm">
                I don't just film — I strategize. Every script is optimized for
                engagement, every frame is intentional, every ad is built to perform.
              </p>
            </div>
          </div>

          {/* D) CONTACT STRIP */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-6 border-t border-stone-200">
            {/* TODO: Add Instagram and TikTok handles when provided */}
            <a
              href="mailto:karsynbcollabs@gmail.com"
              className="flex items-center gap-2 text-sm font-semibold text-stone-500 hover:text-indigo-600 transition-all duration-300"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              karsynbcollabs@gmail.com
            </a>
            <a
              href="https://x.com/ugckar"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-semibold text-stone-500 hover:text-indigo-600 transition-all duration-300"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              @ugckar
            </a>
          </div>

        </div>
      </SectionShell>
      {/* WONY SECTION */}
      {/* WONY.ZIP SECTION */}
      <SectionShell
        refProp={zipRef}
        mini="Gallery"
        align="right"
      >
        <div className="space-y-20 sm:space-y-28">

          {/* — Product Videos — */}
          <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-black text-stone-900 leading-tight mb-5">
                Product<br />Videos
              </h2>
              <p className="text-stone-500 leading-8 text-base mb-6 max-w-md">
                I helped well-loved companies update their campaigns and transform
                their brand into something fresh and more aligned with their new
                business direction.
              </p>
              <p className="text-sm italic text-stone-400">Click play to view the videos</p>
            </div>

            {/* two staggered phones */}
            <div className="flex justify-center items-end gap-5 sm:gap-8">
              <div className="w-[130px] sm:w-[155px]">
                <PhoneMockup src={video1} />
              </div>
              <div className="w-[130px] sm:w-[155px] mb-14">
                <PhoneMockup src={video2} />
              </div>
            </div>
          </div>

          {/* — Recent Videography — */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
                Recent Videography
              </h2>
              <p className="text-sm italic text-stone-400">Click play to view the videos</p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              {[
                { src: video1, label: "Products showcase" },
                { src: video2, label: "Lifestyle videos" },
                { src: video3, label: "Testimonials" },
              ].map(({ src, label }) => (
                <div key={label} className="flex flex-col items-center gap-4">
                  <PhoneMockup src={src} />
                  <span className="rounded-full border border-stone-300 bg-white px-3 sm:px-4 py-1.5 text-[11px] sm:text-sm font-medium text-stone-600 shadow-sm whitespace-nowrap">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </SectionShell>

      {/* COLLABORATION SECTION */}
      <SectionShell
        refProp={julyRef}
        mini="COLLABORATION"
        title="Trusted By These Brands."
        desc="Creating scroll-stopping UGC ads for brands across beauty, wellness, and lifestyle."
        badge="Brand Collabs"
        align="left"
      >
        <div>
          <BrandMarquee />

          {/* Divider + sub-heading */}
          <div className="mt-12 text-center">
            <div className="w-16 h-px bg-stone-300 mx-auto mb-8" />
            <h3 className="text-xl font-bold text-stone-800 mb-2">What Brands Say</h3>
            <p className="text-sm text-stone-400 mb-6">Real feedback from real partnerships.</p>
          </div>

          {/* TODO: Replace placeholder reviews with real client testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <TestimonialCard
              stars={5}
              review="Kar delivered exactly what we needed. The UGC ad she created outperformed our in-house content by 3x. Incredible turnaround time."
              name="Sarah M."
              role="Marketing Director, Beauty Brand"
              avatarInitial="S"
              avatarBg="bg-indigo-500"
            />
            <TestimonialCard
              stars={5}
              review="Working with Kar was seamless. She understood our brand voice immediately and the content felt authentic from day one."
              name="James T."
              role="Brand Manager, Skincare Co."
              avatarInitial="J"
              avatarBg="bg-emerald-500"
            />
            <TestimonialCard
              stars={4.5}
              review="Her script optimization tips alone were worth it. The final videos drove a 40% increase in our click-through rate."
              name="Priya K."
              role="Founder, Wellness Startup"
              avatarInitial="P"
              avatarBg="bg-amber-500"
            />
            <TestimonialCard
              stars={5}
              review="Kar doesn't just create content — she thinks like a strategist. Every frame had a purpose. Will absolutely work with her again."
              name="David R."
              role="Creative Lead, DTC Agency"
              avatarInitial="D"
              avatarBg="bg-rose-500"
            />
          </div>
        </div>
      </SectionShell>

      <SectionShell
        refProp={jeansRef}
        mini="CONTACT ME"
        align="left"
      >
        <div className="flex flex-col gap-10">

          {/* Mobile-only: image first */}
          <div className="md:hidden">
            <div className="group w-full aspect-[4/3] rounded-2xl overflow-hidden border border-stone-300 transition-all duration-300 hover:scale-[1.02]">
              <img src={contactImage} alt="Kar" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Two-column layout */}
          <div className="grid md:grid-cols-[1.5fr_1fr] gap-10 lg:gap-16 items-start">

            {/* LEFT: heading + paragraph + cards + badge */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-4xl sm:text-5xl font-black text-indigo-600 leading-tight mb-4">
                  Let's Work Together
                </h2>
                <p className="text-stone-600 leading-8 text-base max-w-lg">
                  Got a brand that needs scroll-stopping UGC? I'd love to hear about it.
                  Drop me a message and let's create something that converts.
                </p>
              </div>

              {/* Contact cards */}
              <div className="flex flex-col gap-3">
                <a
                  href="mailto:karsynbcollabs@gmail.com"
                  className="group flex items-center gap-4 bg-white border border-stone-200 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-indigo-50 hover:border-indigo-200 cursor-pointer"
                >
                  <span className="text-stone-400 group-hover:text-indigo-600 transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-stone-700 group-hover:text-indigo-600 transition-all duration-300">
                    karsynbcollabs@gmail.com
                  </span>
                </a>

                <a
                  href="https://x.com/ugckar"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 bg-white border border-stone-200 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-indigo-50 hover:border-indigo-200 cursor-pointer"
                >
                  <span className="text-stone-400 group-hover:text-indigo-600 transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-stone-700 group-hover:text-indigo-600 transition-all duration-300">
                    @ugckar
                  </span>
                </a>

                <a
                  href="https://t.co/jJmLnmLNY6"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 bg-white border border-stone-200 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-indigo-50 hover:border-indigo-200 cursor-pointer"
                >
                  <span className="text-stone-400 group-hover:text-indigo-600 transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.4a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3 6.34 6.34 0 0 0 9.49 21.6a6.34 6.34 0 0 0 6.34-6.34V8.7a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.13z" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-stone-700 group-hover:text-indigo-600 transition-all duration-300">
                    @ugckar
                  </span>
                </a>
              </div>

              {/* Availability badge */}
              <div>
                <span className="inline-flex items-center bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full px-3 py-1">
                  ✦ Currently accepting new brand partnerships
                </span>
              </div>
            </div>

            {/* RIGHT: profile image — desktop only */}
            <div className="hidden md:block">
              <div className="group w-full aspect-[3/4] rounded-2xl overflow-hidden border border-stone-300 transition-all duration-300 hover:scale-[1.02]">
                <img src={contactImage} alt="Kar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Bottom CTA strip */}
          <div className="text-center text-sm text-stone-400 pt-6 border-t border-stone-200">
            Prefer email? Reach me at{" "}
            <a
              href="mailto:karsynbcollabs@gmail.com"
              className="font-semibold text-stone-700 hover:underline transition-all duration-300"
            >
              karsynbcollabs@gmail.com
            </a>
          </div>

        </div>
      </SectionShell>
    </div>
  );
}

function SectionShell({
  refProp,
  mini,
  title,
  desc,
  badge,
  align = "left",
  children,
}) {
  return (
    <section
      ref={refProp}
      className="min-h-screen flex items-center px-4 py-20 sm:py-24 bg-gradient-to-b from-stone-100 to-white scroll-mt-8"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div
          className={`${title ? "mb-10" : "mb-6"} flex ${align === "right" ? "justify-end text-right" : "justify-start text-left"
            }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-indigo-600 font-black mb-3">
              {mini}
            </p>
            {title && (
              <h2 className="text-3xl sm:text-5xl font-black leading-tight text-stone-900">
                {title}
              </h2>
            )}
            {badge && (
              <div className="mt-4 inline-block rounded-full border border-stone-300 bg-white px-4 py-1 text-sm font-bold text-stone-700 shadow-sm">
                {badge}
              </div>
            )}
            {desc && (
              <p className="mt-5 text-stone-600 leading-8 text-base sm:text-lg">
                {desc}
              </p>
            )}
          </div>
        </div>

        <div className="relative animate-[fadeUp_0.7s_ease]">
          {children}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}

function PhoneMockup({ src }) {
  return (
    <div className="relative w-full" style={{ aspectRatio: "9 / 19.5" }}>
      <div className="absolute inset-0 rounded-[32px] border-[6px] border-stone-900 shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
        <div className="relative w-full h-full rounded-[28px] bg-stone-950 overflow-hidden">
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-2 bg-stone-900 rounded-full z-10" />
          <video
            src={src}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </div>
    </div>
  );
}

function TestimonialCard({ stars, review, name, role, avatarInitial, avatarBg }) {
  const [displayedText, setDisplayedText] = React.useState("");
  const [isDone, setIsDone] = React.useState(false);
  const [hasStarted, setHasStarted] = React.useState(false);
  const cardRef = React.useRef(null);

  React.useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setDisplayedText(review);
      setIsDone(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    if (!hasStarted) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayedText(review.slice(0, i));
      if (i >= review.length) {
        clearInterval(interval);
        setIsDone(true);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [hasStarted, review]);

  const fullStars = Math.floor(stars);
  const hasHalfStar = stars % 1 !== 0;

  const StarFull = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-amber-400">
      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
    </svg>
  );

  return (
    <div
      ref={cardRef}
      className="bg-white border border-stone-200 rounded-xl p-5 min-h-[200px] shadow-sm transition-all duration-300 hover:shadow-md hover:border-indigo-200 hover:-translate-y-px flex flex-col gap-4"
    >
      {/* Stars */}
      <div className="flex items-center gap-0.5">
        {Array.from({ length: fullStars }).map((_, i) => <StarFull key={i} />)}
        {hasHalfStar && (
          <span className="relative inline-block w-4 h-4">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="absolute inset-0 w-4 h-4 text-stone-200">
              <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="absolute inset-0 w-4 h-4 text-amber-400 [clip-path:inset(0_50%_0_0)]">
              <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
            </svg>
          </span>
        )}
      </div>

      {/* Review text — hidden full text reserves space, typed text overlays it */}
      <div className="flex-1 relative">
        <p className="text-sm text-stone-600 leading-7 invisible select-none" aria-hidden="true">{review}</p>
        <p className="text-sm text-stone-600 leading-7 absolute inset-0">
          {displayedText}
          {!isDone && <span className="animate-pulse font-light text-stone-400">|</span>}
        </p>
      </div>

      {/* Reviewer */}
      <div className="flex items-center gap-3 pt-3 border-t border-stone-100">
        <div className={`w-10 h-10 rounded-full ${avatarBg} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
          {avatarInitial}
        </div>
        <div>
          <p className="text-sm font-bold text-stone-800">{name}</p>
          <p className="text-xs text-stone-400">{role}</p>
        </div>
      </div>
    </div>
  );
}

