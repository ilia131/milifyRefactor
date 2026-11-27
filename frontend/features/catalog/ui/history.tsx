"use client";

import { Collection, SongGrid } from "./catalog";
import { useGetRecentlyPlayedQuery } from "@/redux/services/songApiSlice";

export default function RecentlyPlayed({ limit }: { limit?: number }) {
  const query = useGetRecentlyPlayedQuery(undefined, { refetchOnMountOrArgChange: true });
  const songs = (query.data ?? []).slice(0, limit).map(item => item.song);
  return <Collection title="پخش‌شده‌های اخیر" link={limit ? "/library/history" : undefined}
    pending={query.isLoading} failed={query.isError} empty={!songs.length} retry={query.refetch}>
    <SongGrid songs={songs} />
  </Collection>;
}
