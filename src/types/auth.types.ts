export interface LoginCredentials {
  username: string;
  password: string;
  id?: string;
  token?: string;
}

export interface LoginResponse {
  id?: string;
  username?: string;
  token: string;
  tokenExpiration?: {
    ticks: number;
  };
}