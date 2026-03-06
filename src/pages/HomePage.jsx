import React, { useEffect, useRef, useState } from "react";
import heroImage from "../assets/hero.png";

export default function HomePage() {
  const [message, setMessage] = useState("");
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
      label: "JULY.EXE",
      className: "absolute left-2 bottom-4 sm:-left-24 sm:bottom-6",
      ref: julyRef,
    },
    {
      id: "jeans",
      label: "JEANS.FILE",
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

  const handleSend = () => {
    if (!message.trim()) return;
    alert(`Message sent: ${message}`);
    setMessage("");
  };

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
              BEAUTY
              <span className="text-indigo-600">]</span>
            </h1>

            <div className="mt-3 inline-block border border-indigo-600 rounded-full px-4 py-1 bg-white/60 backdrop-blur-sm">
              <span className="text-sm sm:text-base font-semibold uppercase tracking-widest text-indigo-600">
                WOMAN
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
                className={`${folder.className} z-20 w-[110px] sm:w-[125px] rounded-[30px] border border-stone-300/80 bg-white/90 px-3 py-4 shadow-[0_10px_25px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:scale-105 ${
                  activeSection === folder.id ? "ring-2 ring-indigo-500/40 scale-105" : ""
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

          {/* message bar */}
          <div className="w-full max-w-xl flex items-center gap-3 rounded-full border border-stone-300 bg-white/90 px-4 py-3 shadow-sm">
            <input
              type="text"
              placeholder="Send Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm sm:text-base placeholder:text-stone-400"
            />
            <button
              onClick={handleSend}
              className="grid h-10 w-10 place-items-center rounded-full border border-stone-300 text-stone-600 hover:border-indigo-500 hover:text-indigo-600 transition"
            >
              →
            </button>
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
      {/* ABOUT SECTION */}
<SectionShell
  refProp={aboutRef}
  mini="ABOUT ME"
  title="More than a creator — a visual identity with feeling."
  desc="This page introduces the person behind the content through a premium editorial layout. It feels soft, cinematic, and polished, while still keeping the energy personal and human."
  badge="Profile"
  align="left"
>
  <div className="relative">
    {/* background decorative glow */}
    <div className="pointer-events-none absolute -top-10 left-10 h-32 w-32 rounded-full bg-indigo-200/50 blur-3xl" />
    <div className="pointer-events-none absolute bottom-0 right-10 h-36 w-36 rounded-full bg-violet-200/40 blur-3xl" />

    <div className="relative grid xl:grid-cols-[1.15fr_0.85fr] gap-6">
      {/* LEFT MAIN PROFILE PANEL */}
      <div className="rounded-[34px] border border-stone-200 bg-white/95 p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.08)] backdrop-blur-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 h-36 w-36 rounded-full bg-indigo-100 blur-3xl opacity-70" />
        <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-violet-100 blur-3xl opacity-70" />

        <div className="relative z-10 grid lg:grid-cols-[0.8fr_1.2fr] gap-6 items-center">
          {/* profile image */}
          <div className="relative">
            <div className="absolute -inset-3 rounded-[30px] bg-gradient-to-br from-indigo-200/50 to-violet-200/50 blur-2xl" />
            <div className="relative rounded-[30px] overflow-hidden border border-stone-200 shadow-[0_20px_40px_rgba(0,0,0,0.10)] bg-stone-100">
              <img
                src={heroImage}
                alt="Profile"
                className="w-full h-[360px] object-cover"
              />
            </div>

            <div className="absolute left-4 bottom-4 rounded-full bg-white/90 backdrop-blur px-4 py-2 shadow-md border border-stone-200">
              <p className="text-[11px] uppercase tracking-[0.25em] text-stone-500 font-black">
                Creator Profile
              </p>
            </div>
          </div>

          {/* text content */}
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-indigo-600 font-black mb-3">
              Digital Identity
            </p>

            <h3 className="text-2xl sm:text-4xl font-black text-stone-900 leading-tight">
              I create content that feels
              <span className="text-indigo-600"> elegant</span>,
              <span className="text-indigo-600"> cinematic</span>, and
              <span className="text-indigo-600"> genuinely human</span>.
            </h3>

            <p className="mt-5 text-stone-600 leading-8 text-base sm:text-lg">
              My work blends premium aesthetics, emotional softness, and
              believable storytelling. I focus on creating visuals that feel
              polished enough for brands, but personal enough for people to
              trust and connect with.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-stone-100 px-4 py-2 text-sm font-bold text-stone-700">
                UGC Creator
              </span>
              <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-700">
                Beauty & Lifestyle
              </span>
              <span className="rounded-full bg-violet-50 px-4 py-2 text-sm font-bold text-violet-700">
                Soft Luxury Visuals
              </span>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <StatTile value="A+" label="Visual Feel" />
              <StatTile value="UGC" label="Story Led" />
              <StatTile value="24/7" label="Creative Mode" />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col gap-6">
        {/* top dark card */}
        <div className="rounded-[30px] border border-stone-200 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 p-6 text-white shadow-[0_20px_40px_rgba(0,0,0,0.14)]">
          <p className="text-xs uppercase tracking-[0.28em] text-stone-300 font-bold mb-3">
            Core Style
          </p>
          <h3 className="text-2xl sm:text-3xl font-black mb-3">
            Minimal, feminine, premium
          </h3>
          <p className="text-stone-200 leading-7">
            I build content with clean framing, soft tones, subtle emotion, and
            a polished finish that feels both organic and elevated.
          </p>
        </div>

        {/* image pair cards */}
        <div className="grid grid-cols-2 gap-4">
          <ProfileImageCard
            src={heroImage}
            title="Editorial Mood"
            subtitle="Soft portrait energy"
          />
          <ProfileImageCard
            src={heroImage}
            title="Brand Presence"
            subtitle="Clean premium look"
          />
        </div>

        {/* value cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          <MiniInsightCard
            mini="What I Deliver"
            title="Content That Converts"
            text="Product videos, aesthetic reels, try-on clips, testimonial content, and lifestyle visuals designed to feel natural and brand-ready."
          />
          <MiniInsightCard
            mini="Why Me"
            title="Real + Refined"
            text="My content feels authentic enough to connect emotionally and polished enough to support premium brand positioning."
          />
        </div>
      </div>
    </div>

    {/* bottom quote band */}
    <div className="mt-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
      <div className="rounded-[30px] border border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-6 sm:p-8 shadow-sm">
        <p className="text-xs uppercase tracking-[0.25em] text-indigo-600 font-black mb-3">
          Signature Line
        </p>
        <p className="text-xl sm:text-2xl font-semibold text-stone-800 leading-9">
          “I turn everyday product moments into content that looks cinematic,
          feels personal, and stays memorable.”
        </p>
      </div>

      <div className="rounded-[30px] border border-stone-200 bg-white p-6 shadow-sm flex flex-col justify-center">
        <p className="text-xs uppercase tracking-[0.25em] text-stone-400 font-black mb-3">
          Creative Focus
        </p>
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-700">
            Skincare
          </span>
          <span className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-700">
            Beauty
          </span>
          <span className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-700">
            Fashion
          </span>
          <span className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-700">
            Lifestyle
          </span>
        </div>
      </div>
    </div>
  </div>
</SectionShell>
      {/* WONY SECTION */}
      <SectionShell
        refProp={zipRef}
        mini="WONY.ZIP"
        title="A premium visual package."
        desc="This section can act like your portfolio gallery page. Each block below can later be changed to actual image cards, video thumbnails, or campaign previews."
        badge="Gallery"
        align="right"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <GalleryBox title="Beauty Shoot" tag="Soft glam" />
          <GalleryBox title="Lifestyle Reel" tag="Natural tone" />
          <GalleryBox title="Product Story" tag="Clean framing" />
          <GalleryBox title="Campaign Mood" tag="Brand-ready" />
        </div>
      </SectionShell>

      {/* JULY SECTION */}
      <SectionShell
        refProp={julyRef}
        mini="JULY.EXE"
        title="Updates, campaigns, and current ideas."
        desc="This page can work as your update zone. Add current availability, monthly focus, trend ideas, fresh concepts, or new collaborations."
        badge="Updates"
        align="left"
      >
        <div className="space-y-4">
          <TimelineRow
            title="Current Focus"
            text="Beauty, skincare, lifestyle, and soft-tone fashion content with a premium visual direction."
          />
          <TimelineRow
            title="Available For"
            text="UGC videos, photo sets, aesthetic product campaigns, testimonial-style content, and organic ads."
          />
          <TimelineRow
            title="Creative Direction"
            text="Neutral backgrounds, strong close-ups, elegant transitions, and emotionally warm storytelling."
          />
        </div>
      </SectionShell>

      {/* JEANS FILE SECTION */}
      <SectionShell
        refProp={jeansRef}
        mini="JEANS.FILE"
        title="Contact page with a softer ending."
        desc="This last page can be used for contact, collaboration details, content booking, or rate-card CTA."
        badge="Contact"
        align="right"
      >
        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-6">
          <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-black text-stone-900 mb-3">
              Let’s build something beautiful
            </h3>
            <p className="text-stone-600 leading-7">
              For brand deals, collaborations, portfolio requests, and creative
              inquiries, this section can become your final conversion area.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <span className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                UGC Videos
              </span>
              <span className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                Product Photos
              </span>
              <span className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                Paid Ads
              </span>
            </div>
          </div>

          <div className="rounded-[28px] border border-stone-200 bg-gradient-to-br from-stone-900 to-stone-700 p-6 text-white shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-300 font-bold mb-3">
              Quick Contact
            </p>
            <h3 className="text-2xl font-black mb-4">Open for collaboration</h3>
            <p className="text-stone-200 leading-7">
              Add your email, socials, delivery timing, and booking CTA here.
            </p>

            <button className="mt-6 rounded-full bg-white px-5 py-3 text-sm font-bold text-stone-900 transition hover:scale-[1.03]">
              Contact Me
            </button>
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
          className={`mb-10 flex ${
            align === "right" ? "justify-end text-right" : "justify-start text-left"
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-indigo-600 font-black mb-3">
              {mini}
            </p>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight text-stone-900">
              {title}
            </h2>
            <div className="mt-4 inline-block rounded-full border border-stone-300 bg-white px-4 py-1 text-sm font-bold text-stone-700 shadow-sm">
              {badge}
            </div>
            <p className="mt-5 text-stone-600 leading-8 text-base sm:text-lg">
              {desc}
            </p>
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

function StatTile({ value, label }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4 text-center shadow-sm">
      <p className="text-2xl sm:text-3xl font-black text-stone-900">{value}</p>
      <p className="text-xs uppercase tracking-[0.2em] text-stone-400 font-bold mt-1">
        {label}
      </p>
    </div>
  );
}

function ProfileImageCard({ src, title, subtitle }) {
  return (
    <div className="group rounded-[26px] border border-stone-200 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="rounded-[22px] overflow-hidden bg-stone-100">
        <img
          src={src}
          alt={title}
          className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="pt-4">
        <h4 className="text-base font-black text-stone-900">{title}</h4>
        <p className="mt-1 text-sm text-stone-500 font-medium">{subtitle}</p>
      </div>
    </div>
  );
}

function MiniInsightCard({ mini, title, text }) {
  return (
    <div className="rounded-[24px] border border-stone-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <p className="text-xs uppercase tracking-[0.22em] text-stone-400 font-bold mb-2">
        {mini}
      </p>
      <h4 className="text-lg font-black text-stone-900 mb-2">{title}</h4>
      <p className="text-stone-600 leading-7 text-sm">{text}</p>
    </div>
  );
}

function GalleryBox({ title, tag }) {
  return (
    <div className="group rounded-[28px] border border-stone-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-md">
      <div className="h-44 rounded-[22px] bg-gradient-to-br from-indigo-100 via-stone-100 to-violet-100 mb-4 flex items-center justify-center text-stone-500 font-bold">
        Preview
      </div>
      <h3 className="text-lg font-black text-stone-900">{title}</h3>
      <p className="mt-1 text-sm font-semibold text-indigo-600">{tag}</p>
    </div>
  );
}

function TimelineRow({ title, text }) {
  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm flex gap-4 items-start">
      <div className="mt-1 h-4 w-4 rounded-full bg-indigo-600 shadow-[0_0_0_6px_rgba(79,70,229,0.12)]" />
      <div>
        <h3 className="text-lg sm:text-xl font-black text-stone-900">{title}</h3>
        <p className="mt-2 text-stone-600 leading-7">{text}</p>
      </div>
    </div>
  );
}