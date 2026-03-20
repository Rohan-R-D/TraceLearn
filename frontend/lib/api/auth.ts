import { apiClient } from '../axios';

export const verifyToken = async () => {
  const response = await apiClient.post('/auth/verify');
  return response.data;
};
