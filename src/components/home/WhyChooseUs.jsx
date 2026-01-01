import SectionHeading from "../ui/SectionHeading";

export default function WhyChooseUs() {
  return (
    <section className="bg-sand py-32">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          title="Why Choose Poshak Parampara"
          subtitle="More than fashion — we carry generations of pride"
        />

        <ul className="space-y-6 text-lg">
          <li>✔ Authentic Rajputi craftsmanship</li>
          <li>✔ Handmade by skilled artisans</li>
          <li>✔ Premium fabrics & materials</li>
          <li>✔ Trusted by thousands of families</li>
        </ul>
      </div>
    </section>
  );
}
