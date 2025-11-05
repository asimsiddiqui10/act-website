"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";
import Link from "next/link";

interface PurchaseOrder {
  id: string;
  poNumber: string;
  status: string;
  totalAmount: number;
  dueDate?: string | null;
  createdAt: string;
  items: Array<{
    id: string;
    productId: string | null;
    quantity: number;
    price: number;
    notes: string | null;
  }>;
}

export function PurchaseOrderList({ userId }: { userId: string }) {
  const [pos, setPOs] = useState<PurchaseOrder[]>([]);
  const [filteredPOs, setFilteredPOs] = useState<PurchaseOrder[]>([]);
  const [status, setStatus] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/supplier/purchase-orders")
      .then((res) => res.json())
      .then((data) => {
        if (data.purchaseOrders) {
          setPOs(data.purchaseOrders);
          setFilteredPOs(data.purchaseOrders);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (status === "all") {
      setFilteredPOs(pos);
    } else {
      setFilteredPOs(pos.filter((po) => po.status === status));
    }
  }, [status, pos]);

  const statusLabels: Record<string, string> = {
    PENDING: "Pending",
    ASSIGNED: "Assigned",
    IN_PROGRESS: "In Progress",
    SHIPPED: "Shipped",
    COMPLETED: "Completed",
    CANCELLED: "Cancelled",
  };

  const statusColors: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    ASSIGNED: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    IN_PROGRESS: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    SHIPPED: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    COMPLETED: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    CANCELLED: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Purchase Orders</h2>
        <p className="text-muted-foreground">
          View and manage your assigned purchase orders
        </p>
      </div>

      <div className="flex gap-4">
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {Object.entries(statusLabels).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading purchase orders...</div>
      ) : (
        <div className="space-y-4">
          {filteredPOs.map((po) => (
            <Card key={po.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>PO #{po.poNumber}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Created on {format(new Date(po.createdAt), "PPP")}
                      {po.dueDate && (
                        <> • Due: {format(new Date(po.dueDate), "PPP")}</>
                      )}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">
                      ${po.totalAmount.toFixed(2)}
                    </div>
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium mt-1 ${
                        statusColors[po.status] || ""
                      }`}
                    >
                      {statusLabels[po.status] || po.status}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  {po.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between text-sm"
                    >
                      <span>
                        Product ID: {item.productId || "N/A"} × {item.quantity}
                        {item.notes && <span className="text-muted-foreground"> ({item.notes})</span>}
                      </span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <Link href={`/supplier/purchase-orders/${po.id}`}>
                    <Button variant="outline">View Details</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!loading && filteredPOs.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No purchase orders found
        </div>
      )}
    </div>
  );
}

