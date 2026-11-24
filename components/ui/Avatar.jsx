import { cn, avatarGradient, initials } from "@/lib/utils";

export function Avatar({ name = "", size = "md", className }) {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-lg",
  };
  return (
    <div
      aria-hidden
      className={cn(
        "flex shrink-0 select-none items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white",
        avatarGradient(name),
        sizes[size],
        className
      )}
    >
      {initials(name)}
    </div>
  );
}

export default Avatar;
