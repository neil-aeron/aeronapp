import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AERON — Global Flight & World Clocks" },
      { name: "description", content: "World clocks, flight time zones and cabin soundboard." },
    ],
  }),
  component: Index,
});

// The imported AERON app is a self-contained HTML file served from public/aeron/.
function Index() {
  return (
    <iframe
      src="/aeron/index.html"
      title="AERON — Global Flight & World Clocks"
      className="fixed inset-0 h-full w-full border-0"
    />
  );
}
