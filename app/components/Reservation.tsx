export default function Reservation() {
  return (
    <section className="bg-black text-white py-24 px-6">

      <div className="max-w-5xl mx-auto bg-[#111111] border border-white/10 rounded-[40px] p-10 md:p-16 shadow-[0_0_60px_rgba(200,169,107,0.08)]">

        <div className="text-center mb-14">

          <p className="text-[#c8a96b] uppercase tracking-[6px] mb-4">
            Reservation
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Book Your Table
          </h2>

        </div>

        <form className="grid md:grid-cols-2 gap-8">

          <input
            type="text"
            placeholder="Your Name"
            className="bg-black border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-[#c8a96b] transition"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="bg-black border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-[#c8a96b] transition"
          />

          <input
            type="date"
            className="bg-black border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-[#c8a96b] transition"
          />

          <input
            type="number"
            placeholder="Guests"
            className="bg-black border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-[#c8a96b] transition"
          />

          <textarea
            placeholder="Special Request"
            rows={5}
            className="md:col-span-2 bg-black border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-[#c8a96b] transition"
          />

          <button
            className="md:col-span-2 bg-[#c8a96b] text-black py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition duration-300"
          >
            Reserve Now
          </button>

        </form>

      </div>

    </section>
  );
}