function FolderCard({ label, className = "", onClick, active = false }) {
  return (
    <button
      onClick={onClick}
      className={`
        group ${className}
        w-[110px] sm:w-[132px]
        rounded-[28px]
        border border-stone-400/60
        bg-white/75 backdrop-blur-md
        shadow-[0_10px_25px_rgba(0,0,0,0.06)]
        px-3 py-4
        transition-all duration-500 ease-out
        hover:-translate-y-2 hover:scale-105 hover:shadow-[0_18px_35px_rgba(79,70,229,0.18)]
        ${active ? "ring-2 ring-indigo-500/40 scale-105" : ""}
      `}
    >
      <div className="flex flex-col items-center gap-2">
        <div className="relative w-14 h-11 sm:w-16 sm:h-12">
          <div className="absolute left-0 top-1 h-8 w-14 sm:h-9 sm:w-16 rounded-xl bg-gradient-to-b from-blue-400 to-blue-600 shadow-md" />
          <div className="absolute left-1 top-0 h-3 w-6 sm:w-7 rounded-t-lg bg-blue-500" />
        </div>

        <p className="text-[11px] sm:text-[13px] font-black tracking-wide text-stone-700 leading-tight">
          {label}
        </p>

        <div className="h-[2px] w-0 bg-indigo-500 transition-all duration-300 group-hover:w-10 rounded-full" />
      </div>
    </button>
  );
}