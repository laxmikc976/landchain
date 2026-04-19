interface PriceDisplayProps {
  amount: bigint;
  currency?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function PriceDisplay({
  amount,
  currency = "TBK",
  size = "md",
  className = "",
}: PriceDisplayProps) {
  const sizeClasses = {
    sm: "text-sm font-mono font-semibold",
    md: "text-base font-mono font-bold",
    lg: "text-xl font-mono font-bold",
  };

  const formatted = Number(amount).toLocaleString();

  return (
    <span className={`${sizeClasses[size]} text-secondary ${className}`}>
      {formatted}{" "}
      <span className="text-muted-foreground font-normal text-xs">
        {currency}
      </span>
    </span>
  );
}
