const navLinks = ['HOME', 'GALLERY', 'INFO', 'UPDATE']

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-stone-100/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-xs sm:text-sm font-bold tracking-widest text-stone-800
                       hover:text-indigo-600 transition-colors duration-200 uppercase"
          >
            {link}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default Navbar