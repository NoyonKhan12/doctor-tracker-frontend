import { create } from "zustand";

export const useAuthStore = create((set) => ({
  token: null,
  user: null,
  hydrated: false,

  hydrate: () => {
    const token = localStorage.getItem("token");
    set({ token, hydrated: true });
    if (token) {
      import("@/lib/api")
        .then(({ default: api }) => api.get("/auth/me"))
        .then((res) => set({ user: res.data.user }))
        .catch(() => {});
    }
  },

  setAuth: (token, user) => {
    localStorage.setItem("token", token);
    set({ token, user, hydrated: true });
  },

  setUser: (user) => set({ user }),

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null, user: null });
  },
}));

export const selectIsAdmin = (state) => state.user?.role === "admin";

export default useAuthStore;
