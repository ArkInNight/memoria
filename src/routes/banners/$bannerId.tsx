import { createFileRoute } from "@tanstack/react-router";
import { BannerDetailPage } from "@/features/banners/banner-detail-page";
import { catalogStore } from "@/stores/catalog-store";

export const Route = createFileRoute("/banners/$bannerId")({
  component: BannerDetailPage,
  head: ({ match }) => {
    const banner = catalogStore.getBannerByInstanceId(match.params.bannerId);
    return {
      meta: [{ title: banner ? `${banner.name} · Memoria` : "Banner · Memoria" }],
    };
  },
});
