import React, { ButtonHTMLAttributes } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { Show, ShowElse, ShowWhen } from "./show";
import { Tooltip, TooltipProps } from "@mantine/core";
import { Iconify } from "./icon";

const variants = {
  primary: "bg-primary text-black border border-theme-border",
  gray: "bg-label/20 text-label",
  outline:
    "bg-white border hover:bg-primary hover:text-white border-primary text-primary",
  outlineGray:
    "bg-white border  border-theme-border  hover:bg-zinc-200 text-black",
  outlineSuccess:
    "bg-white border hover:bg-success border-success text-success hover:text-white",
  outlineDanger:
    "bg-white border hover:bg-danger border-danger text-danger hover:text-white",
  transparent: "bg-transparent text-black",
  black: "text-white bg-black",
  warning: "text-white bg-theme-warning",
  danger: "bg-danger text-white",
  success: "bg-theme-success text-white",
  purple: "bg-theme-purple text-white",
  white: "bg-white text-black",
  successFade: "bg-success text-success bg-opacity-20",
  yellowFade: "text-warning bg-opacity-20 bg-warning",
  dangerFade: "bg-danger bg-opacity-20 text-danger",
  grayFade: "bg-zinc-300 bg-opacity-20 text-zinc500",
  primaryFade: "bg-primary bg-opacity-20 text-primary",
  blackFade: "text-black bg-black bg-opacity-20",
};

const sizes = {
  nn: "text-xs! h-9",
  sm: "h-9 px-6 text-xs!",
  nm: "h-11 sub_text! px-6",
  md: "",
  lg: "",
  xl: "",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  customStyle?: string;
  size?: keyof typeof sizes;
  variant?: keyof typeof variants;
  startIcon?: React.ReactElement;
  endIcon?: React.ReactElement;
  type?: "button" | "submit";
  isLoading?: boolean;
  tooltipProps?: TooltipProps;
  tooltipLabel?: string;
  badgeNumber?: number;
}

export const Button = ({
  title,
  customStyle,
  variant = "primary",
  size = "nm",
  type = "button",
  startIcon,
  endIcon,
  isLoading = false,
  tooltipProps,
  tooltipLabel,
  badgeNumber,
  ...rest
}: ButtonProps) => {
  const buttonElement = (
    <button
      {...rest}
      type={type}
      className={twMerge(
        clsx(
          "group relative flex w-full cursor-pointer items-center justify-center gap-2 rounded transition-all duration-500 hover:gap-3 disabled:opacity-75 font-medium",
          variants[variant],
          sizes[size],
          isLoading && "cursor-not-allowed",
          customStyle
        )
      )}
    >
      {!isLoading && startIcon && (
        <div className="group-hover:inline-flex">{startIcon}</div>
      )}
      <Show>
        <ShowWhen isTrue={isLoading}>
          <div className="flex items-center gap-2">
            <div>
              <Iconify
                icon="ri:loader-2-line"
                className="text-2xl animate-spin duration-75"
              />
            </div>
            <p className="sm_text!">Loading...</p>
          </div>
        </ShowWhen>

        <ShowElse>{title}</ShowElse>
      </Show>
      <ShowWhen isTrue={!!badgeNumber}>
        <span className="absolute -top-2 -right-1 w-4.5 h-4.5 bg-red-300 flex items-center justify-center text-[10px] font-medium rounded-full">
          {badgeNumber}
        </span>
      </ShowWhen>
      {endIcon && <div className="group-hover:inline-flex">{endIcon}</div>}
    </button>
  );

  if (tooltipLabel) {
    return (
      <Tooltip
        label={tooltipLabel}
        withArrow
        styles={{
          tooltip: { fontSize: "12px" },
        }}
        {...tooltipProps}
      >
        {buttonElement}
      </Tooltip>
    );
  }

  return buttonElement;
};
