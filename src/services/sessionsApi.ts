import { supabase } from '../utils/supabase';
import type { TutorSession } from '../types/tutoring';

export const getSessions = async (): Promise<TutorSession[]> => {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as TutorSession[];
};

export const getSessionById = async (
  id: number
): Promise<TutorSession | undefined> => {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data as TutorSession | undefined;
};