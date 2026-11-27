"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import { ArtistGrid, Artwork, Collection, PageHeading, SongGrid } from "@/features/catalog/ui/catalog";
import { useGetAllGenreQuery } from "@/redux/services/genreApiSlice";
import { useGetSearchQuery } from "@/redux/services/searchFilterApislice";
import { useGetShortVideoQuery } from "@/redux/services/artistApislice";
import SearchShortVideo from "@/components/Search/SearchShortVideo/SearchShortVideo";

export default function SearchPage() {
  const [input, setInput] = useState("");
  const term = input.trim();
  const [query] = useDebounce(term, 260);
  const results = useGetSearchQuery(query, { skip: !query });
  const genres = useGetAllGenreQuery(undefined, { skip: Boolean(term) });
  const shorts = useGetShortVideoQuery(undefined, { skip: Boolean(term) });
  const songs = results.currentData?.songs.results ?? [];
  const artists = results.currentData?.artists.results ?? [];
  const pending = term !== query || results.isFetching;
  return <div className="catalog-page">
    <PageHeading title="جست‌وجو" description="با نام آهنگ، هنرمند یا سبک موسیقی جست‌وجو کن." />
    <label className="catalog-search-field">
      <Search aria-hidden="true" size={22} />
      <input type="search" aria-label="جست‌وجوی موسیقی" value={input} onChange={event => setInput(event.target.value)} placeholder="نام آهنگ یا هنرمند" />
    </label>
    {term ? <>
      <Collection title="آهنگ‌ها" pending={pending} failed={results.isError} empty={!songs.length} retry={results.refetch}><SongGrid songs={songs} /></Collection>
      <Collection title="هنرمندان" pending={pending} failed={results.isError} empty={!artists.length} retry={results.refetch}><ArtistGrid artists={artists} /></Collection>
    </> : <>
      <Collection title="مرور بر اساس سبک" pending={genres.isLoading} failed={genres.isError} empty={!genres.data?.length} retry={genres.refetch}>
        <div className="catalog-grid">{genres.data?.map(genre => <Link key={genre.id} className="catalog-card" href={`/search/genre/${encodeURIComponent(genre.name)}`}>
          <Artwork src={genre.cover_image} /><span className="catalog-name">{genre.name}</span>
        </Link>)}</div>
      </Collection>
      {shorts.data?.results?.length > 0 && <SearchShortVideo title="ویدیوهای کوتاه" shortvideo={shorts.data.results.slice(0, 3)} />}
    </>}
  </div>;
}
