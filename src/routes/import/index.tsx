import { createFileRoute } from "@tanstack/react-router";
import { ImportPage } from "@/features/import/import-page";

export const Route = createFileRoute("/import/")({
  component: ImportPage,
  head: () => ({
    meta: [{ title: "Import Summons · Memoria" }],
  }),
});
