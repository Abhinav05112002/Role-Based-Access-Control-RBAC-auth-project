export const saveAuth = (token: string, role: string, name: string) => {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
  localStorage.setItem("name", name);
};

export const getRole = (): string | null => localStorage.getItem("role");
export const getName = (): string | null => localStorage.getItem("name");
export const getToken = (): string | null => localStorage.getItem("token");

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("name");
};

export const isLoggedIn = (): boolean => !!getToken();