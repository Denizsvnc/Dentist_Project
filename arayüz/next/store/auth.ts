import { create } from "zustand";

type User = { name: string; email: string; role: string };

type AuthState = {
  isLoggedIn: boolean;
  user: User;
  login: (userData: User) => void;
  logout: () => void;
  init: () => void;
  isSessionValid: () => boolean;
};

const AUTH_KEY = "app_auth";

const useAuth = create<AuthState>((set, get) => {
  let logoutTimer: ReturnType<typeof setTimeout> | null = null;

  function clearTimer() {
    if (logoutTimer) {
      clearTimeout(logoutTimer);
      logoutTimer = null;
    }
  }

  function startAutoLogout(expiry: number) {
    clearTimer();
    const ms = expiry - Date.now();
    if (ms <= 0) {
      get().logout();
      return;
    }
    logoutTimer = setTimeout(() => {
      get().logout();
    }, ms);
  }

  return {
    isLoggedIn: false,
    user: { name: "", email: "", role: "" } as User,

    login: (userData: User) => {
      const expiry = Date.now() + 3 * 60 * 60 * 1000; // 3 hours
      const payload = { user: userData, expiry };
      if (typeof window !== "undefined") {
        localStorage.setItem(AUTH_KEY, JSON.stringify(payload));
      }
      set({ isLoggedIn: true, user: userData });
      startAutoLogout(expiry);
    },

    logout: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem(AUTH_KEY);
      }
      clearTimer();
      set({ isLoggedIn: false, user: { name: "", email: "", role: "" } });
    },

    init: () => {
      if (typeof window === "undefined") return;
      const raw = localStorage.getItem(AUTH_KEY);
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw);
        const { user, expiry } = parsed;
        if (!expiry || Date.now() > expiry) {
          localStorage.removeItem(AUTH_KEY);
          set({ isLoggedIn: false, user: { name: "", email: "", role: "" } });
          return;
        }
        set({ isLoggedIn: true, user });
        startAutoLogout(expiry);
      } catch (e) {
        localStorage.removeItem(AUTH_KEY);
      }
    },

    isSessionValid: () => {
      if (typeof window === "undefined") return false;
      const raw = localStorage.getItem(AUTH_KEY);
      if (!raw) return false;
      try {
        const { expiry } = JSON.parse(raw);
        return Date.now() < expiry;
      } catch {
        return false;
      }
    },
  };
});

export default useAuth;
