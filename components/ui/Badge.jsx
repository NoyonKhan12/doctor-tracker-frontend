import { cn } from "@/lib/utils";

const tones = {
  blue: "bg-[#2a78d6]/10 text-[#1c5cab] dark:bg-[#3987e5]/20 dark:text-[#9cc4f2]",
  orange: "bg-[#eb6834]/10 text-[#b64517] dark:bg-[#d95926]/20 dark:text-[#f0a584]",
  aqua: "bg-[#1baf7a]/10 text-[#0d7a55] dark:bg-[#199e70]/20 dark:text-[#5fd0a8]",
  yellow: "bg-[#eda100]/15 text-[#8a5d00] dark:bg-[#c98500]/20 dark:text-[#f0c078]",
  magenta: "bg-[#e87ba4]/15 text-[#a53a63] dark:bg-[#d55181]/20 dark:text-[#f0a8c4]",
  green: "bg-[#008300]/10 text-[#006300] dark:bg-[#199e70]/20 dark:text-[#7dd087]",
  violet: "bg-[#4a3aa7]/10 text-[#3a2e86] dark:bg-[#6a5cd0]/25 dark:text-[#b9aff0]",
  red: "bg-danger-soft text-danger",
  gray: "bg-ink/[0.06] text-ink-secondary",
};

const TONE_ORDER = ["blue", "orange", "aqua", "yellow", "magenta", "green", "violet"];

export function toneFor(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) % 997;
  return TONE_ORDER[hash % TONE_ORDER.length];
}

export function Badge({ tone = "gray", className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone] || tones.gray,
        className
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
