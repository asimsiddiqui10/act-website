"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Truck, Package } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";

interface Shipment {
  id: string;
  carrier: string;
  trackingNumber: string;
  status: string;
  shippedDate: string | null;
  estimatedDelivery: string | null;
  deliveredDate: string | null;
  order: {
    orderNumber: string;
  } | null;
}

export function ShipmentList({ userId }: { userId: string }) {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/customer/shipments")
      .then((res) => res.json())
      .then((data) => {
        if (data.shipments) {
          setShipments(data.shipments);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const statusLabels: Record<string, string> = {
    PROCESSING: "Processing",
    SHIPPED: "Shipped",
    DELIVERED: "Delivered",
  };

  const statusColors: Record<string, string> = {
    PROCESSING: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    SHIPPED: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    DELIVERED: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Shipments</h2>
        <p className="text-muted-foreground">
          Track your order shipments and deliveries
        </p>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading shipments...</div>
      ) : (
        <div className="space-y-4">
          {shipments.map((shipment) => (
            <Card key={shipment.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Truck className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {shipment.carrier}
                        <span className="text-sm font-normal text-muted-foreground">
                          #{shipment.trackingNumber}
                        </span>
                      </CardTitle>
                      {shipment.order && (
                        <p className="text-sm text-muted-foreground mt-1">
                          Order: {shipment.order.orderNumber}
                        </p>
                      )}
                    </div>
                  </div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      statusColors[shipment.status] || ""
                    }`}
                  >
                    {statusLabels[shipment.status] || shipment.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  {shipment.shippedDate && (
                    <div>
                      <p className="text-sm text-muted-foreground">Shipped Date</p>
                      <p className="font-medium">
                        {format(new Date(shipment.shippedDate), "PPP")}
                      </p>
                    </div>
                  )}
                  {shipment.estimatedDelivery && (
                    <div>
                      <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                      <p className="font-medium">
                        {format(new Date(shipment.estimatedDelivery), "PPP")}
                      </p>
                    </div>
                  )}
                  {shipment.deliveredDate && (
                    <div>
                      <p className="text-sm text-muted-foreground">Delivered Date</p>
                      <p className="font-medium text-green-600">
                        {format(new Date(shipment.deliveredDate), "PPP")}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!loading && shipments.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No shipments found</p>
            <Link href="/customer/orders">
              <Button className="mt-4">View Orders</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

