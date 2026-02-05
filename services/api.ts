import { Task, User } from '../types';

const API_URL = 'http://localhost:5000/api';

const getHeaders = () => {
    const session = localStorage.getItem('smart_task_pro_session');
    const token = session ? JSON.parse(session).token : null;
    return {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
};

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'An error occurred' }));
        throw new Error(error.message || response.statusText);
    }
    return response.json();
};

export const api = {
    auth: {
        login: async (email: string, password: string): Promise<{ user: User, token: string }> => {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            return handleResponse(response);
        },
        register: async (name: string, email: string, password: string): Promise<{ user: User, token: string }> => {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });
            return handleResponse(response);
        },
        updateProfile: async (data: { name?: string; email?: string; currentPassword?: string; newPassword?: string }): Promise<{ user: User, message: string }> => {
            const response = await fetch(`${API_URL}/auth/profile`, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify(data),
            });
            return handleResponse(response);
        }
    },

    tasks: {
        getAll: async (): Promise<Task[]> => {
            const response = await fetch(`${API_URL}/tasks`, {
                headers: getHeaders(),
            });
            return handleResponse(response);
        },
        create: async (taskData: Partial<Task>): Promise<Task> => {
            const response = await fetch(`${API_URL}/tasks`, {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify(taskData),
            });
            return handleResponse(response);
        },
        update: async (taskId: string, updates: Partial<Task>): Promise<Task> => {
            const response = await fetch(`${API_URL}/tasks/${taskId}`, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify(updates),
            });
            return handleResponse(response);
        },
        delete: async (taskId: string): Promise<void> => {
            const response = await fetch(`${API_URL}/tasks/${taskId}`, {
                method: 'DELETE',
                headers: getHeaders(),
            });
            return handleResponse(response);
        }
    }
};
