import { TQueryParam } from "@/types";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useDebouncedCallback } from "use-debounce";

export const useQueryBuilder = () => {
  const searchParams = useSearchParams();

  // Convert string → boolean | number | string
  const convertValue = (value: string): string | number | boolean => {
    if (value === "true") return true;
    if (value === "false") return false;

    const num = Number(value);
    return isNaN(num) ? value : num;
  };

  // Memoize params so they are stable
  const params = useMemo(
    () => new URLSearchParams(searchParams.toString()),
    [searchParams]
  );

  const getParam = (
    key: string,
    defaultValue?: string | number | boolean
  ): string | null => {
    const val = params.get(key);
    if (val === null && defaultValue !== undefined) return String(defaultValue);
    return val;
  };

  const debouncedSearch = useDebouncedCallback((value: string) => {
    params.set("searchTerm", value);
    window.history.replaceState(null, "", "?" + params.toString());
  }, 300);

  const setParam = (key: string, value: string | number | boolean) => {
    if (key === "searchTerm") {
      debouncedSearch(String(value));
      return;
    }
    params.set(key, value as string);
    window.history.replaceState(null, "", "?" + params.toString());
  };

  const getAllParams = (): TQueryParam[] =>
    Array.from(params.entries()).map(([name, value]) => ({
      name,
      value: convertValue(value),
    }));

  const getParamsWithKey = (
    key: string,
    defaultValue?: string | number | boolean
  ): TQueryParam | undefined => {
    const val = params.get(key);
    if (val === null) return undefined;
    return {
      name: key,
      value: val !== null ? convertValue(val) : defaultValue ?? "",
    };
  };

  return {
    getParam,
    setParam,
    getAllParams,
    getParamsWithKey,
  };
};

// ⭐ Fixed generateParams to return a stable object
export const generateParams = (args: TQueryParam[]) => {
  const params = new URLSearchParams();
  args.forEach((item) => {
    if (item?.value !== undefined && item.value !== null) {
      params.append(item.name, item.value as string);
    }
  });
  return params;
};
