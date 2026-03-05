import Navbar from '../components/Navbar'
import FolderCard from '../components/FolderCard'
import MessageBar from '../components/MessageBar'
import heroImage from '../assets/hero.png'

function HomePage() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 overflow-hidden">
      <Navbar />

      {/* ── MAIN CONTENT ── */}
      <main className="relative max-w-3xl mx-auto px-4 pt-24 pb-10 flex flex-col
                        items-center gap-8">

        {/* ── HERO TEXT ── */}
        <div className="text-center z-10">
          <p className="text-lg sm:text-xl italic font-light text-stone-500 mb-1">
            Hello
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight
                         leading-none">
            <span className="text-indigo-600">[</span>
            Beauty
            <span className="text-indigo-600">]</span>
          </h1>
          <div className="mt-2 inline-block border border-indigo-600 rounded-full
                          px-4 py-0.5">
            <span className="text-sm sm:text-base font-semibold uppercase tracking-widest
                             text-indigo-600">
              Woman
            </span>
          </div>
        </div>

        {/* ── HERO IMAGE WITH FLOATING FOLDERS ── */}
        <div className="relative w-full max-w-sm sm:max-w-md mx-auto">

          {/* Hero image */}
          <img
            src={heroImage}
            alt="UGC Creator"
            className="w-full max-h-[45vh] object-cover relative z-10"
          />

          {/* ── FLOATING FOLDER CARDS ── */}
          {/* Mobile: inside image corners. sm+: float outside left/right */}
          <FolderCard
            label="PHOTOSHOOT"
            className="absolute left-2 top-3 sm:-left-20 sm:top-6 z-20"
          />
          <FolderCard
            label="WONY.ZIP"
            className="absolute right-2 top-3 sm:-right-20 sm:top-6 z-20"
          />
          <FolderCard
            label="JEANS.FILE"
            className="absolute right-2 bottom-3 sm:-right-20 sm:bottom-6 z-20"
          />
          <FolderCard
            label="JULY.EXE"
            className="absolute left-2 bottom-3 sm:-left-20 sm:bottom-6 z-20"
          />
        </div>

        {/* ── MESSAGE BAR ── */}
        <MessageBar />

        {/* ── CREDIT ── */}
        <p className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-stone-400
                       uppercase">
          By CreatorFrame
        </p>

      </main>
    </div>
  )
}

export default HomePage