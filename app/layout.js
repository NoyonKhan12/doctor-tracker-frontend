import "@/app/globals.css";
import AuthBoundary from "@/app/auth-boundary";
import ToastProvider from "@/components/ui/Toast";

export const metadata = {
  title: {
    default: "Doctor Tracker",
    template: "%s · Doctor Tracker",
  },
  description:
    "Secure administrative portal for managing doctors and their patients — dashboards, search, filters and analytics.",
  applicationName: "Doctor Tracker",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2a78d6",
};

const themeScript = `(function(){try{var t=localStorage.getItem("doctor-tracker-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-svh bg-plane font-sans text-ink antialiased">
        <ToastProvider>
          <AuthBoundary>{children}</AuthBoundary>
        </ToastProvider>
      </body>
    </html>
  );
}
