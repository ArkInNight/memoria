import { Pie, PieChart } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { useReducedMotion, RARITY_ORDER, rarityStyle, type Rarity } from "@/shared";
import { Empty, EmptyDescription, EmptyHeader } from "@/components/ui/empty";

interface Slice {
  rarity: Rarity;
  name: string;
  value: number;
  fill: string;
}

function RarityPieChartView({ data }: { data: { rarity: Rarity; count: number }[] }) {
  const reducedMotion = useReducedMotion();
  const slices: Slice[] = RARITY_ORDER.reduce<Slice[]>((result, rarity) => {
    const item = data.find((d) => d.rarity === rarity);

    if (item?.count) {
      result.push({
        rarity,
        name: `${rarity} Star`,
        value: item.count,
        fill: rarityStyle(rarity).hex,
      });
    }

    return result;
  }, []);
  const chartConfig: ChartConfig = Object.fromEntries(
    slices.map((slice) => [
      slice.name,
      {
        label: slice.name,
        color: slice.fill,
      },
    ])
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rarity</CardTitle>
      </CardHeader>

      <CardContent>
        {slices.length > 0 ? (
          <ChartContainer config={chartConfig}>
            <PieChart>
              <Pie
                data={slices}
                dataKey="value"
                nameKey="name"
                strokeWidth={2}
                isAnimationActive={!reducedMotion}
              />

              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent nameKey="name" />} />
            </PieChart>
          </ChartContainer>
        ) : (
          <Empty className="min-h-50 p-0">
            <EmptyHeader>
              <EmptyDescription>No summon data yet.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </CardContent>
    </Card>
  );
}

export default RarityPieChartView;
