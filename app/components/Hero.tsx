export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">

      <img
        src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
        alt="Coffee"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

        <p className="text-[#c8a96b] uppercase tracking-[8px] mb-4">
          Premium Coffee Experience
        </p>

        <h1 className="text-6xl md:text-8xl font-bold leading-tight max-w-5xl">
          Crafted Coffee <br />
          Elegant Atmosphere
        </h1>

        <p className="text-gray-300 mt-6 max-w-2xl text-lg">
          Experience luxury coffee, handcrafted drinks,
          and unforgettable moments at Cafe Luxe.
        </p>

        <button className="mt-10 bg-[#c8a96b] text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300">
          Explore Menu
        </button>

      </div>
    </section>
  );
}