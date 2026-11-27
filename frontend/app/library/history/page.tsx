import { PageHeading } from "@/features/catalog/ui/catalog";
import RecentlyPlayed from "@/features/catalog/ui/history";

export default function HistoryPage() {
  return <main className="catalog-page"><PageHeading title="تاریخچهٔ پخش" /><RecentlyPlayed /></main>;
}
