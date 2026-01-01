export default function Checkout() {
  return (
    <section className="py-28 max-w-4xl mx-auto px-6">
      <h1 className="text-3xl font-serif mb-10">Checkout</h1>

      <form className="space-y-6">
        <input placeholder="Full Name" className="w-full border p-3 rounded" />
        <input placeholder="Phone Number" className="w-full border p-3 rounded" />
        <input placeholder="Address" className="w-full border p-3 rounded" />

        <button className="bg-[#C9A24D] text-white px-8 py-3 rounded-full">
          Place Order
        </button>
      </form>
    </section>
  );
}
