export default function About() {
  return (
    <section className="bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        <div className="overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
            alt="Cafe"
            className="rounded-3xl shadow-[0_0_60px_rgba(200,169,107,0.15)] hover:scale-105 hover:rotate-1 transition duration-700"
          />
        </div>

        <div>
          <p className="text-[#c8a96b] uppercase tracking-[6px] mb-4">
            About Cafe Luxe
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Crafted Coffee For Luxury Experience
          </h2>

          <p className="text-gray-400 text-lg leading-8 mb-8">
            At Cafe Luxe, we believe coffee is more than a drink —
            it’s an experience. From handcrafted beverages to a
            luxurious atmosphere, every detail is designed to make
            your moments unforgettable.
          </p>

          <div className="flex gap-10 mb-10">

            <div>
              <h3 className="text-4xl font-bold text-[#c8a96b]">
                10+
              </h3>

              <p className="text-gray-400 mt-2">
                Years Experience
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-[#c8a96b]">
                25k
              </h3>

              <p className="text-gray-400 mt-2">
                Happy Customers
              </p>
            </div>

          </div>

          <button className="bg-[#c8a96b] text-black px-8 py-4 rounded-full font-semibold hover:scale-105 hover:bg-[#d8b97a] transition duration-300 shadow-lg">
            Read More
          </button>
        </div>

      </div>
    </section>
  );
}