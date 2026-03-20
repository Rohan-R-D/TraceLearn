import { apiClient } from '../axios';
import { Submission } from '../../types';

export const submitCode = async (data: { problemId: string; language: string; code: string }) => {
  const response = await apiClient.post('/submit', data);
  return response.data;
};

export const getSubmissions = async (userId: string): Promise<Submission[]> => {
  const response = await apiClient.get(`/submissions`, { params: { userId } });
  return response.data;
};
