import { create } from 'zustand';
import data from './data.json';

export const useStore = create((set) => ({
  todos: [],
  activeCat: null,
  products: data.products,
  categories: data.categories,
  
  addTodo: (val) => set((s) => ({ todos: [val, ...s.todos] })),
  setCat: (id) => set({ activeCat: id }),
}));