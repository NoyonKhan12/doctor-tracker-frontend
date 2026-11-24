import { AlertTriangle, Info, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const tones = {
  error: { icon: AlertTriangle, box: "bg-danger-soft text-danger" },
  success: { icon: CircleCheck, box: "bg-success-soft text-success-ink" },
  info: { icon: Info, box: "bg-primary-softer text-primary-deep" },
};

export function Alert({ type = "info", title, children, className }) {
  const { icon: Icon, box } = tones[type] || tones.info;
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={cn("flex gap-3 rounded-xl px-4 py-3", box, className)}
    >
      <Icon className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden />
      <div className="text-sm">
        {title && <p className="font-medium">{title}</p>}
        {children && <div className={cn(title && "mt-0.5 opacity-80")}>{children}</div>}
      </div>
    </div>
  );
}

export default Alert;
