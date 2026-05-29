export default function Testimonials() {
  const reviews = [
    {
      name: "Sophia Carter",
      review:
        "Absolutely the best coffee experience I’ve ever had. The atmosphere is luxurious and relaxing.",
    },

    {
      name: "Daniel Smith",
      review:
        "Premium coffee, beautiful interior, and outstanding service. Highly recommended.",
    },

    {
      name: "Emma Wilson",
      review:
        "Cafe Luxe feels like a cinematic coffee experience. Everything is elegant and classy.",
    },
  ];

  return (
    <section className="bg-[#0b0b0b] text-white py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-[#c8a96b] uppercase tracking-[6px] mb-4">
            Testimonials
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            What Our Clients Say
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-black border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition duration-500 shadow-[0_0_40px_rgba(200,169,107,0.08)]"
            >

              <div className="text-[#c8a96b] text-5xl mb-6">
                "
              </div>

              <p className="text-gray-400 leading-8 mb-8">
                {review.review}
              </p>

              <h3 className="text-2xl font-bold">
                {review.name}
              </h3>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}