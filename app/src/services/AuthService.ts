import ApiService from "./ApiService";
import type {
  IAuthProvider,
  ILoginData,
  IRegisterData,
  IUserResponse,
} from "@/models/auth";

const api = new ApiService();

export default class AuthService implements IAuthProvider {
  async register(data: IRegisterData): Promise<IUserResponse> {
    const response = await api.post<IUserResponse>("/api/register", data);
    return response;
  }

  async login(data: ILoginData): Promise<IUserResponse> {
    const response = await api.post<IUserResponse>("/api/login", data);
    return response;
  }

  async logout(): Promise<void> {
    await api.post<void>("/api/logout");
  }

  async user(): Promise<IUserResponse> {
    const response = await api.get<IUserResponse>("/api/user");
    return response;
  }
}
