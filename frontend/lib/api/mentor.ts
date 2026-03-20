import { apiClient } from '../axios';
import { MentorHint, Problem } from '../../types';

export const getHint = async (submissionId: string): Promise<MentorHint> => {
  const response = await apiClient.get('/hint', { params: { submissionId } });
  return response.data;
};

export const getNextProblem = async (userId: string): Promise<Problem> => {
  const response = await apiClient.get('/next-problem', { params: { userId } });
  return response.data;
};
