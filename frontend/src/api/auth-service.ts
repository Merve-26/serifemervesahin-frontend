import client from "./client";
import type { User } from "../types/user";

interface AuthResponse {
  token: string;
  user: User;
}

export async function register(
  name: string,
  email: string,
  password: string,
): Promise<User> {
  const response = await client.post("/auth/register", {
    name,
    email,
    password,
  });

  return response.data;
}

export async function login(
  email: string,
  password: string,
): Promise<AuthResponse> {
  const response = await client.post("/auth/login", {
    email,
    password,
  });

  return response.data;
}

export async function getCurrentUser(): Promise<User> {
  const response = await client.get("/auth/me");
  return response.data;
}