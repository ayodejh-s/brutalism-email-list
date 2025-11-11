import React from "react";
import { Label } from "./label";
import clsx from "clsx";
import { Iconify, ShowWhen } from "../elements";
import { cn, numberWithCommas } from "@/src/utils/helpers";

interface InputProps
  extends React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  label?: string;
  handleShowPassword?: () => void;
  handleOnBlur?: (value: any) => void;
  handleOnChange: (value: any) => void;
  isRequired?: boolean;
  isAmount?: boolean;
  valid?: string | null;
  value: string;
  customStyle?: string;
}

export const TextInput = ({
  label,
  handleOnChange,
  // handleOnBlur,
  handleShowPassword,
  isRequired,
  value,
  startIcon,
  endIcon,
  isAmount = false,
  valid = null,
  type,
  customStyle,
  ...props
}: InputProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;

    if (isAmount) {
      inputValue = inputValue.replace(/[^\d.]/g, "");
    }

    const cleaned =
      isAmount || type === "number" ? Number(inputValue) || 0 : inputValue;
    handleOnChange(cleaned);
  };

  const formatValue = (value: string) => {
    if (value === undefined || value === null || value === "") return "";
    return isAmount ? numberWithCommas(value) : value;
  };

  return (
    <div className={clsx(label ? "space-y-1" : "")}>
      <input type="text" id={"hidden"} className="hidden" />
      <ShowWhen isTrue={!!label}>
        <Label isRequired={isRequired}>{label}</Label>
      </ShowWhen>

      <div
        className={cn(
          "flex items-center relative w-full border border-theme-border h-11 rounded-lg gap-1 px-3",
          customStyle
        )}
      >
        <ShowWhen isTrue={!!startIcon}>
          <span className="text-label/70 mid_text">{startIcon}</span>
        </ShowWhen>

        <input
          {...props}
          value={formatValue(value)}
          autoCapitalize="none"
          onChange={handleChange}
          className="w-full outline-none xs_text h-full py-1 px-2 bg-transparent disabled:bg-theme-gray/20 disabled:text-theme-black/60"
          autoComplete="off"
        />

        <ShowWhen isTrue={!!endIcon}>
          <span className="text-gray-400 mid_text">{endIcon}</span>
        </ShowWhen>

        <ShowWhen isTrue={!!handleShowPassword}>
          <button
            type="button"
            onClick={handleShowPassword}
            title={type === "text" ? "Hide password" : "Show password"}
          >
            <Iconify
              icon={
                type === "password" ? "oui:eye-closed" : "solar:eye-outline"
              }
              className="mid_text text-label"
            />
          </button>
        </ShowWhen>

        {valid !== null && (
          <span
            className={clsx("absolute inset-y-0 flex items-center right-3")}
          >
            {valid === "loading" && (
              <Iconify
                icon="gg:spinner"
                className="text-xl text-primary animate-spin"
              />
            )}
            {valid === "failed" && (
              <Iconify
                icon="uil:times-circle"
                className="text-lg text-red-500"
              />
            )}
            {valid === "success" && (
              <Iconify icon="uil:check" className="text-xl text-green-500" />
            )}
          </span>
        )}
      </div>
    </div>
  );
};
