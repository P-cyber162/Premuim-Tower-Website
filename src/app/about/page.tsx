import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="max-w-4xl mx-auto px-6 py-20">
          <h1 className="font-cormorant text-4xl text-gold mb-6">About Premium Tower Palace</h1>
          <p className="text-cream/70">About page content — coming soon.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
