import React from "react";
import { Loader2 } from "lucide-react";

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?:
      | "primary"
      | "secondary"
      | "outline"
      | "ghost"
      | "danger"
      | "fluent";
    size?: "xs" | "sm" | "md" | "icon";
    loading?: boolean;
    icon?: React.ElementType;
  }
> = ({
  children,
  variant = "fluent",
  size = "sm",
  className = "",
  loading,
  disabled,
  icon: Icon,
  ...props
}) => {
  // Modern Base Styles
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed leading-none select-none active:scale-[0.98]";

  const sizes = {
    xs: "px-2.5 py-1.5 text-xs",
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    icon: "p-2",
  };

  const variants = {
    // Primary Action - Modern Blue
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md border border-transparent",
    // Secondary / White
    secondary:
      "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-sm",
    // Ghost / Toolbar
    ghost:
      "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900",
    outline:
      "bg-transparent text-slate-700 border border-slate-300 hover:bg-slate-50",
    danger:
      "bg-rose-600 text-white hover:bg-rose-700 shadow-sm border border-transparent",
    // Fluent/Legacy (mapped to Primary)
    fluent:
      "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md border border-transparent",
  };

  const activeSize = size === "icon" ? sizes.icon : sizes[size];

  return (
    <button
      className={`${baseStyles} ${activeSize} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
      ) : (
        Icon && <Icon className={`w-4 h-4 ${children ? "mr-2" : ""}`} />
      )}
      {children}
    </button>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  title?: string;
  action?: React.ReactNode;
  noPadding?: boolean;
}> = ({ children, className = "", title, action, noPadding = false }) => (
  <div
    className={`bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}
  >
    {(title || action) && (
      <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
        {title && (
          <h3 className="text-base font-semibold text-slate-800">{title}</h3>
        )}
        {action && <div>{action}</div>}
      </div>
    )}
    <div className={noPadding ? "" : "p-6"}>{children}</div>
  </div>
);

export const Input: React.FC<
  React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    error?: string;
  }
> = ({ label, error, className = "", ...props }) => (
  <div className="mb-4 last:mb-0">
    {label && (
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
      </label>
    )}
    <input
      className={`w-full px-3 py-2 text-sm border rounded-lg transition-all outline-none focus:ring-2 focus:ring-blue-100 ${error ? "border-rose-500 focus:border-rose-500" : "border-slate-300 focus:border-blue-500 hover:border-slate-400"} ${className}`}
      {...props}
    />
    {error && (
      <p className="mt-1.5 text-xs text-rose-600 font-medium">{error}</p>
    )}
  </div>
);

export const Badge: React.FC<{
  children: React.ReactNode;
  variant?: "success" | "warning" | "error" | "info" | "default";
  onClick?: () => void;
}> = ({ children, variant = "default", onClick }) => {
  const colors = {
    success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border border-amber-200",
    error: "bg-rose-50 text-rose-700 border border-rose-200",
    info: "bg-blue-50 text-blue-700 border border-blue-200",
    default: "bg-slate-100 text-slate-700 border border-slate-200",
  };
  return (
    <span
      onClick={onClick}
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[variant]} ${onClick ? "cursor-pointer hover:opacity-80" : ""}`}
    >
      {children}
    </span>
  );
};

export const LoadingSpinner: React.FC<{
  size?: "sm" | "md" | "lg";
  className?: string;
}> = ({ size = "md", className = "" }) => {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };
  return (
    <Loader2
      className={`animate-spin text-blue-600 ${sizes[size]} ${className}`}
    />
  );
};

export const LoadingOverlay: React.FC<{ message?: string }> = ({ message }) => (
  <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-50 flex flex-col items-center justify-center pointer-events-auto">
    <LoadingSpinner size="lg" />
    {message && (
      <p className="mt-4 text-sm font-medium text-slate-600">{message}</p>
    )}
  </div>
);

export const LoadingPage: React.FC = () => (
  <div className="fixed inset-0 bg-slate-50 flex items-center justify-center z-[9999]">
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center mb-6">
        <LoadingSpinner size="lg" />
      </div>
      <h2 className="text-xl font-bold text-slate-900 mb-2">Templexa</h2>
      <p className="text-sm text-slate-500 animate-pulse">
        Initializing campaign manager...
      </p>
    </div>
  </div>
);
