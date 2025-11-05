import { redirect } from "next/navigation";
import { getUserFromToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Package, ShoppingCart, Truck, FileText, Home } from "lucide-react";
import { CustomerDashboardContent } from "@/components/customer/dashboard-content";

const navItems = [
  { label: "Dashboard", href: "/customer/dashboard", icon: <Home className="h-4 w-4" /> },
  { label: "Shop", href: "/shop", icon: <Package className="h-4 w-4" /> },
  { label: "Orders", href: "/customer/orders", icon: <ShoppingCart className="h-4 w-4" /> },
  { label: "Shipments", href: "/customer/shipments", icon: <Truck className="h-4 w-4" /> },
  { label: "Documents", href: "/customer/documents", icon: <FileText className="h-4 w-4" /> },
];

export default async function CustomerDashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const user = await getUserFromToken(token || null);

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "CUSTOMER") {
    redirect(`/${user.role.toLowerCase()}/dashboard`);
  }

  return (
    <DashboardLayout user={user} navItems={navItems}>
      <CustomerDashboardContent userId={user.id} />
    </DashboardLayout>
  );
}

