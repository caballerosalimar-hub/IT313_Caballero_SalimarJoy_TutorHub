import type { TutorSession, Category, Day } from '../types/tutoring';

type FilterOptions = {
  searchQuery: string;
  selectedCategory: Category | 'All';
  selectedDay: Day | 'All';
};

export function filterSessions(
  sessions: TutorSession[],
  filters: FilterOptions
): TutorSession[] {
  const {
    searchQuery,
    selectedCategory,
    selectedDay,
  } = filters;

  const query = searchQuery.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesSearch =
      session.subject.toLowerCase().includes(query) ||
      session.tutor.toLowerCase().includes(query) ||
      session.description.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'All' ||
      session.category === selectedCategory;

    const matchesDay =
      selectedDay === 'All' ||
      session.day === selectedDay;

    return matchesSearch && matchesCategory && matchesDay;
  });
}
