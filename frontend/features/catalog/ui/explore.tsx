"use client";

import Link from "next/link";
import { Compass, Radio, Sparkles } from "lucide-react";
import { Artwork, Collection, PageHeading } from "./catalog";
import { AlbumCollection, TrackCollection } from "./discovery";
import { useGetAllGenreQuery } from "@/redux/services/genreApiSlice";

export function GenreCollection() {
  const genres = useGetAllGenreQuery();
  return <Collection title="دسته‌بندی و ژانرهای موسیقی" pending={genres.isLoading}
    failed={genres.isError} empty={!genres.data?.length} retry={genres.refetch}>
    <div className="genre-grid">{genres.data?.map(genre => <Link key={genre.id} className="genre-tile"
      href={`/search/genre/${encodeURIComponent(genre.name)}`}>
      <strong>{genre.name}</strong>
      <Artwork src={genre.cover_image} />
    </Link>)}</div>
  </Collection>;
}

export default function ExploreCatalog() {
  return <main className="catalog-page">
    <section className="catalog-hero discover-hero">
      <div className="catalog-hero-copy">
        <PageHeading title="صدای نسل نو، فراتر از مرزها" description="ژانرهای موسیقی، آثار پرطرفدار و تازه‌ترین آهنگ‌های میلیفای را کاوش کن." />
        <div className="catalog-actions">
          <Link className="catalog-primary" href="#genres"><Compass size={17} /> مرور ژانرها</Link>
          <Link className="catalog-secondary" href="/explore/shorts">شورتز موزیک</Link>
        </div>
      </div>
      <div className="discover-mark" aria-hidden="true"><Radio size={68} strokeWidth={1.2} /></div>
    </section>
    <div id="genres"><GenreCollection /></div>
    <TrackCollection limit={5} />
    <TrackCollection fresh limit={5} />
    <AlbumCollection limit={5} />
    <Link className="catalog-hero catalog-subscription" href="/browse/trackpacks">
      <div><h2 className="text-xl font-bold">اشتراک ویژهٔ میلیفای</h2><p className="mt-2 text-white/70">امکانات و پلن‌های فعال را ببین.</p></div>
      <Sparkles size={35} aria-hidden="true" />
    </Link>
  </main>;
}
