import { createFileRoute } from "@tanstack/react-router";
import { TravelBridge } from '@/components/travel-bridge';

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AERON — Flights, Routes & Aviation" },
      { name: "description", content: "Personal flight countdowns, saved trips, route exploration, worldwide clocks, destination weather and aviation news." },
      { property: "og:title", content: "AERON — Flights, Routes & Aviation" },
      { property: "og:description", content: "Your travel deck for flight countdowns, saved flights, route maps, world clocks and aviation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

// The imported AERON app is a self-contained HTML file served from public/aeron/.
function Index() {
  return (
    <><iframe
      src="/aeron/index.html"
      title="AERON — Global Flight & World Clocks"
      className="fixed inset-0 h-full w-full border-0"
    /><TravelBridge /></>
  );
}
