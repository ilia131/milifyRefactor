"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Artwork, Collection, PageHeading } from "@/features/catalog/ui/catalog";
import { useArtistDetailQuery } from "@/redux/services/artistApislice";

function artistSegment(value: string) {
  try {
    return encodeURIComponent(decodeURIComponent(value));
  } catch {
    return encodeURIComponent(value);
  }
}

export default function ArtistAboutPage() {
  const { artistname } = useParams<{ artistname: string }>();
  const slug = artistSegment(artistname);
  const query = useArtistDetailQuery(slug);
  const artist = query.currentData;

  return <main className="catalog-page">
    {artist && <section className="catalog-hero album-hero">
      <div className="catalog-hero-copy">
        <PageHeading title={artist.artistname} />
        <div className="catalog-actions">
          <Link className="catalog-secondary" href={`/artist/${slug}`}>پروفایل هنرمند</Link>
          <Link className="catalog-primary" href={`/artist/discography/${slug}/songs`}>آهنگ‌ها</Link>
        </div>
      </div>
      <div className="album-cover"><Artwork src={artist.profile_pic} artist /></div>
    </section>}
    <Collection title="دربارهٔ هنرمند" pending={query.isLoading} failed={query.isError}
      empty={!artist?.bio?.trim()} retry={query.refetch}>
      <div className="catalog-state whitespace-pre-line break-words leading-loose" dir="auto">{artist?.bio}</div>
    </Collection>
  </main>;
}
