import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "cn";

export function NativeSelect({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="select-wrap">
      <select className={cn(className)} {...props}>
        {children}
      </select>
      <ChevronDown aria-hidden="true" className="select-icon" size={16} />
    </div>
  );
}
