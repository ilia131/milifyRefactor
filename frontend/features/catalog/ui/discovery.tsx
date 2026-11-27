"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { useArtistsQuery, useGetFreshTrackQuery, useGetPopularAlbumQuery, useGetShortVideoQuery, useGetTredingTrackQuery } from "@/redux/services/artistApislice";
import SearchShortVideo from "@/components/Search/SearchShortVideo/SearchShortVideo";
import { useGetForYouQuery } from "@/redux/services/songApiSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { setQueue } from "@/redux/features/playerSlice";
import { AlbumGrid, ArtistGrid, Artwork, CatalogDecoration, Collection, PageHeading, SongGrid } from "./catalog";
import RecentlyPlayed from "./history";

export function TrackCollection({ fresh = false, limit }: { fresh?: boolean; limit?: number }) {
  const trending = useGetTredingTrackQuery(undefined, { skip: fresh });
  const newest = useGetFreshTrackQuery(undefined, { skip: !fresh });
  const query = fresh ? newest : trending;
  const songs = query.data?.slice(0, limit) ?? [];
  return <Collection title={fresh ? "تازه‌های موسیقی" : "ترندهای داغ ایران"}
    link={limit ? fresh ? "/freshtrack" : "/trending" : undefined}
    pending={query.isLoading} failed={query.isError} empty={!songs.length} retry={query.refetch}>
    <SongGrid songs={songs} />
  </Collection>;
}

export function AlbumCollection({ limit }: { limit?: number }) {
  const query = useGetPopularAlbumQuery();
  const albums = query.data?.slice(0, limit) ?? [];
  return <Collection title="آلبوم‌های محبوب" link={limit ? "/browse/albums" : undefined}
    pending={query.isLoading} failed={query.isError} empty={!albums.length} retry={query.refetch}>
    <AlbumGrid albums={albums} />
  </Collection>;
}

export function PopularArtists({ limit }: { limit?: number }) {
  const query = useArtistsQuery();
  const artists = query.data?.slice(0, limit) ?? [];
  return <Collection title="هنرمندان محبوب" link={limit ? "/artists" : undefined} pending={query.isLoading} failed={query.isError} empty={!artists.length} retry={query.refetch}>
    <ArtistGrid artists={artists} />
  </Collection>;
}

export default function Discovery({ publicPage = false }: { publicPage?: boolean }) {
  const authenticated = useAppSelector(state => state.auth.isAuthenticated);
  const dispatch = useAppDispatch();
  const recent = useGetFreshTrackQuery();
  const shorts = useGetShortVideoQuery(undefined);
  const recommendations = useGetForYouQuery(undefined, { skip: !authenticated });
  const tracks = recent.data?.filter(song => song.track_url) ?? [];
  const featured = tracks.find(song => song.image_url) ?? tracks[0];
  return <main className="catalog-page">
    <section className="catalog-hero home-hero">
      <div className="catalog-hero-copy">
        <PageHeading title={featured?.title || "موسیقی، به انتخاب تو"}
          description={featured ? featured.artistname || featured.artists?.join("، ") : "آهنگ‌ها، آلبوم‌ها و هنرمندان محبوبت را در میلیفای پیدا کن."} />
        <div className="catalog-actions">
          {featured ? <button className="catalog-primary" type="button"
            onClick={() => dispatch(setQueue({ songs: tracks, startIndex: tracks.indexOf(featured) }))}><Play size={17} fill="currentColor" /> پخش آهنگ</button>
            : <Link className="catalog-primary" href={publicPage && !authenticated ? "/auth/login" : "/search"}>جست‌وجوی موسیقی</Link>}
          <Link className="catalog-secondary" href={featured ? `/track/${encodeURIComponent(featured.unique_id)}` : authenticated ? "/library" : "/auth/login"}>
            {featured ? "جزئیات آهنگ" : authenticated ? "کتابخانهٔ من" : "ورود به حساب"}
          </Link>
        </div>
      </div>
      {featured?.image_url ? <Link className="catalog-featured" href={`/track/${encodeURIComponent(featured.unique_id)}`}>
        <Artwork src={featured.image_url} />
      </Link> : <CatalogDecoration />}
    </section>
    {authenticated && <RecentlyPlayed limit={6} />}
    {authenticated && <Collection title="پیشنهادهای ویژهٔ شما" pending={recommendations.isLoading} failed={recommendations.isError}
      empty={!recommendations.data?.length} retry={recommendations.refetch}><SongGrid songs={recommendations.data?.slice(0, 6) ?? []} /></Collection>}
    <Collection title="کشف شورتز" link="/explore/shorts" pending={shorts.isLoading}
      failed={shorts.isError} empty={!shorts.data?.results?.length} retry={shorts.refetch}>
      <SearchShortVideo title="" shortvideo={shorts.data?.results?.slice(0, 5) ?? []} />
    </Collection>
    <div className="catalog-bento"><TrackCollection limit={5} /><PopularArtists limit={6} /></div>
    <AlbumCollection limit={6} />
    <TrackCollection fresh limit={6} />
  </main>;
}
