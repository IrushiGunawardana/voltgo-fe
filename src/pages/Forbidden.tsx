import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft, LifeBuoy } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Forbidden() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="bg-card border border-border/60 shadow-soft rounded-3xl overflow-hidden">
          <div className="h-2 bg-gradient-electric" />
          <div className="p-8 sm:p-12 flex flex-col items-center text-center gap-6">
            <div className="h-16 w-16 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center shadow-glow">
              <ShieldAlert size={32} />
            </div>

            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Error 403</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
                You don&apos;t have access to this area
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
                Your account is authenticated, but it lacks the required permissions to view this page. Try navigating to a section you can access or reach out to an administrator if you think this is an error.
              </p>
            </div>

            <div className="bg-secondary/40 border border-border/50 rounded-2xl px-6 py-5 text-left w-full max-w-md">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                What you can do
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                  Return to your dashboard to continue working in permitted areas.
                </li>
                <li className="flex items-start gap-2">
                  <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                  Contact the EV Charge team if you require additional privileges.
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Button asChild className="w-full sm:w-auto">
                <Link to="/">
                  <ArrowLeft size={16} />
                  Back to dashboard
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <a href="mailto:support@evcharge.com">
                  <LifeBuoy size={16} />
                  Contact support
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
