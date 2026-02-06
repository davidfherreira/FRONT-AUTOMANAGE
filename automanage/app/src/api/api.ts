import axios from 'axios';
import Constants from 'expo-constants';
import { auth } from './firebase';

const apiUrl = Constants.expoConfig?.extra?.API_URL;

export const api = axios.create({
  baseURL: apiUrl,
});

// 🔐 Interceptor — adiciona token Firebase automaticamente
api.interceptors.request.use(
  async (config) => {
    const user = auth.currentUser;

    if (user) {
      const token = await user.getIdToken();

      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);
