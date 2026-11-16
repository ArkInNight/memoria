import { lazy, Suspense } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Rarity } from "@/shared";

/**
 * recharts lives in its own chunk so route bundles stay lean; this entry
 * resolves on first render. The fallback mirrors the final card (header +
 * aspect-video body) so the page doesn't shift while the chunk streams in.
 */
const RarityPieChartView = lazy(() => import("./rarity-pie-chart-view"));

function RarityPieChart({ data }: { data: { rarity: Rarity; count: number }[] }) {
  return (
    <Suspense
      fallback={
        <Card>
          <CardHeader>
            <CardTitle>Rarity</CardTitle>
          </CardHeader>
          <CardContent>
            <Skeleton className="aspect-video w-full" />
          </CardContent>
        </Card>
      }
    >
      <RarityPieChartView data={data} />
    </Suspense>
  );
}

export { RarityPieChart };
