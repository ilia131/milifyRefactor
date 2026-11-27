import { PageHeading } from "@/features/catalog/ui/catalog";
import { AlbumCollection } from "@/features/catalog/ui/discovery";

export default function AlbumsPage() {
  return <div className="catalog-page"><PageHeading title="آلبوم‌ها" /><AlbumCollection /></div>;
}
