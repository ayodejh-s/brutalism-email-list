import { cn } from "@/src/utils/helpers";
import React from "react";
import { Button } from "./button";
import { Iconify } from "./icon";
import { ShowWhen } from "./show";

interface Props {
  children: React.ReactNode;
  className?: string;
  isLoading?: boolean;
  toastLoading?: boolean;
}
export const PageWrapper = ({
  children,
  className = "",
  isLoading = false,
  toastLoading = false,
}: Props) => {
  if (isLoading && !toastLoading) {
    return (
      <section
        className={cn(
          "gap-5 h-full flex flex-col flex-1 items-center justify-center"
        )}
      >
        <Button
          title=""
          isLoading={true}
          variant="transparent"
          size="lg"
          customStyle="w-max"
        />
      </section>
    );
  }

  return (
    <section
      className={cn("page_pad space-y-4 h-full flex flex-col", className)}
    >
      <ShowWhen isTrue={isLoading && toastLoading}>
        <div className=" bg-white absolute left-1/2 py-2 px-4 flex items-center gap-2 rounded-xl shadow-xl -translate-x-1/2 top-16  z-50">
          <div>
            <Iconify
              icon="ri:loader-2-line"
              className="text-2xl animate-spin duration-75"
            />
          </div>
          <p className="xs_text">Fetching Page Data...</p>
        </div>
      </ShowWhen>

      {children}
    </section>
  );
};
