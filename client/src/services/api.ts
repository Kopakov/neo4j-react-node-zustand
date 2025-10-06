import axios from 'axios';
import { ChatResponse, Entity, GraphData } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const chatApi = {
  sendMessage: async (message: string, conversationHistory: any[] = []): Promise<ChatResponse> => {
    const response = await api.post('/chat/message', {
      message,
      conversationHistory,
    });
    return response.data;
  },

  getConversationHistory: async (conversationId: string) => {
    const response = await api.get(`/chat/history/${conversationId}`);
    return response.data;
  },
};

export const entityApi = {
  getEntity: async (id: string, limit: number = 20): Promise<GraphData> => {
    const response = await api.get(`/entities/${id}?limit=${limit}`);
    return response.data;
  },

  searchEntities: async (query: string, limit: number = 10): Promise<{ entities: Entity[] }> => {
    const response = await api.get(`/entities/search/${encodeURIComponent(query)}?limit=${limit}`);
    return response.data;
  },

  getRandomEntities: async (limit: number = 10): Promise<{ entities: Entity[] }> => {
    const response = await api.get(`/entities/random?limit=${limit}`);
    return response.data;
  },

  executeQuery: async (query: string, parameters: Record<string, any> = {}): Promise<GraphData> => {
    const response = await api.post('/entities/query', {
      query,
      parameters,
    });
    return response.data;
  },
};

export const healthApi = {
  checkHealth: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;
