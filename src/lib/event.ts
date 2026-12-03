import type { MuseumEvent } from "@/schemas/event";

/** The "sources awaiting verification" note is for historical drafts only; speculative records carry the speculative notice instead. */
export const showsDraftNote = (event: Pick<MuseumEvent, "kind" | "status">) =>
  event.kind === "historical" && event.status === "draft";
