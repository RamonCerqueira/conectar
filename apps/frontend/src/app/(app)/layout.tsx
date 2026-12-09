import type { Metadata } from "next";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";
import { ChatFloatingDock } from "@/components/chat/chat-floating-dock";
import { AuthRouteGuard } from "@/components/layout/auth-route-guard";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s | Instituto Conectar",
  },
};

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "hsl(var(--background))" }}>
      <AppSidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-auto p-6" style={{ background: "hsl(var(--background-soft))" }}>
          <AuthRouteGuard>{children}</AuthRouteGuard>
        </main>
        <ChatFloatingDock />
      </div>
    </div>
  );
}
