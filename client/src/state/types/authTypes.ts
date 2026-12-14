import type { UserResponse } from "./UserTypes"

export interface LoginResponse {
    accessToken: string
    expiresIn: number
    tokenType: string
    user : UserResponse
}

export interface RegisterResponse {
  merchantId: string;
  email: string;
  name: string;
  status: string
  role: string
  createdAt: string;
}

export interface RegisterRequest {
  email: string;
  name: string;
  password: string

}

export interface LoginRequest {
  email: string;
  password: string;
}
