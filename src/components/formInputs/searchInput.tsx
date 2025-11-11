import React, { ChangeEvent, useRef } from "react";
import { cn } from "@/src/utils/helpers";
import { Iconify } from "../elements";

interface Props {
  setSearchInput: (value: string, searchField?: string) => void;
  placeholder?: string;
  customStyles?: string;
  options?: { key: string; label: string }[];
}

export const SearchInput = ({
  setSearchInput,
  placeholder = "Search...",
  customStyles,
  options = [],
}: Props) => {
  const searchValue = useRef<string>("");
  const searchFieldValue = useRef<string>("");
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    searchValue.current = e.target.value;
    setSearchInput(e.target.value);
  };

  return (
    <div className="relative flex items-center w-wax border border-theme-border h-9 rounded-lg gap-1.5 px-2">
      <Iconify icon="uil:search" className="text-label/50 flex-none" />

      {options.length > 0 && (
        <select
          value={searchFieldValue.current || ""}
          onChange={(e) => {
            searchFieldValue.current = e.target.value;
            setSearchInput(searchValue.current, e.target.value);
          }}
          className="bg-lightGray w-20 h-6 outline-none rounded flex-none text-xs cursor-pointer"
        >
          <option value="">All</option>
          {options.map((option, index) => (
            <option key={index} value={option.key}>
              {option.label}
            </option>
          ))}
        </select>
      )}

      <input
        type="text"
        placeholder={placeholder}
        className={cn(
          "xs_text!  outline-none w-full focus-within:border-primary",
          customStyles
        )}
        value={searchValue.current || ""}
        onChange={handleInputChange}
      />

      {searchValue.current.length > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            searchValue.current = "";
            searchFieldValue.current = "";
            setSearchInput("");
          }}
          className="text-xl flex-none"
        >
          <Iconify icon="iconamoon:close-fill" className="text-label/50" />
        </button>
      )}
    </div>
  );
};
