import { ref } from "vue";
import AuthService from "@/services/AuthService";
import { useApiService } from "@/composables/services/useApiService";
import type {
  ILoginData,
  IRegisterData,
  IUser,
  IUserResponse,
} from "@/models/auth";
import type { ApiError } from "@/models/api";

const authService = new AuthService();
const { getToken, setToken, removeToken } = useApiService();

const user = ref<IUser | null>(null);
const isAuthenticated = ref(!!getToken());

export const useAuthService = () => {
  const loading = ref(false);
  const error = ref<ApiError | null>(null);

  const register = async (data: IRegisterData): Promise<IUserResponse> => {
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.register(data);
      setToken(response.token);
      user.value = response.user;
      isAuthenticated.value = true;
      return response;
    } catch (e) {
      error.value = e as ApiError;
      throw e;
    } finally {
      loading.value = false;
    }
  };

  const login = async (data: ILoginData): Promise<IUserResponse> => {
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.login(data);
      setToken(response.token);
      user.value = response.user;
      isAuthenticated.value = true;
      return response;
    } catch (e) {
      error.value = e as ApiError;
      throw e;
    } finally {
      loading.value = false;
    }
  };

  const logout = async (): Promise<void> => {
    loading.value = true;
    error.value = null;
    try {
      await authService.logout();
    } catch (e) {
      error.value = e as ApiError;
    } finally {
      removeToken();
      user.value = null;
      isAuthenticated.value = false;
      loading.value = false;
    }
  };

  const fetchUser = async (): Promise<void> => {
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.user();
      user.value = response.user;
      isAuthenticated.value = true;
    } catch (e) {
      error.value = e as ApiError;
      user.value = null;
      isAuthenticated.value = false;
    } finally {
      loading.value = false;
    }
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    register,
    login,
    logout,
    fetchUser,
  };
};
