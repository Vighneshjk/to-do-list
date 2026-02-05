
import { Task, User, TaskStatus, TaskPriority } from '../types';

const STORAGE_KEYS = {
  TASKS: 'smart_task_pro_tasks',
  USERS: 'smart_task_pro_users',
  SESSION: 'smart_task_pro_session'
};

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const mockApi = {
  auth: {
    login: async (email: string, password: string): Promise<{ user: User, token: string }> => {
      await delay(800);
      const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
      let user = users.find(u => u.email === email);

      if (!user && email === 'admin@taskpro.com' && password === 'admin123') {
        user = { id: 'admin-1', email, name: 'Admin User', role: 'ADMIN' };
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([...users, user]));
      } else if (!user) {
        throw new Error('Invalid credentials');
      }

      const token = btoa(JSON.stringify({ id: user.id, exp: Date.now() + 86400000 }));
      return { user, token };
    },
    register: async (name: string, email: string, password: string): Promise<{ user: User, token: string }> => {
      await delay(1000);
      const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
      if (users.some(u => u.email === email)) throw new Error('User already exists');

      const newUser: User = { id: Math.random().toString(36).substr(2, 9), name, email, role: 'USER' };
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([...users, newUser]));

      const token = btoa(JSON.stringify({ id: newUser.id, exp: Date.now() + 86400000 }));
      return { user: newUser, token };
    }
  },

  tasks: {
    getAll: async (userId: string): Promise<Task[]> => {
      await delay(500);
      const allTasks: Task[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS) || '[]');
      return allTasks.filter(t => t.userId === userId);
    },
    create: async (userId: string, taskData: Partial<Task>): Promise<Task> => {
      await delay(600);
      const allTasks: Task[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS) || '[]');
      const newTask: Task = {
        id: Math.random().toString(36).substr(2, 9),
        title: taskData.title || 'Untitled Task',
        description: taskData.description || '',
        status: taskData.status || TaskStatus.PENDING,
        priority: taskData.priority || TaskPriority.MEDIUM,
        dueDate: taskData.dueDate || new Date().toISOString(),
        alarmTime: taskData.alarmTime,
        userId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify([newTask, ...allTasks]));
      return newTask;
    },
    update: async (taskId: string, updates: Partial<Task>): Promise<Task> => {
      await delay(400);
      const allTasks: Task[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS) || '[]');
      const index = allTasks.findIndex(t => t.id === taskId);
      if (index === -1) throw new Error('Task not found');

      const updatedTask = { ...allTasks[index], ...updates, updatedAt: new Date().toISOString() };
      allTasks[index] = updatedTask;
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(allTasks));
      return updatedTask;
    },
    delete: async (taskId: string): Promise<void> => {
      await delay(400);
      const allTasks: Task[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS) || '[]');
      const filtered = allTasks.filter(t => t.id !== taskId);
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(filtered));
    }
  }
};
