"use client";

import Link from "next/link";
import { PageHeading } from "@/features/catalog/ui/catalog";
import { useMemo, useState } from "react";

import { FilterItem } from "@/components/FilterSlider/types";
import ArtistLibrary from "@/components/Library/ArtistLibrary";
import HeaderSection from "@/components/Library/HeaderSection";
import ModalPlayList from "@/components/Library/ModalPlayList";

import {
  useCreatePlaylistMutation,
  useGetUserPlaylistsQuery,
} from "@/redux/services/playlistApiSlice";

import { useGetFavArtistsQuery } from "@/redux/services/artistApislice";

import type { Artist } from "@/redux/services/artistApislice";
import type { Playlist } from "@/redux/services/playlistApiSlice";

import { useToast } from "@/components/ToastProvider/ToastProvider";

const filters = [
  {
    name: "Playlists",
    href: "/browse",
    height: "h-[35px]",
    padding: "px-4",
    width: "w-[85px]",
  },
  {
    name: "Artist",
    href: "/browse/music",
    height: "h-[34px]",
    padding: "px-4",
    width: "w-[73px]",
  },
];

const Library = () => {
  const { data: artists, isLoading: artistsPending, isError: artistsFailed, refetch: refetchArtists } =
    useGetFavArtistsQuery(0);

  const { data: playList, isLoading: playlistsPending, isError: playlistsFailed, refetch: refetchPlaylists } =
    useGetUserPlaylistsQuery(0);

  const [activeFilter, setActiveFilter] =
    useState<FilterItem | null>(null);

  const [isSearching, setIsSearching] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [isOpen, setIsOpen] =
    useState(false);

  const [createPlaylist] =
    useCreatePlaylistMutation();

  const { success, error } =
    useToast();

  const normalizedSearch =
    searchTerm.trim().toLowerCase();

  const showArtists =
    !activeFilter ||
    activeFilter.name === "Artist";

  const showPlaylists =
    !activeFilter ||
    activeFilter.name === "Playlists";

  // =========================================================
  // Artists
  // =========================================================

  const filteredArtists = useMemo(() => {
    if (!showArtists) return [];

    const artistList =
      (artists ?? []) as Artist[];

    if (!normalizedSearch) {
      return artistList;
    }

    return artistList.filter((artist) =>
      artist.artistname
        ?.toLowerCase()
        .includes(normalizedSearch)
    );
  }, [
    artists,
    normalizedSearch,
    showArtists,
  ]);

  // =========================================================
  // Playlists
  // =========================================================

  const filteredPlaylists = useMemo(() => {
    if (!showPlaylists) return [];

    const playlistList =
      (playList ?? []) as Playlist[];

    if (!normalizedSearch) {
      return playlistList;
    }

    return playlistList.filter(
      (playlist) =>
        playlist.name
          ?.toLowerCase()
          .includes(normalizedSearch)
    );
  }, [
    playList,
    normalizedSearch,
    showPlaylists,
  ]);

  // =========================================================
  // Filter
  // =========================================================

  const handleClick = (
    item: FilterItem
  ) => {
    setActiveFilter(item);
  };

  const handleClose = () => {
    setActiveFilter(null);
  };

  // =========================================================
  // Create Playlist
  // =========================================================

  const handleCreatePlaylist = async (
    name: string
  ) => {
    try {
      await createPlaylist({
        name,
      }).unwrap();

      setIsOpen(false);

      success(
        "Playlist created successfully."
      );
    } catch {
      error("ساخت پلی‌لیست انجام نشد. دوباره تلاش کن.");
    }
  };

  // =========================================================
  // Render
  // =========================================================

  return (
    <section className="catalog-page">
      <div className="catalog-section-heading">
        <PageHeading title="کتابخانهٔ من" description="پلی‌لیست‌ها و هنرمندان مورد علاقه‌ات را مدیریت کن." />
        <Link className="catalog-secondary" href="/library/history">تاریخچهٔ پخش</Link>
      </div>
      <HeaderSection
        filters={filters}
        activeFilter={activeFilter}
        handleClick={handleClick}
        handleClose={handleClose}
        handleOpen={setIsOpen}
        isSearching={isSearching}
        setIsSearching={setIsSearching}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {(artistsPending || playlistsPending) && <p className="catalog-state" role="status">در حال دریافت کتابخانه…</p>}
      {(artistsFailed || playlistsFailed) && <div className="catalog-state" role="alert">
        <p>بخشی از کتابخانه دریافت نشد.</p>
        <button type="button" onClick={() => { void refetchArtists(); void refetchPlaylists(); }}>تلاش دوباره</button>
      </div>}
      {!(artistsPending || playlistsPending || artistsFailed || playlistsFailed) &&
        !filteredArtists.length && !filteredPlaylists.length && <p className="catalog-state">{normalizedSearch ? "نتیجه‌ای در کتابخانه پیدا نشد." : "هنوز پلی‌لیست یا هنرمند مورد علاقه‌ای در این فهرست نیست."}</p>}
      <ArtistLibrary
        artist={filteredArtists}
        playlist={filteredPlaylists}
      />

      {isOpen && (
        <ModalPlayList
          isOpen={isOpen}
          onClose={() =>
            setIsOpen(false)
          }
          onCreate={
            handleCreatePlaylist
          }
        />
      )}
    </section>
  );
};

export default Library;