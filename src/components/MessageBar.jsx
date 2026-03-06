function MessageBar({ value, onChange, onSend }) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-stone-300 bg-white/80 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Send Message"
        className="flex-1 bg-transparent outline-none text-sm sm:text-base placeholder:text-stone-400"
      />
      <button
        onClick={onSend}
        className="grid h-10 w-10 place-items-center rounded-full border border-stone-300 text-stone-600 transition-all duration-300 hover:border-indigo-500 hover:text-indigo-600 hover:scale-105"
        aria-label="Send"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 2L11 13" />
          <path d="M22 2L15 22L11 13L2 9L22 2Z" />
        </svg>
      </button>
    </div>
  );
}
