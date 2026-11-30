export interface ApiResponse<T> {
  status: string;
  data: T;
}

export interface ApiErrorResponse {
  status: string;
  error?: {
    code: string;
    message: string;
  };
  detail?: string;
}

export interface UserEntity {
  id?: number;
  email: string;
  first_name: string;
  last_name: string;
  created_at?: string;
  updated_at?: string;
}

export interface UserTokenEntity {
  id?: number;
  user_id: number;
  access_token: string;
  refresh_token: string;
  updated_at?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

export interface LoginResponse {
  user: UserEntity;
  token: UserTokenEntity;
}
