import { PageHeading } from "@/features/catalog/ui/catalog";
import { PopularArtists } from "@/features/catalog/ui/discovery";

export default function ArtistsPage() {
  return <main className="catalog-page">
    <PageHeading title="هنرمندان" description="با هنرمندان میلیفای و آثارشان آشنا شو." />
    <PopularArtists />
  </main>;
}
