import { redirect } from "next/navigation";
import { getUserFromToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Home, Package, Users, FileText, BarChart3, Settings } from "lucide-react";
import { AdminDashboardContent } from "@/components/admin/dashboard-content";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: <Home className="h-4 w-4" /> },
  { label: "Products", href: "/admin/products", icon: <Package className="h-4 w-4" /> },
  { label: "Orders", href: "/admin/orders", icon: <FileText className="h-4 w-4" /> },
  { label: "Users", href: "/admin/users", icon: <Users className="h-4 w-4" /> },
  { label: "Analytics", href: "/admin/analytics", icon: <BarChart3 className="h-4 w-4" /> },
  { label: "Settings", href: "/admin/settings", icon: <Settings className="h-4 w-4" /> },
];

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const user = await getUserFromToken(token || null);

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "ADMIN") {
    redirect(`/${user.role.toLowerCase()}/dashboard`);
  }

  return (
    <DashboardLayout user={user} navItems={navItems}>
      <AdminDashboardContent />
    </DashboardLayout>
  );
}

