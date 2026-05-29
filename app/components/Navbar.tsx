export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <h1 className="text-3xl font-bold text-[#c8a96b]">
          Cafe Luxe
        </h1>

        <ul className="hidden md:flex items-center gap-10 text-sm uppercase tracking-widest">
          <li className="hover:text-[#c8a96b] transition">
            Home
          </li>

          <li className="hover:text-[#c8a96b] transition">
            Menu
          </li>

          <li className="hover:text-[#c8a96b] transition">
            About
          </li>

          <li className="hover:text-[#c8a96b] transition">
            Contact
          </li>
        </ul>

        <button className="bg-[#c8a96b] text-black px-5 py-2 rounded-full font-medium hover:scale-105 transition">
          Book Table
        </button>

      </div>
    </nav>
  );
}