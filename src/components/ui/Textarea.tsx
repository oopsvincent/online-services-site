import React from "react";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-semibold text-foreground/80 select-none">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          rows={4}
          className={`w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/80 focus:border-transparent transition-all duration-200 resize-none ${
            error ? "border-destructive focus:ring-destructive/80" : ""
          } ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-destructive font-medium mt-0.5">{error}</span>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export default Textarea;
