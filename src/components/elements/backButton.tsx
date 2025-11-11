import React from "react";
import { useRouter } from "nextjs-toploader/app";
import { Iconify } from "./icon";

interface Props {
  url?: string;
}

export const BackButton = ({ url }: Props) => {
  const router = useRouter();
  return (
    <div
      onClick={url ? () => router.push(url) : () => router.back()}
      className="cursor-pointer flex items-center h-9 w-max rounded-lg px-2 justify-center"
    >
      <Iconify icon="ri:arrow-drop-left-line" className="text-4xl text-theme" />
    </div>
  );
};
