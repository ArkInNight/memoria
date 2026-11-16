import { EntityImage } from "@/components/ui/entity-image";
import { recentSixStar } from "@/core/summon-stats";
import type { SummonRecord } from "@/shared";

const LIMIT = 6;

/**
 * Compact "Recent 6★" strip for a banner card: small portraits of the most
 * recent 6★ summons on that banner, each labeled with its pity.
 */
function BannerRecent6Star({
  summons,
  imageUrlOf,
}: {
  summons: SummonRecord[];
  imageUrlOf: (name: string) => string | undefined;
}) {
  const recent = recentSixStar(summons, LIMIT);

  if (recent.length === 0) return null;

  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        Recent 6★
      </span>
      <ul className="flex flex-wrap gap-x-1.5 gap-y-1">
        {recent.map((summon) => (
          <li
            key={summon.id}
            title={`${summon.name} · ${summon.poolName} · Pity ${summon.pity}`}
            className="flex w-12 flex-col items-center gap-0.5"
          >
            <EntityImage
              name={summon.name}
              imageUrl={imageUrlOf(summon.name)}
              rarity={6}
              className="h-7 w-7 rounded-full"
            />
            <span className="text-[11px] font-semibold leading-none text-muted-foreground whitespace-nowrap">
              Pity {summon.pity}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { BannerRecent6Star };
