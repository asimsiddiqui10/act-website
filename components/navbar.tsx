"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

export function Navbar() {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/home" className="flex items-center gap-2">
          <Image
            src="/assets/ACT-New-Logo-HD.png"
            alt="ACT Logo"
            width={120}
            height={40}
            className="h-auto w-auto"
            priority
          />
        </Link>
        
        <div className="hidden md:flex items-center gap-6">
          {/* Products Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
              Products
              <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="start" 
              className="w-[95vw] max-w-none p-8 overflow-y-auto shadow-2xl border-2 rounded-lg bg-background" 
              style={{ height: '60vh', maxHeight: '600px' }}
            >
              <div className="grid grid-cols-4 gap-8 h-full overflow-y-auto">
                {/* Column 1 */}
                <div className="space-y-8 border-r border-border pr-8">
                  <div>
                    <h4 className="font-bold text-lg mb-4 text-primary border-b border-primary/20 pb-2">DOWNHOLE TOOLS</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">FLOW CONTROL TOOLS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">COMPLETION TOOLS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">GAS LIFT TOOLS</li>
                    </ul>
                  </div>
                  
                  <div className="pt-6">
                    <h4 className="font-bold text-lg mb-4 text-primary border-b border-primary/20 pb-2">COILED TUBING TOOLS</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">COIL TUBING TOOLS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">SUCKER ROD PRESSURE CONTROL</li>
                    </ul>
                  </div>
                  
                  <div className="pt-6">
                    <h4 className="font-bold text-lg mb-4 text-primary border-b border-primary/20 pb-2">WIRELINE</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">WIRELINE TOOLS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">WIRELINE PRESSURE CONTROL</li>
                    </ul>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="space-y-8 border-r border-border pr-8">
                  <div>
                    <h4 className="font-bold text-lg mb-4 text-primary border-b border-primary/20 pb-2">FLOWLINE EQUIPMENT</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">VALVES</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">UNIONS, SWIVELS, TREATING IRON</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">TRASH/DEBRIS CATCHER</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">MANIFOLDS</li>
                    </ul>
                  </div>
                  
                  <div className="pt-6">
                    <h4 className="font-bold text-lg mb-4 text-primary border-b border-primary/20 pb-2">FRACTURING & CEMENTING</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">STIMULATION EQUIPMENT</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">CEMENTING EQUIPMENT</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">SERVICE UNIT</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">CHEMICAL INJECTION UNIT</li>
                    </ul>
                  </div>
                </div>

                {/* Column 3 */}
                <div className="space-y-8 border-r border-border pr-8">
                  <div>
                    <h4 className="font-bold text-lg mb-4 text-primary border-b border-primary/20 pb-2">TUBULAR DRILLING & CEMENTING</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">CROSSOVER CONNECTORS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">DRILL COLLARS GROOVES</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">DRILL COLLARS HARD BINDING</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">DRILL COLLARS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">DRILL PIPE PUP JOINTS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">DRILL STEM SUBS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">HEAVY WALL DRILL PIPE</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">INSIDE BLOW OUT PREVENTER</li>
                    </ul>
                  </div>
                </div>

                {/* Column 4 */}
                <div className="space-y-8">
                  <div>
                    <h4 className="font-bold text-lg mb-4 text-primary border-b border-primary/20 pb-2">TUBULAR DRILLING & CEMENTING</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">INTEGRAL BLADE STABILIZERS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">KELLY COCKS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">LIFT SUBS & LIFT PLUGS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">NON-MAGNETIC DRILL COLLARS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">PUP JOINTS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">SLEEVE TYPE STABILIZERS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">SPIRAL DRILL COLLARS</li>
                      <li className="text-muted-foreground hover:text-primary cursor-pointer transition-all duration-200 hover:pl-3 hover:font-medium">THREAD PROTECTORS</li>
                    </ul>
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">
            About Us
          </Link>
          <Link href="#resources" className="text-sm font-medium hover:text-primary transition-colors">
            Resources
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="https://employee-dashboard-act.vercel.app" target="_blank" rel="noopener noreferrer">
            <Button variant="outline">Employee Login</Button>
          </Link>
          <Link href="/traceability">
            <Button variant="outline">Traceability</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

