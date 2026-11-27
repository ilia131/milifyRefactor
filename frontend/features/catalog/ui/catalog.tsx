"use client";

import Image from "next/image";
import Link from "next/link";
import { Disc3, Music2, Play } from "lucide-react";
import type { ReactNode } from "react";
import type { Album, Artist } from "@/redux/services/artistApislice";
import { setQueue, type Song } from "@/redux/features/playerSlice";
import { useAppDispatch } from "@/redux/hook";

export function PageHeading({ title, description }: { title: string; description?: string }) {
  return <header className="catalog-heading"><h1>{title}</h1>{description && <p>{description}</p>}</header>;
}

export function Collection({ title, link, pending, failed, empty, retry, children }: {
  title: string; link?: string; pending: boolean; failed: boolean; empty: boolean; retry: () => void; children: ReactNode;
}) {
  return <section className="catalog-section" aria-label={title} aria-busy={pending}>
    <div className="catalog-section-heading"><h2>{title}</h2>{link && <Link href={link}>مشاهده همه</Link>}</div>
    {pending ? <div className="catalog-grid" role="status" aria-label="در حال دریافت اطلاعات">
      {Array.from({length: 4}, (_, index) => <div className="catalog-skeleton" key={index} />)}
    </div> : failed ? <div className="catalog-state" role="alert">
      <p>دریافت این بخش ممکن نشد.</p><button type="button" onClick={retry}>تلاش دوباره</button>
    </div> : empty ? <p className="catalog-state">هنوز موردی در این بخش وجود ندارد.</p> : children}
  </section>;
}

export function Artwork({ src, artist = false }: { src?: string | null; artist?: boolean }) {
  return <div className={`catalog-artwork ${artist ? "catalog-avatar" : ""}`}>
    {src ? <Image src={src} alt="" unoptimized fill sizes="(max-width: 520px) 46vw, (max-width: 1024px) 31vw, 240px" /> : <Disc3 aria-hidden="true" />}
  </div>;
}

export function SongGrid({ songs }: { songs: Song[] }) {
  const dispatch = useAppDispatch();
  const playable = songs.filter(song => song.track_url || song.is_subscription_only);
  return <div className="catalog-grid">{songs.map(song => <article className="catalog-card" key={song.unique_id}>
    <Link href={`/track/${encodeURIComponent(song.unique_id)}`} className="catalog-artwork-link">
      <Artwork src={song.image_url} />
      <span className="catalog-name">{song.title || "آهنگ بدون عنوان"}</span>
    </Link>
    <p>{song.artistname || song.artists?.join("، ") || "هنرمند نامشخص"}</p>
    {song.is_subscription_only && <span className="catalog-vip">اشتراکی</span>}
    {song.track_url && <button type="button" className="catalog-play" aria-label={`پخش ${song.title}`}
      onClick={() => dispatch(setQueue({ songs: playable, startIndex: playable.indexOf(song) }))}><Play size={17} fill="currentColor" /></button>}
  </article>)}</div>;
}

export function AlbumGrid({ albums }: { albums: Album[] }) {
  return <div className="catalog-grid">{albums.map(album => {
    const artist = album.artist?.[0]?.name;
    const href = artist && album.title && `/album/${encodeURIComponent(artist)}/${encodeURIComponent(album.title)}`;
    const contents = <><Artwork src={album.cover} /><span className="catalog-name">{album.title}</span><p>{artist}</p></>;
    return href ? <Link key={album.id} className="catalog-card" href={href}>{contents}</Link>
      : <article key={album.id} className="catalog-card">{contents}</article>;
  })}</div>;
}

export function ArtistGrid({ artists }: { artists: Pick<Artist, "id" | "artistname" | "profile_pic">[] }) {
  return <div className="catalog-grid">{artists.map(artist => <Link className="catalog-card" key={artist.id}
    href={`/artist/${encodeURIComponent(artist.artistname)}`}><Artwork src={artist.profile_pic} artist />
    <span className="catalog-name">{artist.artistname}</span><p>هنرمند</p></Link>)}</div>;
}

export function CatalogDecoration() {
  return <Music2 aria-hidden="true" className="catalog-decoration" strokeWidth={0.8} />;
}
