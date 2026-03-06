function FolderOverlay({ data, onClose }) {
  return (
    <div
      className={`
        fixed inset-0 z-50 transition-all duration-500
        ${data ? "pointer-events-auto" : "pointer-events-none"}
      `}
    >
      {/* backdrop */}
      <div
        onClick={onClose}
        className={`
          absolute inset-0 bg-stone-950/35 backdrop-blur-sm
          transition-opacity duration-500
          ${data ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* panel */}
      <div className="absolute inset-0 flex items-center justify-center px-4 py-8">
        <div
          className={`
            relative w-full max-w-2xl rounded-[2rem] border border-white/30
            bg-white/85 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.18)]
            overflow-hidden
            transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
            ${
              data
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-90 translate-y-10"
            }
          `}
        >
          {data && (
            <>
              <div
                className={`h-2 w-full bg-gradient-to-r ${data.accent}`}
              />

              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-stone-300 bg-white/80 text-stone-700 hover:text-red-500 hover:border-red-300 transition"
              >
                ✕
              </button>

              <div className="p-6 sm:p-8">
                <div className="mb-6 flex items-start gap-4">
                  <div
                    className={`shrink-0 h-16 w-16 rounded-2xl bg-gradient-to-br ${data.accent} text-white flex items-center justify-center text-2xl shadow-lg`}
                  >
                    📁
                  </div>

                  <div className="pr-12">
                    <p className="text-xs uppercase tracking-[0.25em] text-stone-400 font-bold mb-2">
                      Click Opened
                    </p>
                    <h2 className="text-2xl sm:text-4xl font-black text-stone-900 leading-tight">
                      {data.title}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-stone-600">
                      {data.subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {data.items.map((item, index) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-stone-200 bg-stone-50/80 p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                      style={{
                        animation: `fadeUp 0.45s ease forwards`,
                        animationDelay: `${index * 0.08}s`,
                        opacity: 0,
                      }}
                    >
                      <p className="text-[11px] uppercase tracking-[0.18em] text-stone-400 font-bold mb-2">
                        File {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="font-semibold text-stone-800">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    className={`rounded-full bg-gradient-to-r ${data.accent} px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:scale-[1.03] transition`}
                  >
                    Open Collection
                  </button>

                  <button
                    className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-stone-700 hover:border-indigo-400 hover:text-indigo-600 transition"
                  >
                    Preview Details
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}