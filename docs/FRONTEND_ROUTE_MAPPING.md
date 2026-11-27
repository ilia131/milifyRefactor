# نگاشت مسیرهای Milify

مبنای اولیه ۴۲ مسیر بود. چهار مسیر `/explore/shorts`، `/library/history`، `/artists` و `/artist/[artistname]/about` اضافه شدند. تعداد مسیرها به ۴۶ رسید. `/explore` به کاتالوگ کاوش تبدیل شد و تجربهٔ پیشین ویدیوهای کوتاه روی مسیر مستقل شورتز در دسترس است. `/home` همچنان صفحهٔ پشتیبانی است. وضعیت پیاده‌سازی هر Frame در گزارش اصلی ثبت شده است. هوک‌های مسیرهای قدیمی در این فهرست نمای ایستا هستند.

| مسیر فعلی | فایل ورودی | مسیر جدید و Frame | هوک مستقیم |
| --- | --- | --- | --- |
| `/beats/[id]` | `frontend/app/(marketplace)/beats/[id]/page.tsx` | حفظ شده | useBuyBeatMutation, useGetBeatDetailQuery, useGetMyBeatPurchasesQuery, useLazyDownloadBeatQuery |
| `/beats` | `frontend/app/(marketplace)/beats/page.tsx` | حفظ شده | useGetBeatsQuery |
| `/producers/[uuid]` | `frontend/app/(marketplace)/producers/[uuid]/page.tsx` | حفظ شده | useGetProducerBeatsQuery, useGetProducerProfileQuery |
| `/producers` | `frontend/app/(marketplace)/producers/page.tsx` | حفظ شده | useGetProducersQuery |
| `/purchases` | `frontend/app/(marketplace)/purchases/page.tsx` | حفظ شده | useGetMyBeatPurchasesQuery, useLazyDownloadBeatQuery |
| `/album/[artistname]/[album_name]` | `frontend/app/album/[artistname]/[album_name]/page.tsx` | حفظ شده | useGetAlbumDetailQuery |
| `/artist/[artistname]` | `frontend/app/artist/[artistname]/page.tsx` | حفظ شده | — |
| `/artist/discography/[artistname]/albums` | `frontend/app/artist/discography/[artistname]/albums/page.tsx` | حفظ شده | useArtistAlbumPagesInfiniteQuery |
| `/artist/discography/[artistname]` | `frontend/app/artist/discography/[artistname]/page.tsx` | حفظ شده | — |
| `/artist/discography/[artistname]/songs` | `frontend/app/artist/discography/[artistname]/songs/page.tsx` | حفظ شده | useArtistSongPagesInfiniteQuery |
| `/auth/favorite-artist` | `frontend/app/auth/favorite-artist/page.tsx` | حفظ شده | — |
| `/auth/login` | `frontend/app/auth/login/page.tsx` | حفظ شده | — |
| `/auth/register` | `frontend/app/auth/register/page.tsx` | حفظ شده | useGetArtistsListQuery, useLoginMutation, useRegisterMutation |
| `/browse/albums` | `frontend/app/browse/albums/page.tsx` | حفظ شده | useGetBeatsQuery |
| `/browse/music` | `frontend/app/browse/music/page.tsx` | حفظ شده | — |
| `/browse` | `frontend/app/browse/page.tsx` | حفظ شده | — |
| `/browse/trackpacks` | `frontend/app/browse/trackpacks/page.tsx` | حفظ شده | useGetMySubscriptionQuery, useGetSubscriptionPlansQuery, usePurchaseSubscriptionMutation |
| `/explore` | `frontend/app/explore/page.tsx` | کاوش کاتالوگ، Frame `1310:20649` | — |
| `/freshtrack` | `frontend/app/freshtrack/page.tsx` | حفظ شده | useGetFreshTrackQuery |
| `/google/callback` | `frontend/app/google/callback/page.tsx` | حفظ شده | useCompleteGoogleProfileMutation, useGetArtistsListQuery, useGoogleTokenLoginMutation |
| `/home` | `frontend/app/home/page.tsx` | حفظ شده | useCreateSupportRequestMutation |
| `/library/LikedSongs/AddLikeSongs` | `frontend/app/library/LikedSongs/AddLikeSongs/page.tsx` | حفظ شده | useGetLikedSongsQuery, useGetRecentlyPlayedQuery, useGetSuggestSongQuery |
| `/library/LikedSongs` | `frontend/app/library/LikedSongs/page.tsx` | حفظ شده | useGetLikedSongsQuery |
| `/library` | `frontend/app/library/page.tsx` | حفظ شده | useCreatePlaylistMutation, useGetFavArtistsQuery, useGetUserPlaylistsQuery |
| `/library/playlist/[unique_id]` | `frontend/app/library/playlist/[unique_id]/page.tsx` | حفظ شده | useGetPlaylistByIdQuery |
| `/notifications` | `frontend/app/notifications/page.tsx` | حفظ شده | useDeleteNotificationMutation, useGetNotificationsQuery, useMarkAllNotificationsReadMutation, useMarkNotificationReadMutation |
| `/offline` | `frontend/app/offline/page.tsx` | حفظ شده | — |
| `/` | `frontend/app/page.tsx` | حفظ شده | — |
| `/popular-albums/[artist]/[albums]` | `frontend/app/popular-albums/[artist]/[albums]/page.tsx` | حفظ شده | useGetPopularAlbumDetailQuery |
| `/profile` | `frontend/app/profile/page.tsx` | حفظ شده | useGetMyProfileQuery, useGetNotificationsQuery |
| `/reset-password/[uid]/[token]` | `frontend/app/reset-password/[uid]/[token]/page.tsx` | حفظ شده | useResetPasswordConfirmMutation |
| `/reset-password` | `frontend/app/reset-password/page.tsx` | حفظ شده | useResetPasswordMutation |
| `/search/genre/[genrename]` | `frontend/app/search/genre/[genrename]/page.tsx` | حفظ شده | useGetSongbyGenreQuery |
| `/search` | `frontend/app/search/page.tsx` | حفظ شده | useGetShortVideoQuery |
| `/sell` | `frontend/app/sell/page.tsx` | حفظ شده | — |
| `/settings/about-us` | `frontend/app/settings/about-us/page.tsx` | حفظ شده | — |
| `/settings/change-password` | `frontend/app/settings/change-password/page.tsx` | حفظ شده | useChangePasswordMutation |
| `/settings/edit-profile` | `frontend/app/settings/edit-profile/page.tsx` | حفظ شده | useGetMyProfileQuery, useUpdateMyProfileMutation |
| `/settings` | `frontend/app/settings/page.tsx` | حفظ شده | useLogoutMutation |
| `/settings/privacy-policy` | `frontend/app/settings/privacy-policy/page.tsx` | حفظ شده | — |
| `/track/[unique_id]` | `frontend/app/track/[unique_id]/page.tsx` | حفظ شده | — |
| `/trending` | `frontend/app/trending/page.tsx` | حفظ شده | useGetTredingTrackQuery |
| `/explore/shorts` | `frontend/app/explore/shorts/page.tsx` | مسیر مستقل شورتز | Shorts API و Reels Viewer |
| `/library/history` | `frontend/app/library/history/page.tsx` | مسیر جدید، Frame `1310:23698` | Recently Played API |
| `/artists` | `frontend/app/artists/page.tsx` | فهرست هنرمندان، Frame `1310:30597` | Artists API |
| `/artist/[artistname]/about` | `frontend/app/artist/[artistname]/about/page.tsx` | بیوگرافی با دادهٔ واقعی، Frame `1310:35407` | Artist detail API |
