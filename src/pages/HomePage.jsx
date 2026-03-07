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
      {/* WONY.ZIP SECTION */}
<SectionShell
  refProp={zipRef}
  mini="WONY.ZIP"
  title="A luxury visual gallery built like a campaign vault."
  desc="This section is designed like a premium portfolio gallery where brands can preview short-form video ideas, campaign moods, aesthetic concepts, and content directions."
  badge="Gallery Vault"
  align="right"
>
  <div className="relative">
    <div className="pointer-events-none absolute -top-8 right-10 h-36 w-36 rounded-full bg-indigo-200/40 blur-3xl" />
    <div className="pointer-events-none absolute bottom-0 left-10 h-36 w-36 rounded-full bg-violet-200/40 blur-3xl" />

    <div className="relative grid xl:grid-cols-[1.15fr_0.85fr] gap-6">
      {/* LEFT FEATURED VIDEO BOARD */}
      <div className="rounded-[34px] border border-stone-200 bg-white/95 shadow-[0_25px_60px_rgba(0,0,0,0.08)] overflow-hidden">
        <div className="px-6 sm:px-8 pt-8">
          <p className="text-xs uppercase tracking-[0.32em] text-indigo-600 font-black mb-3">
            Featured Campaign
          </p>
          <h3 className="text-3xl sm:text-4xl font-black text-stone-900 leading-tight">
            Beauty storytelling in short-form motion
          </h3>
          <p className="mt-4 text-stone-600 leading-8 max-w-2xl">
            A premium visual board for product storytelling, luxury close-ups,
            natural UGC scenes, and cinematic brand mood direction.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="rounded-[30px] overflow-hidden bg-gradient-to-br from-stone-950 via-stone-900 to-stone-800 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.16)]">
            <div className="rounded-[24px] overflow-hidden border border-white/10 bg-stone-900">
              <div className="relative h-[420px] bg-stone-900">
                <img
                  src={heroImage}
                  alt="Featured Gallery"
                  className="h-full w-full object-cover opacity-90"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                <div className="absolute top-5 left-5 rounded-full bg-white/15 backdrop-blur px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-white border border-white/15">
                  Video Template
                </div>

                <div className="absolute top-5 right-5 h-14 w-14 rounded-full bg-white/15 backdrop-blur border border-white/15 flex items-center justify-center text-white text-xl shadow-lg">
                  ▶
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                  <p className="text-xs uppercase tracking-[0.25em] text-stone-200 font-black mb-2">
                    Soft Glam Campaign
                  </p>
                  <h4 className="text-2xl sm:text-3xl font-black leading-tight max-w-xl">
                    Cinematic beauty content with a premium UGC touch
                  </h4>
                  <p className="mt-3 text-stone-200 leading-7 max-w-2xl">
                    This featured layout works like a luxury reel preview card.
                    You can later replace it with a real thumbnail, embedded
                    video, or portfolio case study.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid sm:grid-cols-3 gap-4">
              <GalleryStat mini="Format" value="9:16 Reel" />
              <GalleryStat mini="Style" value="Soft Luxury" />
              <GalleryStat mini="Use Case" value="Brand Ads" />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE GALLERY STACK */}
      <div className="flex flex-col gap-6">
        <div className="rounded-[30px] border border-stone-200 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 p-6 text-white shadow-[0_20px_40px_rgba(0,0,0,0.14)]">
          <p className="text-xs uppercase tracking-[0.28em] text-stone-300 font-black mb-3">
            Gallery Mood
          </p>
          <h3 className="text-2xl sm:text-3xl font-black mb-3">
            Premium, scroll-stopping, editorial
          </h3>
          <p className="text-stone-200 leading-7">
            This gallery is structured to feel like a digital campaign archive
            where every visual looks curated, elevated, and ready for luxury
            presentation.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <VideoTemplateCard
            title="Skincare Reel"
            tag="Close-up glow"
            time="00:18"
          />
          <VideoTemplateCard
            title="Lifestyle Ad"
            tag="Warm natural tone"
            time="00:24"
          />
          <VideoTemplateCard
            title="Product Demo"
            tag="Clean framing"
            time="00:15"
          />
          <VideoTemplateCard
            title="Brand Mood"
            tag="Soft premium"
            time="00:21"
          />
        </div>
      </div>
    </div>

    {/* bottom luxury thumbnails */}
    <div className="mt-6 grid md:grid-cols-3 gap-6">
      <LuxuryPreviewCard
        title="Beauty Shoot"
        tag="Soft glam"
        desc="Portrait-led creator visuals with elegant lighting and premium close-ups."
      />
      <LuxuryPreviewCard
        title="Lifestyle Reel"
        tag="Natural tone"
        desc="Warm, believable content designed to feel elevated but still authentic."
      />
      <LuxuryPreviewCard
        title="Product Story"
        tag="Brand-ready"
        desc="Luxury detail shots and emotional product storytelling for modern campaigns."
      />
    </div>
  </div>
