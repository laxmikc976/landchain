import {
  ArrowRightLeft,
  FileCheck,
  ShieldCheck,
  ShieldX,
  Tag,
  X,
} from "lucide-react";
import type { Transaction, TransactionType } from "../types";
import { PriceDisplay } from "./PriceDisplay";

interface TransactionItemProps {
  transaction: Transaction;
  index?: number;
}

const txConfig: Record<
  TransactionType,
  { label: string; icon: React.ElementType; colorClass: string }
> = {
  Register: {
    label: "Registration",
    icon: FileCheck,
    colorClass: "text-primary bg-primary/10",
  },
  Transfer: {
    label: "Sale",
    icon: ArrowRightLeft,
    colorClass: "text-secondary bg-secondary/10",
  },
  List: {
    label: "Listed",
    icon: Tag,
    colorClass: "text-chart-3 bg-chart-3/10",
  },
  Delist: {
    label: "Delisted",
    icon: X,
    colorClass: "text-muted-foreground bg-muted",
  },
  Verify: {
    label: "Verified",
    icon: ShieldCheck,
    colorClass: "text-primary bg-primary/10",
  },
  Reject: {
    label: "Rejected",
    icon: ShieldX,
    colorClass: "text-destructive bg-destructive/10",
  },
};

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp);
  const d = new Date(ms > 1e15 ? ms / 1_000_000 : ms);
  return d.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
}

function shortenPrincipal(text: string): string {
  if (text.length <= 10) return text;
  return `${text.slice(0, 5)}…${text.slice(-3)}`;
}

export function TransactionItem({
  transaction,
  index = 0,
}: TransactionItemProps) {
  const config = txConfig[transaction.transactionType];
  const Icon = config.icon;

  const fromText = transaction.fromOwner?.toText();
  const toText = transaction.toOwner.toText();

  return (
    <div
      className="flex items-center gap-3 py-3 border-b border-border last:border-0 animate-fade-in"
      style={{ animationDelay: `${index * 0.06}s`, animationFillMode: "both" }}
      data-ocid={`transaction.item.${index + 1}`}
    >
      {/* Icon */}
      <div
        className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${config.colorClass}`}
      >
        <Icon className="w-4 h-4" />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-display text-sm font-semibold text-foreground">
            {config.label}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            #{transaction.parcelId.toString()}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5 flex-wrap">
          <span>{formatDate(transaction.timestamp)}</span>
          {fromText && (
            <>
              <span>·</span>
              <span className="font-mono">{shortenPrincipal(fromText)}</span>
              <span>→</span>
              <span className="font-mono">{shortenPrincipal(toText)}</span>
            </>
          )}
          {transaction.note && (
            <>
              <span>·</span>
              <span className="italic truncate max-w-32">
                {transaction.note}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Amount */}
      <div className="text-right flex-shrink-0">
        {transaction.price > 0n ? (
          <PriceDisplay amount={transaction.price} size="sm" />
        ) : (
          <span className="text-xs text-muted-foreground font-mono">—</span>
        )}
        <div className="mt-0.5">
          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary">
            Confirmed
          </span>
        </div>
      </div>
    </div>
  );
}
