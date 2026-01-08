export default function TrustBar() {
  const trustItems = [
    { icon: "🏺", text: "Authentic Rajputi Craft" },
    { icon: "👩‍🎨", text: "Handmade by Artisans" },
    { icon: "⭐", text: "Premium Quality" },
    { icon: "🚚", text: "Free Shipping ₹5000+" },
    { icon: "🔒", text: "Secure Payments" },
    { icon: "↩️", text: "30-Day Returns" }
  ];

  return (
    <section className="bg-white border-b border-[#E7D6B5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 text-center py-8">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center space-y-2">
              <div className="text-2xl">{item.icon}</div>
              <span className="text-sm text-[#4A1D24] font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
