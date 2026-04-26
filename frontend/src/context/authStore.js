import { create } from 'zustand';

const getStoredToken = (key) =>
  sessionStorage.getItem(key) || localStorage.getItem(key);

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: getStoredToken('accessToken'),
  refreshToken: getStoredToken('refreshToken'),
  isLoggedIn: !!getStoredToken('accessToken'),

  setAuth: (user, accessToken, refreshToken, rememberMe = true) => {
    const storage = rememberMe ? localStorage : sessionStorage;
    const otherStorage = rememberMe ? sessionStorage : localStorage;

    otherStorage.removeItem('accessToken');
    otherStorage.removeItem('refreshToken');
    storage.setItem('accessToken', accessToken);
    storage.setItem('refreshToken', refreshToken);
    set({ user, accessToken, refreshToken, isLoggedIn: true });
  },

  setUser: (user) => set({ user }),

  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('refreshToken');
    set({ user: null, accessToken: null, refreshToken: null, isLoggedIn: false });
  },

  setTokens: (accessToken, refreshToken) => {
    const useSession = !!sessionStorage.getItem('refreshToken');
    const storage = useSession ? sessionStorage : localStorage;

    storage.setItem('accessToken', accessToken);
    storage.setItem('refreshToken', refreshToken);
    set({ accessToken, refreshToken });
  },
}));
