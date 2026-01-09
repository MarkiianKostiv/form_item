import { create } from "zustand";
import type { Item } from "@/interfaces/item.interface";

interface FormStore {
  items: Item[];
  addItem: (item: Item) => void;
  removeItemById: (id: Item["id"]) => void;
  updateItem: (item: Item) => void;
  setItems: (items: Item[]) => void;
  clear: () => void;
}

export const useItemStore = create<FormStore>((set) => ({
  items: [],

  addItem: (item) =>
    set((state) => ({
      items: [...state.items, item],
    })),

  removeItemById: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  updateItem: (item) =>
    set((state) => ({
      items: state.items.map((it) => (it.id === item.id ? item : it)),
    })),

  setItems: (items) => set({ items }),

  clear: () => set({ items: [] }),
}));
