const sources: Record<string, { note: string; file: string; url: string }> = {
  TerraVise: {
    note: "Clear questions go straight to a specialist tool. For ambiguous queries, the router compares MiniLM embeddings and falls back to keywords if the model is unavailable.",
    file: "router.py",
    url: "45ec35c1df355be39deab5fc62716c9332617bb2/agent/router.py#L130-L265",
  },
  quickrent: {
    note: "When two riders request the same vehicle, PostgreSQL locks the vehicle row before checking availability, calculating the price and saving the booking.",
    file: "quickrent_atomic_booking.sql",
    url: "c967d59d90f0561ece5e2e3bbdc417a4a2206f47/supabase/migrations/202612200002_quickrent_atomic_booking.sql#L63-L91",
  },
};

export function sourceNote(slug: string) {
  return Object.hasOwn(sources, slug) ? sources[slug] : undefined;
}
