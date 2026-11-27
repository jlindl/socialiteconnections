import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { Events, Finale, Footer, Gallery, Idea, Reviews, Rooms, StickyCTA, Ticker, Venues } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Events />
        <Idea />
        <Rooms />
        <Venues />
        <Reviews />
        <Gallery />
        <Finale />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
