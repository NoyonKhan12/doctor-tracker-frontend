import { create } from "zustand";

const STORAGE_KEY = "doctor-tracker-theme";

const applyTheme = (theme) => {
  document.documentElement.classList.toggle("dark", theme === "dark");
};

const resolveInitial = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
};

export const useThemeStore = create((set) => ({
  theme: "light",

  hydrate: () => {
    const theme = resolveInitial();
    applyTheme(theme);
    set({ theme });
  },

  toggle: () => {
    const theme = useThemeStore.getState().theme === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, theme);
    applyTheme(theme);
    set({ theme });
  },
}));

export default useThemeStore;
