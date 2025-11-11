import { FC, ReactNode } from "react";
import { Iconify } from "./icon";
import { cn } from "@/src/utils/helpers";

interface Props {
  icon: string;
  title: string;
  description: string;
  cta?: ReactNode;
}

export const EmptyContent: FC<Props> = ({ icon, title, description, cta }) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 text-center w-full max-w-sm p-6 relative overflow-hidden break-words mx-auto"
      )}
    >
      <Iconify icon={icon} className="text-7xl text-dark-primary/15" />
      <div className="space-y-1">
        <h3 className="lag_text font-bold text-dark-primary">{title}</h3>
        <p className="text-label/80 break-words whitespace-normal text-xs">
          {description}
        </p>
      </div>

      {cta && cta}
    </div>
  );
};
