import { createFileRoute } from "@tanstack/react-router";
import { TravelBridge } from "@/components/travel-bridge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AERON — Global Flight & World Clocks" },
      { name: "description", content: "World clocks, flight time zones and cabin soundboard." },
      { property: "og:title", content: "AERON — Global Flight & World Clocks" },
      { property: "og:description", content: "Flight countdowns, worldwide clocks, packing checklist and cabin soundboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

// The imported AERON app is a self-contained HTML file served from public/aeron/.
function Index() {
  return (
    <>
      <iframe
        src="/aeron/index.html"
        title="AERON — Global Flight & World Clocks"
        className="fixed inset-0 h-full w-full border-0"
      />
      <TravelBridge />
    </>
  );
}
