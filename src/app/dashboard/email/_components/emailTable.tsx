import { PaginationMeta } from "@/src/app/lib/types";
import {
  Button,
  EmptyContent,
  Iconify,
  ShowWhen,
} from "@/src/components/elements";
import { SearchInput } from "@/src/components/formInputs";
import { usePagination } from "@/src/hooks/usePagination";
import { Email } from "@/src/services/email/interface";
import { cn, formatTimestamp } from "@/src/utils/helpers";
import { Checkbox } from "@mantine/core";
import React, { useCallback, useState } from "react";

interface Props {
  data: Email[] | undefined;
  isLoading: boolean;
  setSearchInput: React.Dispatch<React.SetStateAction<string>>;
  filterData: Record<string, any> | null;
  pagination: PaginationMeta | undefined;
  setPage: (val: number) => void;
  reset: () => void;
}

const EmailTable = ({
  data = [],
  isLoading,
  setSearchInput,
  filterData,
  pagination,
  setPage,
  reset,
}: Props) => {
  const { total, from, to, hasMore, hasPrevious, currentPage } =
    usePagination(pagination);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const isAllSelected = data.length > 0 && selectedIds.size === data.length;
  const isPartiallySelected =
    selectedIds.size > 0 && selectedIds.size < data.length;

  const toggleAll = useCallback(() => {
    if (selectedIds.size === data.length && data.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(data.map((item) => String(item.id))));
    }
  }, [data, selectedIds.size]);

  return (
    <div className="flex-1 space-y-5 overflow-hidden">
      <div className="flex items-center gap-4 justify-between">
        <h1 className="mid_text capitalize font-bold">{filterData?.view}</h1>
        <SearchInput setSearchInput={setSearchInput} />
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-end gap-6">
          <Checkbox
            color={"black"}
            aria-label="Select all rows"
            checked={isAllSelected}
            indeterminate={isPartiallySelected}
            onChange={toggleAll}
          />
          <Button
            tooltipLabel="Reset"
            variant="outlineGray"
            title=""
            startIcon={<Iconify icon="hugeicons:redo" />}
            customStyle="h-8 w-8 rounded-full p-0"
            onClick={reset}
          />
        </div>

        <div className="flex items-center gap-3">
          <p className="sm_text font-medium">
            {from} - {to} of {total}
          </p>

          <Button
            variant="outlineGray"
            title=""
            startIcon={<Iconify icon="hugeicons:arrow-left-01" />}
            customStyle="h-8 w-8 rounded-full p-0"
            disabled={!hasPrevious}
            onClick={() => setPage(currentPage - 1)}
          />
          <Button
            variant="outlineGray"
            title=""
            startIcon={<Iconify icon="hugeicons:arrow-right-01" />}
            customStyle="h-8 w-8 rounded-full p-0"
            disabled={!hasMore}
            onClick={() => setPage(currentPage + 1)}
          />
        </div>
      </div>

      <ShowWhen isTrue={isLoading}>
        <Button
          title=""
          isLoading={true}
          customStyle="w-max mx-auto mt-36"
          variant="transparent"
        />
      </ShowWhen>

      <ShowWhen isTrue={!isLoading && data.length === 0}>
        <EmptyContent
          icon={"solar:inbox-line-duotone"}
          title={""}
          description={`No ${filterData?.view} emails found`}
        />
      </ShowWhen>

      <ShowWhen isTrue={!isLoading && data.length > 0}>
        <div className="h-full overflow-auto">
          {data.map((item) => {
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-20 border-b border-theme-border py-3 pr-3"
              >
                <div className="flex-1 flex items-center gap-6">
                  <Checkbox
                    color={"black"}
                    aria-label="Select row"
                    checked={selectedIds.has(String(item.id))}
                    onChange={() => {
                      const newSelectedIds = new Set(selectedIds);
                      if (newSelectedIds.has(String(item.id))) {
                        newSelectedIds.delete(String(item.id));
                      } else {
                        newSelectedIds.add(String(item.id));
                      }
                      setSelectedIds(newSelectedIds);
                    }}
                  />

                  <Button
                    title=""
                    startIcon={
                      <Iconify
                        icon="fluent:star-48-filled"
                        className={cn(
                          item.isStarred ? "text-theme-warning" : "text-black",
                          "text-2xl"
                        )}
                      />
                    }
                    variant="transparent"
                    customStyle="w-max"
                  />

                  <div className="space-y-1">
                    <h4 className="sm_text font-semibold">{item.subject}</h4>
                    <p className="line-clamp-1 xs_text">{item.body}</p>
                  </div>
                </div>

                <div className="flex flex-none items-center gap-6">
                  <ShowWhen isTrue={item.hasAttachments}>
                    <Button
                      title=""
                      startIcon={<Iconify icon="gridicons:attachment" />}
                      variant="transparent"
                      customStyle="w-max px-0"
                    />
                  </ShowWhen>

                  <p className="sm_text">{formatTimestamp(item.timestamp)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </ShowWhen>
    </div>
  );
};

export default EmailTable;
