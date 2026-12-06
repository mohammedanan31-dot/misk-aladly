import { sale } from "@/data/site";

/**
 * Prices in their own warm-gold colour: bold figures, the currency small beside them.
 * With `was`, the original price sits above, struck through, so the discount reads at a glance.
 */
export function Price({ value, was, className = "", badge = false }: { value: number; was?: number; className?: string; badge?: boolean }) {
  const now = (
    <span className={`price ${className}`} dir="rtl">
      <span className="price-num">{value.toLocaleString("en-US")}</span> <span className="price-cur">جنيه</span>
    </span>
  );
  if (!was || was <= value) return now;
  return (
    <span className="inline-flex flex-col items-start gap-1 rtl:items-end" dir="rtl">
      <span className="flex items-center gap-2">
        <s className="price-old" aria-label={`السعر الأصلي ${was.toLocaleString("en-US")} جنيه`}>
          {was.toLocaleString("en-US")} جنيه
        </s>
        {badge && <SaleBadge />}
      </span>
      {now}
    </span>
  );
}

/** Small red tag: "-20%". */
export function SaleBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`sale-badge ${className}`} dir="ltr" aria-label={sale.label}>
      -{sale.percent}%
    </span>
  );
}
