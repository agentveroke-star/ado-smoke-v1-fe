import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export interface HelloResponse {
  message: string;
  service: string;
}

export interface HealthResponse {
  status: string;
}

export interface ApiError {
  message: string;
  status?: number;
  timestamp: string;
}

class ApiService {
  private api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 5000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  async getHello(): Promise<HelloResponse> {
    try {
      const response = await this.api.get<HelloResponse>('/api/hello');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw {
          message: error.response?.data?.message || 'Failed to fetch hello message',
          status: error.response?.status,
          timestamp: new Date().toISOString(),
        } as ApiError;
      }
      throw {
        message: 'Unknown error occurred',
        timestamp: new Date().toISOString(),
      } as ApiError;
    }
  }

  async getHealth(): Promise<HealthResponse> {
    try {
      const response = await this.api.get<HealthResponse>('/api/health');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw {
          message: error.response?.data?.message || 'Failed to fetch health status',
          status: error.response?.status,
          timestamp: new Date().toISOString(),
        } as ApiError;
      }
      throw {
        message: 'Unknown error occurred',
        timestamp: new Date().toISOString(),
      } as ApiError;
    }
  }
}

export const apiService = new ApiService();
