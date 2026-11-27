import { PageHeading } from "@/features/catalog/ui/catalog";
import { TrackCollection } from "@/features/catalog/ui/discovery";

export default function MusicPage() {
  return <div className="catalog-page"><PageHeading title="آهنگ‌ها" /><TrackCollection fresh /><TrackCollection /></div>;
}
