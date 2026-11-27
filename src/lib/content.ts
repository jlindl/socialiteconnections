// All copy and facts come from Socialite Connections' own website, Instagram, Facebook and Linktree.

export const BOOK_URL = "https://allevents.in/org/socialite-connections/18779788";
export const EMAIL = "michelle@socialiteconnections.com";
export const INSTAGRAM = "https://www.instagram.com/socialite_connections/";
export const FACEBOOK = "https://www.facebook.com/socialiteconnections1";
export const LINKTREE = "https://linktr.ee/socialiteconnectionssss";

export type EventItem = {
  day?: string;
  month?: string;
  weekday?: string;
  title: string;
  room: string;
  venue?: string;
  price?: string;
  href: string;
};

export const events: EventItem[] = [
  {
    day: "24",
    month: "Dec",
    weekday: "Thu",
    title: "Xmas Eve Secret Santa Party",
    room: "Social",
    venue: "Drake & Morgan, King's Cross",
    price: "£10",
    href: "https://all.events/go/80008754610088",
  },
  { title: "Women in Business Networking", room: "Directors & Entrepreneurs", href: BOOK_URL },
  { title: "London AI Networking Event", room: "Fintech, Digital & Tech", href: BOOK_URL },
  { title: "Legal Connections®", room: "Lawyers, LegalTech & Founders", href: BOOK_URL },
  { title: "Film, TV, Music & Media", room: "Industry Professionals", href: BOOK_URL },
  { title: "London Property Networking", room: "Investors, Real Estate & PropTech", href: BOOK_URL },
  { title: "Speed Business Networking", room: "Professionals in Mayfair", href: BOOK_URL },
];

export const rooms = [
  { name: "Technology & AI", img: "/images/room-2.webp" },
  { name: "Health & Wellness", img: "/images/real-women.webp" },
  { name: "LegalTech", img: "/images/room-3.webp" },
  { name: "Fashion", img: "/images/room-5.webp" },
  { name: "Film, TV & Media", img: "/images/real-teal.webp" },
  { name: "Real Estate", img: "/images/room-4.webp" },
  { name: "BioTech", img: "/images/room-3.webp" },
  { name: "Sustainability & GreenTech", img: "/images/room-2.webp" },
  { name: "Finance & HNWI", img: "/images/hero.webp" },
  { name: "Hospitality & Travel", img: "/images/room-4.webp" },
  { name: "Neuroscience & Neurotech", img: "/images/idea-poster.webp" },
  { name: "Startups & Investors", img: "/images/room-5.webp" },
  { name: "Women in Business", img: "/images/real-women.webp" },
  { name: "International Trade", img: "/images/hero.webp" },
];

export const ticker = [
  "Technology & AI",
  "Health & Wellness",
  "LegalTech",
  "Fashion",
  "Film, TV & Media",
  "Real Estate",
  "BioTech",
  "GreenTech",
  "Finance & HNWI",
  "Hospitality",
  "Neurotech",
  "Startups & Investors",
];

export const venues = [
  { name: "Sanctum Soho Hotel", area: "Soho" },
  { name: "The Anthologist", area: "Gresham Street" },
  { name: "The Refinery CityPoint", area: "Moorgate" },
  { name: "The Drift", area: "Heron Tower" },
  { name: "Mint Leaf Lounge", area: "Bank" },
];

export const reviews = [
  {
    quote:
      "What an incredible networking hub! Socialite Connections hosted an evening where every woman felt seen, celebrated and cheered for who they are and what they do. One of the best networking events I've ever attended.",
    name: "Sharon McClatchey",
  },
  {
    quote: "Great event! Met some lovely people and connected with more West End show lovers. We are already planning to go out together.",
    name: "Marcia Gattoni",
  },
  {
    quote: "Amazing event with some great conversations! Lynn was a great host. I'll be at another gig for sure.",
    name: "Nick Carberry",
  },
  {
    quote: "Great event. Super friendly host and some great connections.",
    name: "Areesha Mansoor",
  },
];

export const gallery = [
  { src: "/images/real-teal.webp", alt: "Guests together at a Socialite Connections evening", w: 1150, h: 840 },
  { src: "/images/real-women.webp", alt: "A full room at a Socialite Connections networking event", w: 830, h: 1114 },
  { src: "/images/hero.webp", alt: "Guests networking at a London evening", w: 1202, h: 539 },
  { src: "/images/room-4.webp", alt: "Guests in conversation at a Socialite Connections event", w: 1202, h: 711 },
  { src: "/images/room-2.webp", alt: "Professionals connecting over the evening", w: 699, h: 389 },
  { src: "/images/room-3.webp", alt: "Founders and professionals meeting", w: 1196, h: 589 },
];
