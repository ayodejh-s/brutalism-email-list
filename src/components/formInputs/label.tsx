import clsx from "clsx";
import React from "react";

interface Props {
  isRequired?: boolean;
  children: React.ReactNode;
  style?: string;
}

export const Label = ({ children, isRequired, style }: Props) => {
  return (
    <p className={clsx("xs_text font-medium text-light-2 capitalize", style)}>
      <span>{children}</span>
      {isRequired && <span className="text-danger">*</span>}
    </p>
  );
};
