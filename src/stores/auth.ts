import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import apiClient from '../api';
import router from '../router';

export const useAuthStore = defineStore('auth', () => {
    // Explicitly type the ref to hold a string or null
    const token = ref<string | null>(localStorage.getItem('token'));

    const isAuthenticated = computed<boolean>(() => !!token.value);

    // This function accepts a string or null
    function setToken(newToken: string | null): void {
        token.value = newToken;
        if (newToken) {
            localStorage.setItem('token', newToken);
        } else {
            localStorage.removeItem('token');
        }
    }

    // Add types to function parameters and define the return type as Promise<void>
    async function login(username: string, password: string): Promise<void> {
        try {
            // Define the expected response shape
            const response = await apiClient.post<{ token: string }>('/login', { username, password });
            setToken(response.data.token);
            await router.push('/');
        } catch (error) {
            console.error('Login failed:', error);
            alert('Login failed. Please check your credentials.');
        }
    }
    
    async function register(username: string, password: string): Promise<void> {
        try {
            await apiClient.post('/register', { username, password });
            await login(username, password);
        } catch (error) {
            console.error('Registration failed:', error);
            alert('Registration failed. Username might be taken.');
        }
    }

    function logout(): void {
        setToken(null);
        router.push('/login');
    }

    return { token, isAuthenticated, login, register, logout };
});