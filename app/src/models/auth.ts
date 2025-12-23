export interface IRegisterData {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

export interface ILoginData {
  email: string;
  password: string;
}

export interface IUserResponse {
  token: string;
  user: IUser;
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface IAuthProvider {
  register(data: IRegisterData): Promise<IUserResponse>;
  login(data: ILoginData): Promise<IUserResponse>;
  logout(): Promise<void>;
  user(): Promise<IUserResponse>;
}
