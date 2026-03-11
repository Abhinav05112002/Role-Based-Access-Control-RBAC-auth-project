import api from "./axios";
import type { LoginRequest, RegisterRequest, AuthResponse } from "../types";

export const login = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await api.post("/api/auth/login", data);
  return response.data;
};

export const register = async (data: RegisterRequest): Promise<string> => {
  const response = await api.post("/api/auth/register", data);
  return response.data;
};

export const getUserContent = async (): Promise<string> => {
  const response = await api.get("/api/user");
  return response.data;
};

export const getAdminContent = async (): Promise<string> => {
  const response = await api.get("/api/admin");
  return response.data;
};