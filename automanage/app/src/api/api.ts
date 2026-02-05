import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://us-central1-automanage-9eb95.cloudfunctions.net/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
