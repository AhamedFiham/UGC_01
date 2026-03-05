function MessageBar() {
  return (
    <div className="w-full max-w-md mx-auto px-4">
      <div className="flex items-center gap-3 bg-white border border-stone-300 rounded-full
                      px-5 py-3 shadow-sm hover:shadow-md transition-shadow duration-200
                      cursor-pointer">
        <span className="flex-1 text-sm text-stone-400 select-none">Send Message</span>
        {/* Send arrow icon (SVG) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 text-stone-600"
        >
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </div>
    </div>
  )
}

export default MessageBar