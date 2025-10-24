import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const apiClient = axios.create({
    baseURL: 'https://backend-theta-five-43.vercel.app/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

apiClient.interceptors.request.use(config => {
    // Pinia's 'useAuthStore' is now fully typed
    const authStore = useAuthStore();
    const token = authStore.token;
    if (token) {
        // config.headers is also typed, so TypeScript knows 'Authorization' is a valid property
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default apiClient;