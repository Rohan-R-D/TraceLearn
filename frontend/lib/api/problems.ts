import { apiClient } from '../axios';
import { Problem } from '../../types';

export const getProblems = async (topic?: string, difficulty?: string, status?: string): Promise<Problem[]> => {
  const response = await apiClient.get('/problems', { params: { topic, difficulty, status } });
  return response.data;
};

export const getProblem = async (id: string): Promise<Problem> => {
  const response = await apiClient.get(`/problems/${id}`);
  return response.data;
};