</SectionShell>

{/* JULY.EXE SECTION */}
<SectionShell
  refProp={julyRef}
  mini="JULY.EXE"
  title="Current direction, updates, and campaign energy."
  desc="This section is styled like a premium status dashboard where brands can quickly understand your focus, availability, and creative direction."
  badge="Creative Updates"
  align="left"
>
  <div className="relative">
    <div className="pointer-events-none absolute -top-10 left-8 h-32 w-32 rounded-full bg-indigo-200/40 blur-3xl" />
    <div className="pointer-events-none absolute bottom-0 right-10 h-36 w-36 rounded-full bg-violet-200/40 blur-3xl" />

    <div className="relative grid xl:grid-cols-[0.95fr_1.05fr] gap-6">
      {/* LEFT STATUS PANEL */}
      <div className="rounded-[34px] border border-stone-200 bg-gradient-to-br from-stone-950 via-stone-900 to-stone-800 text-white p-6 sm:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.18)] overflow-hidden">
        <div className="absolute top-0 right-0 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-44 w-44 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.32em] text-stone-300 font-black mb-3">
            Live Creator Status
          </p>
          <h3 className="text-3xl sm:text-4xl font-black leading-tight mb-4">
            Building content with a soft luxury direction
          </h3>
          <p className="text-stone-300 leading-8">
            This section works like a living project board where current focus,
            collaboration status, and creative energy can be displayed in a
            refined and premium format.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <StatusBadgeCard
              title="Availability"
              value="Open"
              tone="green"
            />
            <StatusBadgeCard
              title="Current Mood"
              value="Luxury UGC"
              tone="indigo"
            />
            <StatusBadgeCard
              title="Main Niche"
              value="Beauty"
              tone="violet"
            />
            <StatusBadgeCard
              title="Delivery"
              value="Fast Turnaround"
              tone="stone"
            />
          </div>

          <div className="mt-8 rounded-[26px] border border-white/10 bg-white/5 p-5 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-300 font-black mb-2">
              This Month
            </p>
            <p className="text-stone-200 leading-7">
              Focused on beauty, skincare, lifestyle, premium product visuals,
              soft close-ups, and elevated creator-led brand campaigns.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT TIMELINE BOARD */}
      <div className="rounded-[34px] border border-stone-200 bg-white/95 p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.08)]">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.32em] text-indigo-600 font-black mb-3">
            Update Board
          </p>
          <h3 className="text-3xl sm:text-4xl font-black text-stone-900 leading-tight">
            What’s active right now
          </h3>
        </div>

        <div className="space-y-4">
          <LuxuryTimelineRow
            title="Current Focus"
            text="Beauty, skincare, lifestyle, and soft-tone fashion content with a premium visual direction."
          />
          <LuxuryTimelineRow
            title="Available For"
            text="UGC videos, product showcases, testimonial-style content, organic brand ads, and premium lifestyle visuals."
          />
          <LuxuryTimelineRow
            title="Creative Direction"
            text="Neutral backgrounds, elegant close-ups, emotional softness, detailed product framing, and refined storytelling."
          />
          <LuxuryTimelineRow
            title="Best Match"
            text="Beauty brands, skincare labels, lifestyle products, fashion stories, and high-aesthetic modern campaigns."
          />
        </div>
      </div>
    </div>
  </div>
</SectionShell>

      <SectionShell
  refProp={jeansRef}
  mini="CONTACT ME"
  title="Let’s turn ideas into beautiful brand stories."
  desc="This page is designed to feel like a premium creator contact experience — elegant, memorable, and easy for brands to reach out."
  badge="Open for Collaboration"
  align="right"
