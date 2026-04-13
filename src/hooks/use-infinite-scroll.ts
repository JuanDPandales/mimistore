import { useState, useMemo, useCallback, useEffect, useRef } from "react";

export function useInfiniteScroll<T>(items: T[], perBatch = 12) {
  const [visibleCount, setVisibleCount] = useState(perBatch);
  const prevItemsRef = useRef(items);

  useEffect(() => {
    if (prevItemsRef.current !== items) {
      setVisibleCount(perBatch);
      prevItemsRef.current = items;
    }
  }, [items, perBatch]);

  const visibleItems = useMemo(
    () => items.slice(0, visibleCount),
    [items, visibleCount],
  );

  const hasMore = visibleCount < items.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + perBatch, items.length));
  }, [perBatch, items.length]);

  return { visibleItems, hasMore, loadMore, totalCount: items.length };
}
