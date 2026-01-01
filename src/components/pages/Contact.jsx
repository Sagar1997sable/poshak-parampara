export default function Contact() {
  return (
    <section className="bg-[#FBF7F2] py-28">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl font-serif text-[#4A1D24] mb-10 text-center">
          Contact Us
        </h1>

        <form className="bg-white p-10 rounded-3xl shadow-lg border border-[#E7D6B5] space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full border p-3 rounded"
          />
          <button className="bg-[#C9A24D] text-white px-6 py-3 rounded-full hover:bg-[#B08C3A]">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
