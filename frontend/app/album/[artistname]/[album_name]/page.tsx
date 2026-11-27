"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Play, Search, Shuffle } from "lucide-react";
import { Artwork, Collection, PageHeading } from "@/features/catalog/ui/catalog";
import MusicRowCard from "@/components/Artist/ArtistTabs/MusicRowCard";
import { useGetAlbumDetailQuery } from "@/redux/services/artistApislice";
import { useAppDispatch } from "@/redux/hook";
import { setQueue } from "@/redux/features/playerSlice";

function decode(segment: string) {
  try { return decodeURIComponent(segment); } catch { return segment; }
}

export default function AlbumPage() {
  const { artistname, album_name } = useParams<{ artistname: string; album_name: string }>();
  const artist = decode(artistname);
  const title = decode(album_name);
  const query = useGetAlbumDetailQuery({ artist, albums: title });
  const [filter, setFilter] = useState("");
  const dispatch = useAppDispatch();
  const album = query.data;
  const songs = album?.tracks ?? [];
  const visibleSongs = songs.filter(song => (song.title ?? "").toLocaleLowerCase().includes(filter.trim().toLocaleLowerCase()));
  const playable = songs.filter(song => song.track_url);
  const playAlbum = (random: boolean) => {
    if (playable.length) dispatch(setQueue({ songs: playable, startIndex: random ? Math.floor(Math.random() * playable.length) : 0 }));
  };

  return <main className="catalog-page">
    {album && <section className="catalog-hero album-hero">
      <div className="catalog-hero-copy">
        <PageHeading title={album.title} />
        <Link className="album-artist" href={`/artist/${encodeURIComponent(artist)}`}>{artist}</Link>
        <p className="mt-2 text-white/70">{new Intl.NumberFormat("fa-IR").format(songs.length)} آهنگ
          {album.release_date && <span> · {new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date(album.release_date))}</span>}</p>
        <div className="catalog-actions">
          <button className="catalog-primary" type="button" disabled={!playable.length} onClick={() => playAlbum(false)}><Play size={17} fill="currentColor" /> پخش کامل آلبوم</button>
          <button className="catalog-secondary" type="button" disabled={!playable.length} onClick={() => playAlbum(true)}><Shuffle size={17} /> شروع تصادفی</button>
        </div>
      </div>
      <div className="album-cover"><Artwork src={album.cover} /></div>
    </section>}
    {album && songs.length > 0 && <label className="catalog-search-field">
      <Search aria-hidden="true" size={20} />
      <input type="search" value={filter} onChange={event => setFilter(event.target.value)} placeholder="جست‌وجو در قطعات آلبوم" aria-label="جست‌وجو در قطعات آلبوم" />
    </label>}
    <Collection title="قطعات آلبوم" pending={query.isLoading} failed={query.isError} empty={!visibleSongs.length} retry={query.refetch}>
      <div className="album-tracklist">{visibleSongs.map(song => <MusicRowCard key={song.unique_id}
        item={song} songs={songs} index={songs.indexOf(song)} />)}</div>
    </Collection>
  </main>;
}
