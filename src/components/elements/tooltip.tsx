import { Tooltip } from "@mantine/core";
import clsx from "clsx";
import React, { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export const Tooltips = ({
  customStyle,
  children,
  label,
}: {
  customStyle?: string;
  children: ReactNode;
  label: string;
}) => {
  return (
    <Tooltip
      arrowOffset={28}
      arrowSize={5}
      withArrow
      className={twMerge(clsx("text-[10px] max-w-56", customStyle))}
      label={label}
      styles={{
        tooltip: {
          whiteSpace: "normal",
          fontSize: "10px",
        },
      }}
    >
      {children}
    </Tooltip>
  );
};
