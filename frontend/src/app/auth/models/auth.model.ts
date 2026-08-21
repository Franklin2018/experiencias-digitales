export type SenderRole = 'SENDER' | 'ADMIN';
export type SenderStatus = 'PENDING' | 'ACTIVE' | 'BLOCKED';

export interface SenderAuth {
  id: string;
  name: string;
  email: string;
  role: SenderRole;
  status: SenderStatus;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    sender?: SenderAuth;
  };
}

export interface RefreshResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
  };
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    status: SenderStatus;
  };
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}
