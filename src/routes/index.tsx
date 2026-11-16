import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/features/dashboard/dashboard-page";

export const Route = createFileRoute("/")({
  component: DashboardPage,
  head: () => ({
    meta: [{ title: "Dashboard · Memoria" }],
  }),
});
