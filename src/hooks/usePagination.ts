import { useMemo } from "react";
import { PaginationMeta } from "../app/lib/types";

export const usePagination = (data: PaginationMeta | undefined) => {
  const result = useMemo(() => {
    if (!data) {
      return {
        total: 0,
        from: 0,
        to: 0,
        hasMore: false,
        hasPrevious: false,
        currentPage: 1,
      };
    }

    const limit = data.limit;
    const currentPage = data.page;

    return {
      total: data.total,
      from: (currentPage - 1) * limit + 1,
      to: Math.min(currentPage * limit, data.total),
      hasMore: currentPage * limit < data.total,
      hasPrevious: currentPage > 1,
      currentPage: currentPage,
    };
  }, [data]);

  return result;
};
