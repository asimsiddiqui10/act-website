import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";

export default function TraceabilityPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight">
            Traceability Portal
          </h1>
          <p className="mb-8 text-xl text-muted-foreground">
            Track and verify the origin and lifecycle of our products
          </p>
          
          <Card>
            <CardHeader>
              <CardTitle>Coming Soon</CardTitle>
              <CardDescription>
                The traceability portal is currently under development.
                This feature will allow you to track products through their entire lifecycle.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Please check back soon or contact us for more information.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

