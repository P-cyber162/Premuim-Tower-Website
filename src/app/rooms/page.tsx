import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Rooms & Pricing",
};

export default function RoomsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="max-w-6xl mx-auto px-6 py-20">
          <h1 className="font-cormorant text-4xl text-gold mb-6">Rooms & Pricing</h1>
          <p className="text-cream/70">Full rooms and pricing page — coming soon.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
