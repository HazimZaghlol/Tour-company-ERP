import { AppSidebar } from "@/components/layout/AppSidebar";
import { Header } from "@/components/layout/Header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
    if (!context.auth.isLoggedIn || !context.auth.token) {
      console.log(context.auth);
      throw redirect({
        to: "/",
        search: {
          redirect: location.href,
        },
      });
    }
  },
});

function RouteComponent() {
  return (
    <SidebarProvider>
      <SidebarInset>
        <div className="min-h-screen flex w-full bg-background">
          <div className="flex-1 flex flex-col">
            <Header />
            <main className="flex-1 p-6 bg-gradient-to-br from-background to-accent/20">
              <Outlet />
            </main>
          </div>
        </div>
      </SidebarInset>
      <AppSidebar />
    </SidebarProvider>
  );
}
