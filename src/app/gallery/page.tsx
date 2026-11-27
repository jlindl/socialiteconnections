import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GalleryPage from "@/components/GalleryPage";
import { Footer, StickyCTA } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Gallery | Socialite Connections",
  description: "Photos from Socialite Connections networking evenings and parties across London.",
  robots: { index: false, follow: false },
};

export default function Gallery() {
  return (
    <>
      <Nav />
      <GalleryPage />
      <Footer />
      <StickyCTA />
    </>
  );
}
