"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Receipt, FileCheck } from "lucide-react";
import { format } from "date-fns";

interface Invoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  paymentStatus: string;
  dueDate: string | null;
  fileUrl: string | null;
  createdAt: string;
  order: {
    orderNumber: string;
  } | null;
}

interface Certificate {
  id: string;
  name: string;
  fileUrl: string;
  createdAt: string;
  order: {
    orderNumber: string;
  } | null;
}

export function DocumentsList({ userId }: { userId: string }) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/customer/invoices").then((res) => res.json()),
      fetch("/api/customer/certificates").then((res) => res.json()),
    ]).then(([invoiceData, certData]) => {
      if (invoiceData.invoices) setInvoices(invoiceData.invoices);
      if (certData.certificates) setCertificates(certData.certificates);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const downloadFile = (url: string, filename: string) => {
    window.open(url, "_blank");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Documents</h2>
        <p className="text-muted-foreground">
          Download invoices and test certificates for your orders
        </p>
      </div>

      {/* Invoices */}
      <div>
        <h3 className="mb-4 text-xl font-semibold">Invoices</h3>
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : invoices.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Receipt className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No invoices available</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {invoices.map((invoice) => (
              <Card key={invoice.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Receipt className="h-5 w-5 text-primary" />
                        Invoice #{invoice.invoiceNumber}
                      </CardTitle>
                      {invoice.order && (
                        <p className="text-sm text-muted-foreground mt-1">
                          Order: {invoice.order.orderNumber}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">
                        ${invoice.amount.toFixed(2)}
                      </div>
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-medium mt-1 ${
                          invoice.paymentStatus === "PAID"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                        }`}
                      >
                        {invoice.paymentStatus}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Created: {format(new Date(invoice.createdAt), "PPP")}
                      </p>
                      {invoice.dueDate && (
                        <p className="text-sm text-muted-foreground">
                          Due: {format(new Date(invoice.dueDate), "PPP")}
                        </p>
                      )}
                    </div>
                    {invoice.fileUrl && (
                      <Button
                        variant="outline"
                        onClick={() => downloadFile(invoice.fileUrl!, `Invoice-${invoice.invoiceNumber}.pdf`)}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Test Certificates */}
      <div>
        <h3 className="mb-4 text-xl font-semibold">Test Certificates</h3>
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : certificates.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileCheck className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No certificates available</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {certificates.map((cert) => (
              <Card key={cert.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileCheck className="h-5 w-5 text-primary" />
                    {cert.name}
                  </CardTitle>
                  {cert.order && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Order: {cert.order.orderNumber}
                    </p>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                      Created: {format(new Date(cert.createdAt), "PPP")}
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => downloadFile(cert.fileUrl, cert.name)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

