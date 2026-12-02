import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import Competencies from "@/components/Competencies";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="page">
      <Hero />
      <Metrics />
      <Competencies />
      <Experience />
      <Footer />
    </main>
  );
}
