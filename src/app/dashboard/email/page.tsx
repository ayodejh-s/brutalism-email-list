"use client";
import { Avatar, Button, Iconify, ShowWhen } from "@/src/components/elements";
import { PageWrapper } from "@/src/components/elements/pageWrapper";
import useDebounce from "@/src/hooks/useDebounce";
import { useFilterData } from "@/src/hooks/useFilterData";
import { useAppSelector } from "@/src/redux/store";
import { useEmails, useEmailsCount } from "@/src/services/email/api";
import { emailViews } from "@/src/utils/constants";
import { cn } from "@/src/utils/helpers";
import { useMemo, useState } from "react";
import EmailTable from "./_components/emailTable";
import { Checkbox } from "@mantine/core";
import { useRouter, useSearchParams } from "next/navigation";

const EmailPage = () => {
  const { filterData, setPage, updateFilter, reset } = useFilterData();
  const searchParams = useSearchParams();
  const view = searchParams.get("view") || "inbox";
  const router = useRouter();

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput);
  const { user } = useAppSelector((state) => state.user);
  const { data: emailCount } = useEmailsCount();
  const { data: emails, isLoading } = useEmails({
    search: debouncedSearch,
    view,
    ...filterData,
  });

  const emailViewFilter = useMemo(() => {
    return emailViews.map((each) => ({
      ...each,
      count: emailCount?.[each.key as keyof typeof emailCount] ?? 0,
    }));
  }, [emailCount]);

  return (
    <PageWrapper isLoading={false} toastLoading className="space-y-6">
      <section className="border border-theme-border p-4 rounded bg-white flex gap-10 h-full">
        <div className="w-56 flex-none space-y-5">
          <div className="flex items-center gap-4">
            <Avatar
              className="border border-primary bg-primary"
              color={"white"}
              firstName={user?.name || ""}
            />

            <div>
              <p className="sm_text font-semibold">{user?.name}</p>
              <p className="xs_text">{user?.email}</p>
            </div>
          </div>

          <Button
            title="Compose"
            customStyle="font-medium!"
            size="sm"
            startIcon={
              <Iconify icon="hugeicons:pencil-edit-02" className="lag_text" />
            }
          />

          <div className="space-y-1">
            {emailViewFilter.map((each) => (
              <button
                key={each.key}
                className={cn(
                  "flex items-center justify-between cursor-pointer w-full px-2 py-1.5 rounded",
                  view === each.key
                    ? "border border-theme-border bg-gray-100"
                    : "border-none hover:bg-primary/20"
                )}
                onClick={() => {
                  router.push(`?view=${each.key}`);
                  setPage(1);
                }}
                disabled={view === each.key}
              >
                <div className="flex items-center gap-3">
                  <Iconify icon={each.icon} />
                  <p className="capitalize sm_text font-medium">{each.key}</p>
                </div>

                <ShowWhen isTrue={each.count > 0}>
                  <p className="xs_text">{each.count}</p>
                </ShowWhen>
              </button>
            ))}
          </div>

          <div className="space-y-1">
            {["work", "personal", "family", "friends", "office"].map((each) => (
              <button
                key={each}
                className={cn(
                  "flex items-center justify-between cursor-pointer w-full px-2 py-1.5 rounded"
                )}
              >
                <div className="flex items-center gap-3">
                  <Iconify icon={"mynaui:label"} />
                  <p className="capitalize sm_text font-medium">{each}</p>
                </div>

                <Checkbox
                  color={"black"}
                  checked={
                    filterData?.labels?.split(",").includes(each) || false
                  }
                  onChange={() => {
                    const currentLabels = filterData?.labels
                      ? filterData.labels.split(",").filter(Boolean)
                      : [];

                    const newLabels = currentLabels.includes(each)
                      ? currentLabels.filter((label: string) => label !== each)
                      : [...currentLabels, each];

                    updateFilter({
                      ...filterData,
                      labels: newLabels.join(","),
                    });
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        <EmailTable
          data={emails?.data}
          setSearchInput={setSearchInput}
          filterData={filterData}
          isLoading={isLoading}
          pagination={emails?.pagination}
          setPage={setPage}
          reset={reset}
        />
      </section>
    </PageWrapper>
  );
};

export default EmailPage;
