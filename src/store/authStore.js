import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: true,

      // Set access token (used by interceptor)
      setAccessToken: (token) => {
        set({ accessToken: token });
      },

      // Initialize auth state
      initialize: async () => {
        const { accessToken } = get();
        
        if (!accessToken) {
          set({ isLoading: false });
          return;
        }

        try {
          const response = await api.get('/auth/me');
          set({
            user: response.data.data.user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      // Login
      login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        const { user, accessToken, refreshToken } = response.data.data;
        
        set({
          user,
          accessToken,
          refreshToken,
          isAuthenticated: true,
          isLoading: false,
        });
        
        return response.data;
      },

      // Register
      register: async (userData) => {
        const response = await api.post('/auth/register', userData);
        const { user, accessToken, refreshToken } = response.data.data;
        
        set({
          user,
          accessToken,
          refreshToken,
          isAuthenticated: true,
          isLoading: false,
        });
        
        return response.data;
      },

      // Logout
      logout: async () => {
        try {
          const { refreshToken } = get();
          if (refreshToken) {
            await api.post('/auth/logout', { refreshToken });
          }
        } catch (error) {
          // Ignore logout errors
        }
        
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      // Update profile
      updateProfile: async (data) => {
        const response = await api.put('/auth/me', data);
        set({ user: response.data.data.user });
        return response.data;
      },

      // Change password
      changePassword: async (currentPassword, newPassword) => {
        const response = await api.put('/auth/change-password', {
          currentPassword,
          newPassword,
        });
        
        const { accessToken, refreshToken } = response.data.data;
        set({ accessToken, refreshToken });
        
        return response.data;
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    }
  )
);

// Initialize auth on app load
useAuthStore.getState().initialize();
