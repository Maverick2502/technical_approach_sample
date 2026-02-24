import { useCallback, useMemo } from "react";
import { useLocation, useSearchParams } from "react-router";

import queryString from "query-string";

export const useUrlSearchParams = <T extends Record<string, any>>(initialState: T) => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const parsedSearchParams = useMemo(
    () => ({
      ...initialState,
      ...queryString.parse(location.search, { parseNumbers: true }),
    }),
    [location.search, initialState],
  );

  const updateSearchParams = useCallback(
    (params: Partial<T>) => setSearchParams(queryString.stringify(params, { skipEmptyString: true })),
    [],
  );

  const smartUpdateSearchParams = useCallback(
    (values: Partial<T>) => {
      const currentParams = parsedSearchParams as T;
      const hasChanges = Object.entries(values).some(
        ([key, value]) => !((!value && !currentParams[key]) || currentParams[key] === value),
      );

      if (hasChanges) updateSearchParams(values);
    },
    [parsedSearchParams, updateSearchParams],
  );

  return {
    searchParams: parsedSearchParams as T,
    updateSearchParams,
    smartUpdateSearchParams,
    clearSearchParams: () => setSearchParams(""),
    hasSearchParams: searchParams.size > 0,
  };
};
