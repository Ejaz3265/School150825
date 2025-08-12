import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "warm" | "gradient";
}

export const Section = ({ children, className, variant = "default" }: SectionProps) => {
  const variants = {
    default: "",
    warm: "bg-gradient-to-b from-secondary/10 to-accent/5",
    gradient: "bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/10"
  };

  return (
    <section className={cn(
      "py-16 px-4 sm:px-6 lg:px-8",
      variants[variant],
      className
    )}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
};