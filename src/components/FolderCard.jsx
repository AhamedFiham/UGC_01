function FolderCard({ label, className = '' }) {
  return (
    <div className={`group cursor-pointer ${className}`}>
      <div className="flex flex-col items-center gap-1 transition-transform duration-300
                      group-hover:-translate-y-1 group-hover:scale-105">
        {/* Folder icon */}
        <div className="relative w-14 h-11 sm:w-16 sm:h-12">
          {/* Folder tab */}
          <div className="absolute top-0 left-0 w-7 h-3 bg-blue-500 rounded-tl-md rounded-tr-lg" />
          {/* Folder body */}
          <div className="absolute bottom-0 left-0 w-full h-9 sm:h-10 bg-blue-500 rounded-md
                          shadow-md shadow-blue-500/30" />
          {/* Folder shine */}
          <div className="absolute bottom-2 left-1 w-[calc(100%-8px)] h-5 bg-blue-400/50
                          rounded-sm" />
        </div>
        {/* Label */}
        <span className="text-[10px] sm:text-xs font-bold text-stone-700 tracking-wide
                         uppercase whitespace-nowrap">
          {label}
        </span>
      </div>
    </div>
  )
}

export default FolderCard