import React from "react";
import { Label } from "./label";
import clsx from "clsx";
import { ErrorMessage } from "./errorMessage";
import { useController, useFormContext } from "react-hook-form";
import { numberWithCommas } from "@/src/utils/helpers";
import { Iconify, ShowWhen } from "../elements";

interface InputProps
  extends React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  control: any;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  label?: string;
  handleShowPassword?: () => void;
  handleOnBlur?: (value: any) => void;
  handleOnChange?: (value: any) => void;
  isRequired?: boolean;
  isAmount?: boolean;
  valid?: string | null;
}

export const CustomInput = ({
  label,
  handleOnChange,
  handleShowPassword,
  isRequired,
  control,
  startIcon,
  endIcon,
  isAmount = false,
  valid = null,
  ...props
}: InputProps) => {
  const { name = "", type } = props;
  const { trigger } = useFormContext();
  const { field, fieldState } = useController({
    name,
    control,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;

    if (isAmount) {
      inputValue = inputValue.replace(/[^\d.]/g, "");
    }

    const cleaned =
      isAmount || type === "number" ? Number(inputValue) || 0 : inputValue;

    field.onChange(cleaned);
    if (typeof handleOnChange === "function") {
      handleOnChange(cleaned);
    }
  };

  const formatValue = (value: string) => {
    if (value === undefined || value === null || value === "") return "";
    return isAmount ? numberWithCommas(value) : value;
  };

  return (
    <div className={clsx(label ? "space-y-1.5" : "")}>
      <input type="text" name={name} id={name + "hidden"} className="hidden" />
      <ShowWhen isTrue={!!label}>
        <Label isRequired={isRequired}>{label}</Label>
      </ShowWhen>

      <div className="flex items-center relative w-full bg-white h-11 rounded-lg gap-1 px-3">
        <ShowWhen isTrue={!!startIcon}>
          <span className="text-label/70 mid_text">{startIcon}</span>
        </ShowWhen>

        <input
          {...props}
          id={name}
          value={formatValue(field.value)}
          autoCapitalize="none"
          onChange={handleChange}
          onBlur={() => trigger(name)}
          className="w-full outline-none xs_text! h-full py-1 px-2 bg-transparent disabled:bg-theme-gray/20 disabled:text-theme-black/60"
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

      {fieldState.error && <ErrorMessage message={fieldState.error.message} />}
    </div>
  );
};
