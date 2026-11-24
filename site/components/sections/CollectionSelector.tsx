"use client";

import { useRef, useSyncExternalStore, type KeyboardEvent } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { PERFUME_COLLECTIONS, type PerfumeLine } from "@/lib/catalog/collections";
import type { Line } from "@/lib/catalog/types";

const horizontalQuery = "(min-width: 768px)";
const subscribeOrientation = (callback: () => void) => {
  const query = matchMedia(horizontalQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};
const horizontalSnapshot = () => matchMedia(horizontalQuery).matches;

export function CollectionSelector({ value, counts, searching, onChange }: {
  value: Line;
  counts: Record<PerfumeLine, number>;
  searching: boolean;
  onChange: (line: PerfumeLine) => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const horizontal = useSyncExternalStore(subscribeOrientation, horizontalSnapshot, () => false);
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!delta && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? PERFUME_COLLECTIONS.length - 1 : (index + delta + PERFUME_COLLECTIONS.length) % PERFUME_COLLECTIONS.length;
    onChange(PERFUME_COLLECTIONS[next].line);
    refs.current[next]?.focus();
  };
  return <div role="tablist" aria-label="Categorias de perfumes" aria-orientation={horizontal ? "horizontal" : "vertical"} className="collection-choices">
    {PERFUME_COLLECTIONS.map((collection, index) => <button
      key={collection.line} id={`tab-${collection.line}`} type="button" role="tab"
      ref={node => { refs.current[index] = node; }}
      aria-label={collection.name} aria-describedby={`category-description-${collection.line}`}
      aria-selected={!searching && value === collection.line} aria-controls="vitrine-panel"
      tabIndex={value === collection.line ? 0 : -1}
      onClick={() => onChange(collection.line)} onKeyDown={event => onKey(event, index)}
      className="collection-choice"
    >
      <span className="collection-choice-name">{collection.name}</span>
      <span id={`category-description-${collection.line}`} className="collection-choice-format">{collection.format}</span>
      <span className="collection-choice-count">{counts[collection.line]} perfumes <ArrowIcon size={17} /></span>
    </button>)}
  </div>;
}
