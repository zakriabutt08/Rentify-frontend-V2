import api from './axiosInstance';

export const getDashboardStats = () => {
  return api.get('dashboard/stats/');
};