>
  <div className="relative">
    {/* decorative glows */}
    <div className="pointer-events-none absolute -top-10 left-0 h-40 w-40 rounded-full bg-indigo-200/50 blur-3xl" />
    <div className="pointer-events-none absolute bottom-0 right-0 h-40 w-40 rounded-full bg-violet-200/50 blur-3xl" />

    <div className="relative grid xl:grid-cols-[1.05fr_0.95fr] gap-6">
      {/* LEFT SIDE */}
      <div className="rounded-[34px] border border-stone-200 bg-white/95 shadow-[0_25px_60px_rgba(0,0,0,0.08)] backdrop-blur-sm overflow-hidden">
        {/* top hero strip */}
        <div className="relative px-6 sm:px-8 pt-8 pb-6 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 text-white overflow-hidden">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="h-24 w-24 rounded-[26px] overflow-hidden border border-white/20 shadow-lg shrink-0">
              <img
                src={heroImage}
                alt="Creator"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-stone-300 font-black mb-2">
                Creator Contact
              </p>
              <h3 className="text-2xl sm:text-3xl font-black leading-tight">
                Mohamed Ahdheer
              </h3>
              <p className="mt-2 text-stone-200 leading-7 max-w-lg">
                UGC creator for beauty, lifestyle, and visually polished brand
                content that feels natural, stylish, and emotionally engaging.
              </p>
            </div>
          </div>
        </div>

        {/* content */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="rounded-full bg-green-50 border border-green-200 px-4 py-2 text-sm font-semibold text-green-700">
              Available Now
            </span>
            <span className="rounded-full bg-indigo-50 border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-700">
              Beauty Content
            </span>
            <span className="rounded-full bg-violet-50 border border-violet-200 px-4 py-2 text-sm font-semibold text-violet-700">
              Lifestyle UGC
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <MiniContactStat title="Response Time" value="Within 24 Hours" />
            <MiniContactStat title="Best For" value="Brand Campaigns" />
          </div>

          <div className="rounded-[26px] border border-stone-200 bg-stone-50 p-5">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-400 font-black mb-3">
              Best way to reach me
            </p>
            <p className="text-stone-700 leading-7">
              For collaborations, product features, aesthetic UGC, and campaign
              requests, direct email is best. Social platforms are also linked
              below for fast portfolio viewing and creator updates.
            </p>
          </div>

          {/* clickable socials */}
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <SocialLinkCard
              href="https://www.instagram.com/yourusername"
              label="Instagram"
              handle="@yourusername"
              icon="📸"
            />
            <SocialLinkCard
              href="https://www.youtube.com/@yourchannel"
              label="YouTube"
              handle="@yourchannel"
              icon="▶"
            />
            <SocialLinkCard
              href="mailto:your@email.com"
              label="Email"
              handle="your@email.com"
              icon="✉"
            />
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="rounded-[34px] border border-stone-200 bg-gradient-to-br from-stone-950 via-stone-900 to-stone-800 text-white shadow-[0_30px_70px_rgba(0,0,0,0.18)] overflow-hidden relative">
        <div className="absolute top-0 left-0 h-44 w-44 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-44 w-44 rounded-full bg-violet-500/25 blur-3xl" />

        <div className="relative z-10 p-6 sm:p-8 h-full flex flex-col">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-300 font-black mb-3">
            Quick Inquiry
          </p>

          <h3 className="text-3xl sm:text-4xl font-black leading-tight mb-4">
            Start your next campaign here
          </h3>

          <p className="text-stone-300 leading-7 mb-6">
            Whether you need short-form video, product visuals, lifestyle content,
            or a premium creator presence for your brand, this is where the
            conversation begins.
          </p>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-stone-300 outline-none backdrop-blur"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-stone-300 outline-none backdrop-blur"
            />
            <input
              type="text"
              placeholder="Brand / Company"
              className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-stone-300 outline-none backdrop-blur"
            />
            <textarea
              rows="5"
              placeholder="Tell me about your campaign, product, or project..."
              className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-stone-300 outline-none backdrop-blur resize-none"
            />
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            <a
              href="mailto:your@email.com"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-black text-stone-900 transition duration-300 hover:scale-[1.03]"
            >
              Email Me
            </a>

            <a
              href="https://www.instagram.com/yourusername"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-black text-white transition duration-300 hover:scale-[1.03] hover:bg-white/15"
            >
              View Instagram
            </a>
          </div>

          <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-300 font-black mb-2">
              Note
            </p>
            <p className="text-stone-300 leading-7 text-sm">
              Replace the placeholder Instagram, YouTube, and email values with
              your real links. Then these buttons will open properly for users.
            </p>
          </div>
        </div>
      </div>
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

function GalleryStat({ mini, value }) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-center backdrop-blur">
      <p className="text-xs uppercase tracking-[0.22em] text-stone-300 font-black mb-2">
        {mini}
      </p>
      <p className="text-lg font-black text-white">{value}</p>
    </div>
  );
}

