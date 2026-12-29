import { create } from 'zustand';
import type { Category, Day } from '../types/tutoring';

type FilterState = {
    selectedCategory: Category | 'All';
    selectedDay: Day | 'All';
    searchQuery: string;

    setCategory: (category: Category | 'All') => void;
    setDay: (day: Day | 'All') => void;
    setSearchQuery: (query: string) => void;
    resetFilters: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
    selectedCategory: 'All',
    selectedDay: 'All',
    searchQuery: '',

    setCategory: (category) => set({ selectedCategory: category }),
    setDay: (day) => set ({ selectedDay: day }),
    setSearchQuery: (query) => set({searchQuery: query }),

    resetFilters: () =>
        set ({
            selectedCategory: 'All',
            selectedDay: 'All',
            searchQuery: '',
        }),
}));