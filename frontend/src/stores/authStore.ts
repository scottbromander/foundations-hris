import { create } from "zustand";
import { api, ApiError } from "services/api";
import type {
  User,
  LoginRequest,
  RegisterRequest,
  AuthTokens,
  AuthState,
} from "types/auth";

interface AuthActions {
  login: (credentials: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
  hydrate: () => Promise<void>;
  clearError: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  tokens: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (credentials: LoginRequest) => {
    set({ isLoading: true, error: null });
    try {
      const tokens = await api.post<AuthTokens>("/auth/login", credentials);
      localStorage.setItem("auth-tokens", JSON.stringify(tokens));
      set({ tokens, isAuthenticated: true });
      await get().fetchUser();
    } catch (e) {
      const message =
        e instanceof ApiError ? e.message : "Login failed";
      set({ error: message, isAuthenticated: false });
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (data: RegisterRequest) => {
    set({ isLoading: true, error: null });
    try {
      await api.post("/auth/register", data);
      await get().login({ email: data.email, password: data.password });
    } catch (e) {
      const message =
        e instanceof ApiError ? e.message : "Registration failed";
      set({ error: message });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: () => {
    localStorage.removeItem("auth-tokens");
    set({
      user: null,
      tokens: null,
      isAuthenticated: false,
      error: null,
    });
  },

  fetchUser: async () => {
    try {
      const user = await api.get<User>("/auth/me");
      set({ user, isAuthenticated: true });
    } catch {
      set({ user: null, isAuthenticated: false });
    }
  },

  hydrate: async () => {
    const raw = localStorage.getItem("auth-tokens");
    if (!raw) return;
    try {
      const tokens: AuthTokens = JSON.parse(raw);
      set({ tokens });
      await get().fetchUser();
    } catch {
      localStorage.removeItem("auth-tokens");
    }
  },

  clearError: () => set({ error: null }),
}));
