import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = ({ label, className, id, ...props }: InputProps) => (
  <div className="space-y-1.5">
    {label ? (
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
    ) : null}
    <input
      id={id}
      className={cn(
        "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100",
        className,
      )}
      {...props}
    />
  </div>
);
