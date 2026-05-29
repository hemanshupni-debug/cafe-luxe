import { Coffee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-10 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">

        {/* Logo */}
        <div>
          <h2 className="text-4xl font-bold text-[#c8a96b] mb-6">
            Cafe Luxe
          </h2>

          <p className="text-gray-400 leading-8">
            Experience handcrafted coffee, premium ambiance,
            and unforgettable luxury moments.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-2xl font-bold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-4 text-gray-400">
            <li className="hover:text-[#c8a96b] transition cursor-pointer">
              Home
            </li>

            <li className="hover:text-[#c8a96b] transition cursor-pointer">
              About
            </li>

            <li className="hover:text-[#c8a96b] transition cursor-pointer">
              Menu
            </li>

            <li className="hover:text-[#c8a96b] transition cursor-pointer">
              Contact
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-2xl font-bold mb-6">
            Contact
          </h3>

          <div className="space-y-4 text-gray-400">
            <p>Mumbai, India</p>
            <p>cafeluxe@gmail.com</p>
            <p>+91 98765 43210</p>
          </div>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-2xl font-bold mb-6">
            Follow Us
          </h3>

          <div className="flex gap-5">

            <div className="bg-white/10 p-4 rounded-full hover:bg-[#c8a96b] hover:text-black transition cursor-pointer">
              <Coffee size={20} />
            </div>

            <div className="bg-white/10 p-4 rounded-full hover:bg-[#c8a96b] hover:text-black transition cursor-pointer">
              <Coffee size={20} />
            </div>

            <div className="bg-white/10 p-4 rounded-full hover:bg-[#c8a96b] hover:text-black transition cursor-pointer">
              <Coffee size={20} />
            </div>

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 mt-16 pt-6 text-center text-gray-500">
        © 2026 Cafe Luxe. All Rights Reserved.
      </div>
    </footer>
  );
}