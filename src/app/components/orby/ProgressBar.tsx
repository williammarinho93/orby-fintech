import { cn } from "../ui/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  color?: "primary" | "secondary" | "accent";
  label?: string;
  showPercentage?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  className,
  color = "primary",
  label,
  showPercentage = false,
}: ProgressBarProps) {
  const percentage = Math.min(
    Math.max((value / max) * 100, 0),
    100,
  );

  const colors = {
    primary: "bg-[#2D6CDF]",
    secondary: "bg-[#6C63FF]",
    accent: "bg-[#00C48C]",
  };

  return (
    <div className={cn("w-full", className)}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && (
            <span className="text-sm font-medium text-foreground">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm font-semibold text-foreground">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className="w-full h-2 bg-[#E8EAEF] rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full transition-all duration-500 ease-out rounded-full",
            colors[color],
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}