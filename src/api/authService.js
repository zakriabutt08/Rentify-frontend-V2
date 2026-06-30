import api from './axiosInstance';

export const authService = {
  login: async (credentials) => {
    const response = await api.post('login', credentials);
    console.log('--- LOGIN RESPONSE DATA FROM BACKEND ---', response.data);
    
    // Extract tokens and user data based on the new backend structure
    const tokens = response.data?.tokens;
    const user = response.data?.data;
    
    if (tokens?.access) {
      console.log('✅ Access token successfully found and stored inside localStorage!', tokens.access.slice(0, 10) + '...');
      localStorage.setItem('access', tokens.access);
      if (tokens?.refresh) localStorage.setItem('refresh', tokens.refresh);
    } else {
      console.error('❌ CRITICAL ERROR: Could not find an "access" token inside the login response!', response.data);
    }
    
    // Return exclusively the user data
    return user;
  },

  register: async (userData) => {
    const response = await api.post('register/', userData);
    return response.data;
  },

  verifyOtp: async (data) => {
    const response = await api.post('verify-otp/', data);
    const tokens = response.data?.tokens;
    if (tokens?.access) {
      localStorage.setItem('access', tokens.access);
      if (tokens?.refresh) localStorage.setItem('refresh', tokens.refresh);
    }
    return response.data;
  },

  resendOtp: async (data) => {
    const response = await api.post('resend-otp/', data);
    return response.data;
  },

  forgotPassword: async (data) => {
    const response = await api.post('forgot-password/', data);
    return response.data;
  },

  verifyPasswordOtp: async (data) => {
    const response = await api.post('verify-password/', data);
    return response.data;
  },

  resetPassword: async (data) => {
    const response = await api.post('reset-password/', data);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('profile');
    return response.data?.data || response.data;
  },

  updateProfile: async (data) => {
    const response = await api.patch('update-profile', data);
    return response.data?.data || response.data;
  },

  changePassword: async (data) => {
    const response = await api.post('change-password', data);
    return response.data;
  },

  getUsers: async () => {
    const response = await api.get('users/');
    return response.data?.data || response.data;
  },

  updateUserRole: async (userId, data) => {
    const response = await api.patch(`users/${userId}/`, data);
    return response.data?.data || response.data;
  },

  deleteUser: async (userId) => {
    const response = await api.delete(`users/${userId}/`);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
  }
};
