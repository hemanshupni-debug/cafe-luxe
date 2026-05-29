export default function Menu() {
  const items = [
    {
      name: "Cappuccino",
      price: "$12",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    },

    {
      name: "Latte",
      price: "$15",
      image:
        "https://images.unsplash.com/photo-1497636577773-f1231844b336",
    },

    {
      name: "Espresso",
      price: "$10",
      image:
        "https://images.unsplash.com/photo-1517701604599-bb29b565090c",
    },
    {
  name: "Mocha",
  price: "$18",
  image:
    "https://images.unsplash.com/photo-1511920170033-f8396924c348",
},

{
  name: "Cold Brew",
  price: "$20",
  image:
    "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
},

{
  name: "Caramel Macchiato",
  price: "$22",
  image:
    "https://images.unsplash.com/photo-1521302080334-4bebac2763a6",
},
  ];

  return (
    <section className="bg-[#0b0b0b] text-white py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-[#c8a96b] uppercase tracking-[6px] mb-4">
            Our Menu
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Popular Coffee
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-10">

          {items.map((item, index) => (
            <div
              key={index}
              className="bg-black rounded-3xl overflow-hidden group hover:-translate-y-3 transition duration-500 shadow-[0_0_40px_rgba(200,169,107,0.08)]"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-[350px] w-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-8">

                <div className="flex justify-between items-center mb-4">

                  <h3 className="text-3xl font-bold">
                    {item.name}
                  </h3>

                  <span className="text-[#c8a96b] text-2xl font-semibold">
                    {item.price}
                  </span>

                </div>

                <p className="text-gray-400 leading-7">
                  Rich aroma, premium beans, and handcrafted perfection
                  in every sip.
                </p>

                <button className="mt-6 border border-[#c8a96b] text-[#c8a96b] px-6 py-3 rounded-full hover:bg-[#c8a96b] hover:text-black transition duration-300">
                  Order Now
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}