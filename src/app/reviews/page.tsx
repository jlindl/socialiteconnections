import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ReviewsPage from "@/components/ReviewsPage";
import { Footer, StickyCTA } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Reviews | Socialite Connections",
  description: "Rated 4.9 from 490 Google reviews. Read what members say about Socialite Connections networking and social events in London.",
  robots: { index: false, follow: false },
};

export default function Reviews() {
  return (
    <>
      <Nav />
      <ReviewsPage />
      <Footer />
      <StickyCTA />
    </>
  );
}
