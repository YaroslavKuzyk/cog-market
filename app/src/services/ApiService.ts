import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import type { ApiError, IApiProvider } from "@/models/api";
import { keysToCamel, keysToSnake } from "@/lib/caseConverter";

export default class ApiService implements IApiProvider {
  private instance: AxiosInstance;
  private static TOKEN_KEY = "auth_token";

  constructor(baseURL: string = "http://localhost:8000") {
    this.instance = axios.create({
      baseURL,
      timeout: 10000,
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    this.setupInterceptors();
  }

  static getToken(): string | null {
    return localStorage.getItem(ApiService.TOKEN_KEY);
  }

  static setToken(token: string): void {
    localStorage.setItem(ApiService.TOKEN_KEY, token);
  }

  static removeToken(): void {
    localStorage.removeItem(ApiService.TOKEN_KEY);
  }

  private setupInterceptors(): void {
    // Request interceptor - add token and convert camelCase to snake_case
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = ApiService.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        if (config.data) {
          config.data = keysToSnake(config.data);
        }
        if (config.params) {
          config.params = keysToSnake(config.params);
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor - convert snake_case to camelCase
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        if (response.data) {
          response.data = keysToCamel(response.data);
        }
        return response;
      },
      async (error) => {
        // Handle 401 Unauthorized - clear token and redirect to login
        if (error.response?.status === 401) {
          ApiService.removeToken();
          window.location.href = "/login";
          return Promise.reject(error);
        }

        // Handle 419 CSRF token mismatch - refresh CSRF and retry
        if (error.response?.status === 419) {
          await this.getCsrfCookie();
          return this.instance(error.config);
        }

        return Promise.reject(this.handleError(error));
      }
    );
  }

  private handleError(error: unknown): ApiError {
    if (axios.isAxiosError(error)) {
      return {
        message: error.response?.data?.message || error.message,
        statusCode: error.response?.status || 500,
        errors: error.response?.data?.errors,
      };
    }
    return {
      message: "An unexpected error occurred",
      statusCode: 500,
    };
  }

  async getCsrfCookie(): Promise<void> {
    await this.instance.get("/sanctum/csrf-cookie");
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.get<T>(url, config);
    return response.data;
  }

  async post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.instance.post<T>(url, data, config);
    return response.data;
  }

  async put<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.instance.put<T>(url, data, config);
    return response.data;
  }

  async patch<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.instance.patch<T>(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.delete<T>(url, config);
    return response.data;
  }
}
