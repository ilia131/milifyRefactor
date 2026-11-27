import { PageHeading } from "@/features/catalog/ui/catalog";
import { TrackCollection } from "@/features/catalog/ui/discovery";

export default function TracksPage() {
  return <div className="catalog-page"><PageHeading title="تازه‌های موسیقی" /><TrackCollection fresh /></div>;
}
