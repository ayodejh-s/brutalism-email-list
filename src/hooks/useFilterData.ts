import { useState } from "react";
import { useAppSelector } from "../redux/store";

export const useFilterData = (
  withPage: boolean = true,
  initial?: Record<string, any>
) => {
  const { itemsPerPage } = useAppSelector((state) => state.util);
  const initialvalue = {
    page: 1,
    limit: itemsPerPage,
    ...initial,
  };
  const [filterData, setFilterData] = useState<Record<string, any> | null>(
    withPage ? initialvalue : null
  );

  const updateFilter = (newFilter: Record<string, any> | null) => {
    if (!withPage) {
      return setFilterData(newFilter);
    }
    if (newFilter?.page || newFilter?.limit) {
      return setFilterData(newFilter);
    }
    setFilterData({ ...newFilter, page: 1, limit: itemsPerPage });
  };

  const setPage = (val: number) => {
    setFilterData((prev) => ({ ...prev, page: val }));
  };

  const reset = () => {
    setFilterData(withPage ? initialvalue : null);
  };

  return {
    filterData,
    updateFilter,
    setPage,
    reset,
  };
};
