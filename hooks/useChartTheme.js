"use client";

import { useThemeStore } from "@/lib/useTheme";

const LIGHT = {
  grid: "#e1e0d9",
  axis: "#c3c2b7",
  tick: "#898781",
  label: "#52514e",
  series: "#2a78d6",
  slots: ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300"],
};

const DARK = {
  grid: "#2c2c2a",
  axis: "#383835",
  tick: "#a6a49e",
  label: "#c3c2b7",
  series: "#3987e5",
  slots: ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#008300"],
};

export function useChartTheme() {
  const theme = useThemeStore((state) => state.theme);
  return theme === "dark" ? DARK : LIGHT;
}

export default useChartTheme;
