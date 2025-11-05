import { redirect } from "next/navigation";
import { getUserFromToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Home, FileText, Package, MessageSquare, Upload } from "lucide-react";
import { SupplierDashboardContent } from "@/components/supplier/dashboard-content";

const navItems = [
  { label: "Dashboard", href: "/supplier/dashboard", icon: <Home className="h-4 w-4" /> },
  { label: "Purchase Orders", href: "/supplier/purchase-orders", icon: <FileText className="h-4 w-4" /> },
  { label: "Products", href: "/supplier/products", icon: <Package className="h-4 w-4" /> },
  { label: "Messages", href: "/supplier/messages", icon: <MessageSquare className="h-4 w-4" /> },
  { label: "Uploads", href: "/supplier/uploads", icon: <Upload className="h-4 w-4" /> },
];

export default async function SupplierDashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const user = await getUserFromToken(token || null);

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "SUPPLIER") {
    redirect(`/${user.role.toLowerCase()}/dashboard`);
  }

  return (
    <DashboardLayout user={user} navItems={navItems}>
      <SupplierDashboardContent userId={user.id} />
    </DashboardLayout>
  );
}

