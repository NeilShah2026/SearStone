import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const SiteStateContext = createContext(null);

const EMPTY_FILTERS = { surface: null, protein: null, cuisine: null, difficulty: null, time: null };

export function SiteStateProvider({ children }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const toggleFilter = useCallback((key, value) => {
    setFilters((f) => ({ ...f, [key]: f[key] === value ? null : value }));
  }, []);

  const setFilter = useCallback((key, value) => {
    setFilters((f) => ({ ...f, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setSearch('');
    setFilters(EMPTY_FILTERS);
  }, []);

  const value = useMemo(
    () => ({ search, setSearch, filters, toggleFilter, setFilter, clearFilters }),
    [search, filters, toggleFilter, setFilter, clearFilters]
  );

  return <SiteStateContext.Provider value={value}>{children}</SiteStateContext.Provider>;
}

export function useSiteState() {
  const ctx = useContext(SiteStateContext);
  if (!ctx) throw new Error('useSiteState must be used within SiteStateProvider');
  return ctx;
}
