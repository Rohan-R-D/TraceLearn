import { apiClient } from '../axios';
import { UserProfile } from '../../types';

export const getProfile = async (userId: string): Promise<UserProfile> => {
  const response = await apiClient.get(`/profile/${userId}`);
  return response.data;
};

export const updateProfile = async (userId: string, data: Partial<UserProfile>) => {
  const response = await apiClient.put(`/profile/${userId}`, data);
  return response.data;
};
