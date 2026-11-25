import { useMemo, useState } from "react";
import useResource from "./useResource";
import { useDebounce } from "./useDebounce";

export function usePaginatedList(url, { pageSize = 10 } = {}) {
  const [filters, setFilters] = useState({ sort: "-createdAt" });
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(filters.search || "");

  const setFilter = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(1);
  };

  const reset = () => {
    setFilters({ sort: "-createdAt" });
    setPage(1);
  };

  const params = useMemo(() => {
    const out = { page, limit: pageSize };
    for (const [key, value] of Object.entries(filters)) {
      if (!value) continue;
      out[key] = key === "search" ? debouncedSearch : value;
    }
    return out;
  }, [filters, debouncedSearch, page, pageSize]);

  const activeCount = Object.entries(filters).filter(
    ([key, value]) => value && key !== "sort"
  ).length;

  return {
    filters,
    setFilter,
    reset,
    activeCount,
    page,
    setPage,
    pageSize,
    ...useResource(url, params),
  };
}

export default usePaginatedList;
