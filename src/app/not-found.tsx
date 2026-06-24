import React from "react";
import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 bg-grid-pattern text-center">
      <div className="space-y-6 max-w-md mx-auto">
        {/* Error icon badge */}
        <div className="h-16 w-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto shadow-md shadow-primary/5">
          <Search size={28} />
        </div>
        
        <div className="space-y-2">
          <p className="font-display font-extrabold text-xs tracking-widest text-primary uppercase">Error 404</p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground">Page Gone Offline</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The page you are looking for has been retired or moved. Let&apos;s redirect you back to active business strategy.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button variant="primary" className="w-full sm:w-auto gap-2">
              <Home size={16} /> Go to Homepage
            </Button>
          </Link>
          <Link href="/audit">
            <Button variant="outline" className="w-full sm:w-auto gap-2">
              Request Free Audit <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
