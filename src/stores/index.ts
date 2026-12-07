import { create } from 'zustand';

type Row = { id: string; [k: string]: any };
type Store = { items: Row[]; set: (r: Row[]) => void; add: (r: Row) => void; applyChange: (p: any) => void };

const upsert = (items: Row[], r: Row) => [r, ...items.filter((i) => i.id !== r.id)];
const makeStore = () => create<Store>((set) => ({
  items: [],
  set: (items) => set({ items }),
  add: (r) => set((s) => ({ items: upsert(s.items, r) })),
  applyChange: (p) => set((s) => ({
    items: p.eventType === 'DELETE' ? s.items.filter((i) => i.id !== p.old.id) : upsert(s.items, p.new),
  })),
}));

export const useTransactions = makeStore();
export const useAccounts = makeStore();
export const useInsights = makeStore();