function VideoTemplateCard({ title, tag, time }) {
  return (
    <div className="group rounded-[24px] border border-stone-200 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="relative h-40 rounded-[20px] overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700">
        <img
          src={heroImage}
          alt={title}
          className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <div className="absolute top-3 right-3 rounded-full bg-white/15 px-3 py-1 text-[11px] font-black uppercase tracking-[0.22em] text-white backdrop-blur border border-white/10">
          {time}
        </div>
        <div className="absolute bottom-3 left-3 h-11 w-11 rounded-full bg-white/15 backdrop-blur border border-white/10 flex items-center justify-center text-white text-lg">
          ▶
        </div>
      </div>

      <div className="pt-4">
        <h4 className="text-base font-black text-stone-900">{title}</h4>
        <p className="mt-1 text-sm font-medium text-indigo-600">{tag}</p>
      </div>
    </div>
  );
}

function LuxuryPreviewCard({ title, tag, desc }) {
  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="h-52 rounded-[24px] overflow-hidden bg-gradient-to-br from-stone-200 via-stone-100 to-violet-100 mb-5">
        <img
          src={heroImage}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>

      <p className="text-xs uppercase tracking-[0.24em] text-stone-400 font-black mb-2">
        {tag}
      </p>
      <h3 className="text-xl font-black text-stone-900 mb-3">{title}</h3>
      <p className="text-stone-600 leading-7">{desc}</p>
    </div>
  );
}

function StatusBadgeCard({ title, value, tone = "stone" }) {
  const toneClasses = {
    green: "bg-green-500/10 text-green-300 border-green-400/20",
    indigo: "bg-indigo-500/10 text-indigo-300 border-indigo-400/20",
    violet: "bg-violet-500/10 text-violet-300 border-violet-400/20",
    stone: "bg-white/5 text-stone-200 border-white/10",
  };

  return (
    <div className={`rounded-[22px] border p-4 ${toneClasses[tone] || toneClasses.stone}`}>
      <p className="text-xs uppercase tracking-[0.22em] text-stone-300 font-black mb-2">
        {title}
      </p>
      <p className="text-lg font-black">{value}</p>
    </div>
  );
}

function LuxuryTimelineRow({ title, text }) {
  return (
    <div className="rounded-[26px] border border-stone-200 bg-stone-50/80 p-5 shadow-sm flex gap-4 items-start transition duration-300 hover:bg-white hover:shadow-md">
      <div className="mt-1 h-4 w-4 rounded-full bg-indigo-600 shadow-[0_0_0_8px_rgba(79,70,229,0.10)]" />
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-stone-400 font-black mb-2">
          Update
        </p>
        <h4 className="text-lg sm:text-xl font-black text-stone-900">{title}</h4>
        <p className="mt-2 text-stone-600 leading-7">{text}</p>
      </div>
    </div>
  );
}
function MiniContactStat({ title, value }) {
  return (
    <div className="rounded-[22px] border border-stone-200 bg-white p-5 shadow-sm">
      <p className="text-xs uppercase tracking-[0.22em] text-stone-400 font-black mb-2">
        {title}
      </p>
      <p className="text-lg font-black text-stone-900">{value}</p>
    </div>
  );
}

function SocialLinkCard({ href, label, handle, icon }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="group rounded-[24px] border border-stone-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100 text-xl">
        {icon}
      </div>

      <p className="text-xs uppercase tracking-[0.22em] text-stone-400 font-black mb-2">
        {label}
      </p>
      <p className="text-sm font-semibold text-stone-800 break-all">{handle}</p>

      <p className="mt-3 text-sm font-bold text-indigo-600 transition group-hover:translate-x-1">
        Open Link →
      </p>
    </a>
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