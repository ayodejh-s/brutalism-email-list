import { useCallback, useState } from "react";

export const usePasswordVisibility = () => {
  const [visibility, setVisibility] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const toggle = useCallback((field: "current" | "new" | "confirm") => {
    setVisibility((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  }, []);

  return { visibility, toggle };
};
