import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { CountUp } from "@/components/count-up";
import { Package, Wrench, Truck, Globe, Award, CheckCircle } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/5 to-background py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl">
              Serving the Oil & Gas Industry
              <span className="text-primary"> for Over 30 Years</span>
            </h1>
            <p className="mb-8 text-xl text-muted-foreground">
              Precision-engineered completion tools and service equipment for the oilfield industry,
              manufactured with excellence in Burleson, Texas.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="#contact">
                <Button size="lg">Contact Us</Button>
              </Link>
              <Link href="#products">
                <Button size="lg" variant="outline">
                  View Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                <CountUp end={4569} />
              </div>
              <div className="text-sm text-muted-foreground">Completed Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                <CountUp end={175} />
              </div>
              <div className="text-sm text-muted-foreground">Highly Trained Machinists</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                <CountUp end={625} />
              </div>
              <div className="text-sm text-muted-foreground">Product Categories</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                <CountUp end={25} />
              </div>
              <div className="text-sm text-muted-foreground">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold">Our Products</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Comprehensive range of downhole tools, flowline equipment, and completion systems
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Downhole Tools */}
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Downhole Tools</CardTitle>
                <CardDescription>
                  Flow control, completion, and gas lift tools for downhole operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Flow Control Tools
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Completion Tools
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Gas Lift Tools
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Flowline Equipment */}
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Flowline Equipment</CardTitle>
                <CardDescription>
                  Valves, manifolds, and treating iron for flowline operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Valves
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Manifolds
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Unions & Swivels
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Tubular Drilling */}
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Tubular Drilling</CardTitle>
                <CardDescription>
                  Drill collars, drill pipe, stabilizers, and drilling accessories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Drill Collars
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Heavy Wall Drill Pipe
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Stabilizers
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Coiled Tubing */}
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Coiled Tubing</CardTitle>
                <CardDescription>
                  Coil tubing tools and sucker rod pressure control equipment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Coil Tubing Tools
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Sucker Rod Pressure Control
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Wireline */}
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Wireline</CardTitle>
                <CardDescription>
                  Wireline tools and pressure control equipment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Wireline Tools
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Wireline Pressure Control
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Fracturing & Cementing */}
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Fracturing & Cementing</CardTitle>
                <CardDescription>
                  Stimulation equipment, cementing tools, and service units
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Stimulation Equipment
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Cementing Equipment
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Chemical Injection Units
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold">About American Completion Tools</h2>
              <p className="text-xl text-muted-foreground">
                Excellence in Manufacturing Since 1993
              </p>
            </div>

            <div className="space-y-6 text-muted-foreground">
              <p>
                Located in <strong className="text-foreground">Burleson, Texas</strong>, American
                Completion Tools (ACT) has designed and manufactured service and completion tools
                for the oil and gas industry for <strong className="text-foreground">over 30 years</strong>.
              </p>
              <p>
                We provide products such as Drillable Bridge Plugs, Frac Plugs, and Cement
                Retainers, along with Hydraulic Set Permanent and Retrievable Packers plus
                Wireline, Hydraulic, Hydro-Mechanical, and Mechanical Setting Tools.
              </p>
              <p>
                ACT has the most advanced numerically controlled machining centers available with
                highly trained machinists who take pride in producing quality products. These parts
                are machined in CNC machining centers to assure precise tolerances and repeatability.
                Service and completion tools are assembled, tested, packaged, and labeled in
                Burleson, Texas, then shipped to the customer. With an in-house hydro testing
                facility, all the products are tested in compliance with API standards.
              </p>
            </div>

            <Card className="mt-12 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Our Commitment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We commit to supporting our customers by providing superior products and services
                  thus giving them a competitive advantage in their respective markets and ensuring
                  our future as a leader in the downhole service and completion tool provider for
                  the oil and gas industry.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stocking Points */}
      <section id="locations" className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold">Our Stocking Points</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Strategically located facilities to serve you globally
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {[
              "Bakersfield, CA",
              "Bogotá, Colombia",
              "Colorado",
              "Corpus Christi, TX",
              "Dubai (UAE)",
              "Houston, TX",
              "Kilgore, TX",
              "Macau, Brazil",
              "Oklahoma City, OK",
              "Pennsylvania",
              "Stavanger (Norway)",
              "Villa Hermosa, Mexico",
              "Williston, ND",
              "Wyoming",
            ].map((location) => (
              <Card key={location} className="text-center">
                <CardContent className="pt-6">
                  <Globe className="mx-auto mb-2 h-6 w-6 text-primary" />
                  <p className="text-sm font-medium">{location}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-8 text-4xl font-bold">Resources</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Technical Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Access product specifications, datasheets, and technical documentation
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Case Studies</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Learn about successful projects and applications of our equipment
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Support Center</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Get help with installation, maintenance, and troubleshooting
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold">Contact Us</h2>
              <p className="text-muted-foreground">
                Get in touch with our team for quotes, support, or inquiries
              </p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Get Started</CardTitle>
                <CardDescription>
                  Fill out the form below or access the customer portal
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <input
                    type="text"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <input
                    type="email"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    placeholder="your.email@company.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <textarea
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    placeholder="Your message..."
                  />
                </div>
                <div className="flex gap-4">
                  <Button className="flex-1">Send Message</Button>
                  <Link href="/login">
                    <Button variant="outline">Sign In</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-4 font-semibold">American Completion Tools</h3>
              <p className="text-sm text-muted-foreground">
                Burleson, Texas
                <br />
                Serving the oil & gas industry since 1993
              </p>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#products" className="text-muted-foreground hover:text-foreground">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="#about" className="text-muted-foreground hover:text-foreground">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#locations" className="text-muted-foreground hover:text-foreground">
                    Locations
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="text-muted-foreground hover:text-foreground">
                    Sign In
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Contact</h3>
              <p className="text-sm text-muted-foreground">
                Access the customer portal to place orders and track shipments.
              </p>
              <Link href="/login" className="mt-4 inline-block">
                <Button>Sign In</Button>
              </Link>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} American Completion Tools, Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

