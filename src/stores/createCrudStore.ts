import { create } from "zustand";

import { PAGE_SIZE, type CrudService } from "@/services/crud";

export type FetchMode = "initial" | "refresh" | "silent";

export interface CrudState<Row, Input> {
  items: Row[];
  query: string;
  loading: boolean;
  refreshing: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  error: string | null;
  fetch: (mode?: FetchMode) => Promise<void>;
  loadMore: () => Promise<void>;
  setQuery: (q: string) => void;
  getOne: (id: string) => Promise<Row>;
  create: (input: Input) => Promise<Row>;
  update: (id: string, patch: Partial<Input>) => Promise<Row>;
  remove: (id: string) => Promise<void>;
}

const resets: (() => void)[] = [];
export const registerReset = (fn: () => void) => resets.push(fn);
/** Call on sign-out so the next user never sees the previous user's data. */
export const resetAllStores = () => resets.forEach((r) => r());

export function createCrudStore<Row extends Record<string, any>, Input>(
  service: CrudService<Row, Input>,
) {
  let req = 0; // guards against out-of-order responses (fast typing in search)
  const initial = {
    items: [] as Row[],
    query: "",
    loading: false,
    refreshing: false,
    loadingMore: false,
    hasMore: true,
    error: null as string | null,
  };

  const useStore = create<CrudState<Row, Input>>()((set, get) => ({
    ...initial,

    fetch: async (mode = "initial") => {
      const id = ++req;
      set({
        error: null,
        loading: mode === "initial",
        refreshing: mode === "refresh",
        loadingMore: false,
      });
      try {
        const rows = await service.list({
          search: get().query,
          from: 0,
          to: PAGE_SIZE - 1,
        });
        if (id !== req) return;
        set({
          items: rows,
          hasMore: rows.length === PAGE_SIZE,
          loading: false,
          refreshing: false,
        });
      } catch (e) {
        if (id !== req) return;
        set({ error: (e as Error).message, loading: false, refreshing: false });
      }
    },

    loadMore: async () => {
      const { loadingMore, hasMore, loading, refreshing, items, query } = get();
      if (loadingMore || !hasMore || loading || refreshing) return;
      const id = req;
      set({ loadingMore: true });
      try {
        const rows = await service.list({
          search: query,
          from: items.length,
          to: items.length + PAGE_SIZE - 1,
        });
        if (id !== req) return;
        set((s) => ({
          items: [...s.items, ...rows],
          hasMore: rows.length === PAGE_SIZE,
          loadingMore: false,
        }));
      } catch (e) {
        if (id === req)
          set({ error: (e as Error).message, loadingMore: false });
      }
    },

    setQuery: (query) => {
      set({ query });
      void get().fetch("silent");
    },

    getOne: (id) => service.get(id),

    create: async (input) => {
      const row = await service.create(input);
      await get().fetch("silent");
      return row;
    },

    update: async (id, patch) => {
      const row = await service.update(id, patch);
      await get().fetch("silent");
      return row;
    },

    // Optimistic: remove from the list immediately, roll back if the server refuses.
    remove: async (id) => {
      const prev = get().items;
      set({ items: prev.filter((r) => String(r[service.pk]) !== id) });
      try {
        await service.remove(id);
      } catch (e) {
        set({ items: prev });
        throw e;
      }
    },
  }));

  registerReset(() => {
    req++;
    useStore.setState({ ...initial });
  });
  return useStore;
}
