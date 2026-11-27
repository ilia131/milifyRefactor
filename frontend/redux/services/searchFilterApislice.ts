import { apiSlice } from "./apiSlice";
import type { Artist } from "./artistApislice";
import type { Song } from "../features/playerSlice";

interface SearchPage<T> {
  results: T[];
  next: string | null;
  previous: string | null;
}

type SearchResponse = {
  top_result: (Song & { type: "song" }) | (Artist & { type: "artist" }) | null;
  songs: SearchPage<Song>;
  artists: SearchPage<Artist>;
};

export const SearchApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getSearch: builder.query<SearchResponse, string>({
      query: (query) => ({ url: "/search/", params: { q: query } }),
    }),
  }),
});

export const { useGetSearchQuery } = SearchApiSlice;
