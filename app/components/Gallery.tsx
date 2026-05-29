export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93",

    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",

    "https://images.unsplash.com/photo-1511920170033-f8396924c348",

    "https://images.unsplash.com/photo-1521302080334-4bebac2763a6",
  ];

  return (
    <section className="bg-black text-white py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-[#c8a96b] uppercase tracking-[6px] mb-4">
            Gallery
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Cafe Moments
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl group"
            >

              <img
                src={image}
                alt="Coffee"
                className="w-full h-[400px] object-cover group-hover:scale-110 transition duration-700"
              />

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}