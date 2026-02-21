import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/components/ui/toast";
import { AppSidebar } from "@/components/sidebar/AppSidebar";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppSidebar>{children}</AppSidebar>
      </ToastProvider>
    </AuthProvider>
  );
}
