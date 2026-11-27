"use client";

import Link from "next/link";
import { useState } from "react";
import { Artwork, Collection, PageHeading } from "@/features/catalog/ui/catalog";
import { useAppSelector } from "@/redux/hook";
import {
  type Artist,
  useArtistsQuery,
  useGetFavArtistsQuery,
  useAddFavArtistMutation,
  useRemoveFavArtistMutation,
} from "@/redux/services/artistApislice";

export default function FavoriteArtistsPage() {
  const signedIn = useAppSelector(state => state.auth.isAuthenticated);
  const ready = useAppSelector(state => state.auth.initialLoadFinished);
  const artists = useArtistsQuery(undefined, { skip: !signedIn });
  const favorites = useGetFavArtistsQuery(0, { skip: !signedIn });
  const [add, adding] = useAddFavArtistMutation();
  const [remove, removing] = useRemoveFavArtistMutation();
  const [search, setSearch] = useState("");
  const [failed, setFailed] = useState(false);
  const names = new Set((favorites.data ?? []).map((artist: Artist) => artist.artistname));
  const matches = (artists.data ?? []).filter(artist =>
    artist.artistname.normalize("NFKC").toLowerCase().includes(search.trim().normalize("NFKC").toLowerCase()),
  );

  async function toggle(name: string) {
    setFailed(false);
    try {
      await (names.has(name) ? remove(name) : add(name)).unwrap();
    } catch {
      setFailed(true);
    }
  }

  return <main className="catalog-page mx-auto max-w-5xl">
    <PageHeading title="هنرمندان مورد علاقه" description="هنرمندان دلخواهت را به کتابخانه اضافه کن." />
    {!ready ? <p className="catalog-state" role="status">در حال بررسی حساب…</p> : !signedIn ?
      <Link className="catalog-primary" href="/auth/login">ورود به حساب</Link> : <>
      <label className="mb-4 block">
        <span className="block pb-1">جست‌وجوی هنرمند</span>
        <input type="search" value={search} onChange={event => setSearch(event.target.value)}
          className="w-full max-w-md rounded-xl border border-white/15 bg-white/5 px-3 py-2" />
      </label>
      {failed && <p className="catalog-state" role="alert">تغییر ذخیره نشد. دوباره تلاش کن.</p>}
      <Collection title="انتخاب هنرمند" pending={artists.isLoading || favorites.isLoading}
        failed={artists.isError || favorites.isError} empty={!matches.length}
        retry={() => { void artists.refetch(); void favorites.refetch(); }}>
        <div className="catalog-grid">{matches.map(artist => (
          <button key={artist.id} type="button" className="catalog-card min-w-0 text-start"
            aria-pressed={names.has(artist.artistname)}
            disabled={adding.isLoading || removing.isLoading || favorites.isFetching}
            onClick={() => void toggle(artist.artistname)}>
            <Artwork src={artist.profile_pic} artist />
            <strong className="block break-words">{artist.artistname}</strong>
            <p>{names.has(artist.artistname) ? "افزوده شده به کتابخانه" : "افزودن به کتابخانه"}</p>
          </button>
        ))}</div>
      </Collection>
      <Link className="catalog-secondary mt-4" href="/browse">رفتن به مرور موسیقی</Link>
    </>}
  </main>;
}
