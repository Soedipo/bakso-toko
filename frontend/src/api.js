// src/api.js
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api-v1";

export const login = async (credentials) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error?.message || "Login failed");
  }

  return res.json();
};
