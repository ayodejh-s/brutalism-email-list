import moment from "moment";
import { twMerge } from "tailwind-merge";
import clsx, { ClassValue } from "clsx";
import { toast } from "sonner";
import { topNavItems } from "./routes";
import { colors } from "./constants";

export const handleErrors = (err: any) => {
  const response = err.response;
  switch (response?.status) {
    case 500:
      if (response.data.errors) {
        Object.entries(response.data.errors).map(([value]) =>
          toast.error(value as string)
        );
      } else {
        toast.error(response.data.message);
      }
      break;

    case 400:
    case 401:
    case 404:
    case 403:
    case 422:
    case 409:
      if (response.data.data) {
        if (Array.isArray(response.data.data)) {
          response.data.data.forEach((each: any) => {
            toast.error(each.message);
          });
        } else if (typeof response.data.data === "object") {
          Object.keys(response.data.data).forEach((field) => {
            const errors = response.data.data[field];
            if (Array.isArray(errors)) {
              errors.forEach((errorMessage: any) => {
                toast.error(errorMessage);
              });
            } else {
              toast.error(errors);
            }
          });
        }
      } else if (response.data.errors) {
        Object.keys(response.data.errors).forEach((field) => {
          const errors = response.data.errors[field];
          if (Array.isArray(errors)) {
            errors.forEach((errorMessage: any) => {
              toast.error(errorMessage);
            });
          } else {
            toast.error(errors);
          }
        });
      } else {
        toast.error(response.data.message);
      }
      break;

    default:
      toast.error(err.message);
      break;
  }
};

export function numberWithCommas(x: number | string) {
  return x.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs));
}

export const convertObjectToArray = (data: Record<string, any>) => {
  const array = Object.entries(data).map(([name, value]) => ({
    value,
    label: name,
  }));
  return array || [];
};

export const formatDate = (date: string) => {
  const value = date ? moment(date).format("Do MMM, YYYY") : "-";
  return value;
};

export const formatTimeDate = (date: string | undefined | null) => {
  const value = date ? moment(date).format("Do MMM, YYYY - hh:mm A") : "-";
  return value;
};

export const formatTime = (time: string) => {
  const value = time ? moment(time, "HH:mm:ss").format("hh:mmA") : "-";
  return value;
};

export const getActiveNavFromPath = (pathname: string): number => {
  const allItems = topNavItems.flatMap((item) => {
    if (item.menus) {
      return [
        ...item.menus.map((menu) => ({
          id: menu.id,
          path: menu.path,
        })),
      ];
    }
    return item.path ? [{ id: item.id, path: item.path }] : [];
  });

  const exactMatch = allItems.find((item) => item.path === pathname);
  if (exactMatch) {
    return exactMatch.id;
  }

  const partialMatches = allItems
    .filter((item) => pathname.startsWith(item.path) && item.path !== "#")
    .sort((a, b) => b.path.length - a.path.length);

  if (partialMatches.length > 0) {
    return partialMatches[0].id;
  }

  return 1;
};

export const formatReadableKey = (text: string): string => {
  return text.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
};

export const budgetColor = (value: number): string => {
  if (value < 35) {
    return colors.danger;
  }

  if (value < 60) {
    return colors.warning;
  }

  return colors.primary;
};

export const formatTimestamp = (timestamp: string): string => {
  const now = moment();
  const date = moment(timestamp);

  const hoursDiff = now.diff(date, "hours");
  const daysDiff = now.diff(date, "days");

  if (hoursDiff < 24) {
    return date.format("h:mmA");
  }

  if (daysDiff === 1) {
    return "Yesterday";
  }

  if (daysDiff >= 2 && daysDiff < 7) {
    return `${daysDiff} days ago`;
  }

  return date.format("MMMM D");
};
