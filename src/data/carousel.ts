export interface CarouselSlide {
  id: string;
  headline: string;
  subtext: string;
  image: string;
}

export const HERO_SLIDES: CarouselSlide[] = [
  {
    id: "slide-1",
    headline: "Dive into your next consulting role",
    subtext:
      "deepsea.ai connects exceptional strategy, operations, and analytics talent with the firms shaping tomorrow.",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1920&q=70",
  },
  {
    id: "slide-2",
    headline: "Go deeper than the job board",
    subtext:
      "Curated consulting opportunities, transparent compensation, and a community that helps you grow.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=70",
  },
  {
    id: "slide-3",
    headline: "Find firms worth your talent",
    subtext:
      "From boutique strategy shops to global advisory leaders — explore roles across every practice.",
    image:
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1920&q=70",
  },
];
