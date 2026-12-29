import { sampleSessions } from '../data/sessions';
import type { TutorSession } from '../types/tutoring';

export const getSessions = async (): Promise<TutorSession[]> => {
  return sampleSessions;
};

export const getSessionById = async (
  id: number
): Promise<TutorSession | undefined> => {
  return sampleSessions.find((session) => session.id === id);
};