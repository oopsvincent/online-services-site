import React from "react";

export default function Loading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-background text-foreground">
      <div className="relative flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        <span className="absolute font-display font-extrabold text-[10px] text-primary">A</span>
      </div>
      <p className="text-xs text-muted-foreground mt-4 font-semibold tracking-wider uppercase animate-pulse">
        Loading Digital Systems...
      </p>
    </div>
  );
}
