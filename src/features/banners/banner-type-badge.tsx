import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const BANNER_TYPE_COLOR: Record<string, string> = {
  // -700 steps: white text passes WCAG AA (5.0–5.5:1) at the 12px badge size;
  // the -600 steps measured 3.2–3.8:1.
  debut: "bg-amber-700 text-white",
  rerun: "bg-purple-600 text-white",
  limited: "bg-orange-700 text-white",
  collaboration: "bg-red-600 text-white",
  ripples: "bg-cyan-700 text-white",
  promise: "bg-emerald-700 text-white",
  revelation: "bg-emerald-700 text-white",
  boon: "bg-emerald-700 text-white",
  invitation: "bg-emerald-700 text-white",
  covenant: "bg-emerald-700 text-white",
  snow: "bg-emerald-700 text-white",
  yearning: "bg-emerald-700 text-white",
  beginner: "bg-teal-700 text-white",
  standard: "bg-gray-600 text-white",
};

function BannerTypeBadge({ type, className }: { type?: string | null; className?: string }) {
  const color = BANNER_TYPE_COLOR[type ?? "other"] ?? "bg-blue-600 text-white";
  return <Badge className={cn(color, className)}>{(type ?? "other").replace("-", " ")}</Badge>;
}

export { BannerTypeBadge };
