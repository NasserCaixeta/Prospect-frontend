import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { api, ApiError, setAccessToken } from "../../lib/api";
import type { TokenResponse, User } from "../../lib/types";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login(email: string, password: string): Promise<void>;
  logout(): void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const tokenKey = "prospect.access_token";

export function AuthProvider({ children }: PropsWithChildren) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(tokenKey));
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(token));

  useEffect(() => {
    setAccessToken(token);
    if (!token) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    api
      .get<User>("/auth/me")
      .then(setUser)
      .catch((error) => {
        if (error instanceof ApiError && error.status === 401) {
          localStorage.removeItem(tokenKey);
          setToken(null);
          setAccessToken(null);
        }
      })
      .finally(() => setIsLoading(false));
  }, [token]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isLoading,
      async login(email, password) {
        const response = await api.post<TokenResponse>("/auth/login", { email, password });
        localStorage.setItem(tokenKey, response.access_token);
        setAccessToken(response.access_token);
        setToken(response.access_token);
        setUser(await api.get<User>("/auth/me"));
      },
      logout() {
        localStorage.removeItem(tokenKey);
        setAccessToken(null);
        setToken(null);
        setUser(null);
      }
    }),
    [isLoading, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
