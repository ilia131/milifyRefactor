# تحلیل شکاف API در Milify

دامنهٔ بررسی، کد فعلی مخزن است. دسته‌بندی C/D/E برای Frameهای آینده به طراحی واقعی وابسته است. در ردیف‌های زیر، A نشان‌دهندهٔ وجود قرارداد فعلی و C نشان‌دهندهٔ ایراد مشخص در قرارداد یا نیاز به بررسی قرارداد است.

| صفحه | مسیر | دادهٔ لازم | API موجود | وضعیت | اقدام |
| --- | --- | --- | --- | --- | --- |
| مرور | `/browse` | توصیه‌ها و مجموعه‌ها | `/api/recommendations/for-you/`، `/api/albums/popular/` | A | بررسی فیلدها پس از دسترسی به Frame |
| هنرمند و دیسکوگرافی | `/artist/[artistname]`، `/artist/discography/[artistname]/*` | بیوگرافی، آثار و صفحه‌بندی | `/api/artists/{artistname}/songs/` و `/api/artists/{artistname}/albums/` | A | تطبیق حالت‌های هنرمند با دادهٔ موجود |
| ترک و پخش‌کننده | `/track/[unique_id]` | اطلاعات آهنگ، دسترسی و شنیدن | `/api/tracks/{unique_id}/`، `/api/player/{unique_id}/listen/` | A | بررسی حالت‌های اشتراک، فایل ناموجود و خطا |
| جست‌وجو | `/search` | عبارت و نتایج | `GET /api/search/?q=...` | B | عبارت با params استاندارد RTK Query ارسال می‌شود. صفحه نتایج صفحهٔ اول را نشان می‌دهد و پیمایش صفحه‌ها هنوز باز است. |
| کتابخانه | `/library` و مسیر پلی‌لیست | پلی‌لیست شخصی و آهنگ‌ها | `/api/playlists/`، `/api/playlists/{unique_id}/` | A | کنترل مالکیت و کش موجود را حفظ کنید. |
| پروفایل و اعلان | `/profile`، `/notifications` | پروفایل، وضعیت خوانده‌شدن | `/api/permissions/profile/`، `/api/permissions/notifications/` | A | قرارداد عملیات خواندن و حذف حفظ شود. |
| نشست | `/auth/login`، `/auth/register` و خروج | ورود، انقضا و تمدید | `/api/jwt/create/`، `/api/jwt/refresh/`، `/api/logout/` | B | کد Next.js کوکی HttpOnly دارد و هم‌زمان نسخه‌ای از JWT در localStorage نگه می‌دارد. انتقال نشست به مسیر سروری Next.js باید پیش از پذیرش بررسی شود. |
| بازار | `/beats`، `/producers`، `/purchases` | فهرست، مجوز خرید، تاریخچه | `/api/beats/`، `/api/producers/`، `/api/my/purchases/` | A | حالت‌های خطا و پرداخت با قرارداد فعلی بررسی شوند. |
| پشتیبانی | `/home` | درخواست کاربر | `POST /api/permissions/support/` | A | تطبیق فرم و فیلدهای طرح در انتظار Frame |
| درباره و حریم خصوصی | `/settings/about-us`، `/settings/privacy-policy` | متن ایستا | — | F | تطبیق متن و چینش با طرح |
| Live و Fan Club | مسیر تأیید نشده | تعریف محصول و تعاملات | تطبیق داده نشده | باز | پیش از پیشنهاد مدل یا endpoint، Frame و ارتباط آن با اشتراک فعلی مشخص شود. |

## نیازهای Frameهایی که قرارداد فعلی پوشش نمی‌دهد

این قراردادها پیشنهاد هستند. endpoint یا مدل تازه‌ای در Django ایجاد نشده است.

| اولویت | Frame | شکاف | قرارداد پیشنهادی |
| --- | --- | --- | --- |
| بالا | OTP `1310:15167` | ورود فعلی با ایمیل و Google است. تأیید پیامکی به سرویس و سیاست امنیتی نیاز دارد. | درخواست و تأیید challenge با شماره، شناسهٔ challenge، مهلت انقضا و محدودیت تلاش. پس از موفقیت، نشست استاندارد ایجاد شود. |
| بالا | مرچ، سبد، پرداخت و پیگیری `1310:17643`، `1310:15874`، `1310:15365`، `1310:31822`، `1310:34916` | بازار Beat جایگزین فروش کالای فیزیکی نیست. | Product، Variant، Cart، Order و Shipment با موجودی و وضعیت. سفارش با کلید idempotency ایجاد شود و وضعیت پرداخت از درگاه تأیید شود. |
| بالا | Live `1310:16406` و بخش کنسرت خانه | دادهٔ برنامهٔ اجرا، مجوز ورود و وضعیت پخش زنده لازم است. | فهرست رویدادها با شروع و وضعیت، دریافت مجوز پخش پس از بررسی بلیت، و دسترسی کوتاه‌مدت به استریم. |
| بالا | صورت‌حساب، فاکتور و نشست `1310:16996`، `1310:32516`، `1310:21436`، `1310:31450` | وضعیت اشتراک موجود است. فهرست فاکتور نسخهٔ کاربر، وضعیت دستگاه‌ها و رویدادهای امنیتی کامل نیست. | فهرست صفحه‌بندی‌شدهٔ فاکتورهای خود کاربر، وضعیت و واحد پول، و API نشست‌ها با لغو نشست مشخص. |
| متوسط | کیفیت صدا و جزئیات آلبوم `1310:28509`، `1310:34234` | serializer فعلی bitrate، نسخه‌های کیفیت، liner notes و عوامل تولید را برنمی‌گرداند. | فیلدهای اختیاری روی Album و نمای ترک. دسترسی به rendition مناسب براساس اشتراک در سرور. |
| متوسط | حال‌وهوا، نمودارها و فن‌کلاب `1310:25641`، `1310:13144`، `1310:37250` | ژانر و trending موجود است. مجموعه‌های curated، رتبهٔ بازه‌ای و محتوای فن‌کلاب قرارداد جداگانه می‌خواهند. | فهرست مجموعه‌های قابل انتشار، chart بر اساس بازه و منطقه، و خوراک فن‌کلاب با مجوز و moderation. |
| متوسط | اعلان‌ها `1310:20291`، `1310:36706` | مرکز اعلان، خواندن و حذف فراهم‌اند. ذخیرهٔ ترجیحات دسته‌بندی و کانال‌ها تأیید نشده است. | عملیات خواندن و ذخیرهٔ تنظیمات مجاز برای هر نوع اعلان و کانال کاربر. |

## کاتالوگ استخراج‌شده از DRF

شمای drf-spectacular شامل 191 عملیات است. هشدارهای تولید schema به معنی نقص متادیتا هستند. خالی بودن Security یا schema، عمومی بودن مسیر یا نبود بدنه را ثابت نمی‌کند. مجوز دقیق، فیلترهای دست‌نویس و اتصال هر عملیات به Frame باید از روی View و سرویس RTK دوباره تأیید شوند.

| Method | مسیر | پارامترهای اعلام‌شده | بدنه | پاسخ اعلام‌شده | Security |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/access/playlists/` | query page, query page_size | — | 200 PaginatedAdminPlaylistList | — |
| GET | `/api/access/playlists/{unique_id}/` | path unique_id | — | 200 AdminPlaylist | — |
| DELETE | `/api/access/playlists/{unique_id}/` | path unique_id | — | 204 — | — |
| GET | `/api/access/songs/` | query page, query page_size | — | 200 PaginatedAdminSongList | — |
| GET | `/api/access/songs/{id}/` | path id | — | 200 AdminSong | — |
| PATCH | `/api/access/songs/{id}/toggle-published/` | path id | — | 200 — | — |
| PATCH | `/api/access/songs/{id}/toggle-verified/` | path id | — | 200 — | — |
| PUT | `/api/access/songs/{id}/update/` | path id | AdminSongUpdate | 200 AdminSongUpdate | — |
| PATCH | `/api/access/songs/{id}/update/` | path id | PatchedAdminSongUpdate | 200 AdminSongUpdate | — |
| POST | `/api/access/songs/create/` | — | AdminSongCreate | 201 AdminSongCreate | — |
| GET | `/api/admin/artists/` | query page, query page_size | — | 200 PaginatedAdminArtistList | — |
| GET | `/api/admin/artists/{id}/` | path id | — | 200 AdminArtist | — |
| PATCH | `/api/admin/artists/{id}/toggle-active/` | path id | — | 200 — | — |
| PATCH | `/api/admin/artists/{id}/toggle-featured/` | path id | — | 200 — | — |
| PUT | `/api/admin/artists/{id}/update/` | path id | AdminArtistUpdate | 200 AdminArtistUpdate | — |
| PATCH | `/api/admin/artists/{id}/update/` | path id | PatchedAdminArtistUpdate | 200 AdminArtistUpdate | — |
| POST | `/api/admin/artists/create/` | — | AdminArtistCreate | 201 AdminArtistCreate | — |
| GET | `/api/admin/follows/` | query page, query page_size | — | 200 PaginatedAdminFollowArtistList | — |
| GET | `/api/ads/access/ads/` | query page, query page_size | — | 200 PaginatedAdminAdvertisementListList | — |
| POST | `/api/ads/access/ads/` | — | AdminAdvertisementCreateUpdate | 201 AdminAdvertisementCreateUpdate | — |
| GET | `/api/ads/access/ads/{id}/` | path id | — | 200 AdminAdvertisementDetail | — |
| PUT | `/api/ads/access/ads/{id}/` | path id | AdminAdvertisementCreateUpdate | 200 AdminAdvertisementCreateUpdate | — |
| PATCH | `/api/ads/access/ads/{id}/` | path id | PatchedAdminAdvertisementCreateUpdate | 200 AdminAdvertisementCreateUpdate | — |
| DELETE | `/api/ads/access/ads/{id}/` | path id | — | 204 — | — |
| GET | `/api/ads/access/ads/{id}/stats/` | path id | — | 200 — | — |
| GET | `/api/ads/advertisements/` | — | — | 200 — | — |
| POST | `/api/ads/advertisements/{ad_id}/click/` | path ad_id | — | 200 — | — |
| POST | `/api/ads/advertisements/{ad_id}/impression/` | path ad_id | — | 200 — | — |
| GET | `/api/ads/advertisements/{id}/` | path id | — | 200 — | — |
| GET | `/api/ads/advertisers/` | — | — | 200 — | — |
| POST | `/api/ads/advertisers/` | — | — | 200 — | — |
| GET | `/api/ads/campaigns/` | — | — | 200 — | — |
| POST | `/api/ads/campaigns/` | — | — | 200 — | — |
| GET | `/api/album/{artist_name}/{album_title}/` | path album_title, path artist_name | — | 200 — | — |
| GET | `/api/albums/` | — | — | 200 array of Album | — |
| GET | `/api/albums/popular/` | — | — | 200 — | — |
| GET | `/api/albums/popular/detail/` | — | — | 200 — | — |
| GET | `/api/artist/albums/` | — | — | 200 array of Album | — |
| POST | `/api/artist/albums/create/` | — | Album | 201 Album | — |
| GET | `/api/artist/shorts/` | — | — | 200 array of ShortVideo2 | — |
| POST | `/api/artist/shorts/create/` | — | ShortVideo2 | 201 ShortVideo2 | — |
| GET | `/api/artist/songs/` | — | — | 200 array of Song | — |
| POST | `/api/artist/songs/create/` | — | Song | 201 Song | — |
| POST | `/api/artist2/songs/create/` | — | Song2 | 201 Song2 | — |
| GET | `/api/artists/` | — | — | 200 array of Artist | — |
| POST | `/api/artists/{artist_uuid}/follow/` | path artist_uuid | — | 200 — | — |
| GET | `/api/artists/{artist_uuid}/followers/` | path artist_uuid | — | 200 — | — |
| GET | `/api/artists/{artist_uuid}/is-following/` | path artist_uuid | — | 200 — | — |
| GET | `/api/artists/{artistname}/` | path artistname | — | 200 Artist | — |
| GET | `/api/artists/{artistname}/albums/` | path artistname, query cursor | — | 200 PaginatedAlbumList | — |
| GET | `/api/artists/{artistname}/songs/` | path artistname, query cursor | — | 200 PaginatedSongPlayerList | — |
| PUT | `/api/artists/{id}/` | path id | ArtistCreate | 200 ArtistCreate | — |
| PATCH | `/api/artists/{id}/` | path id | PatchedArtistCreate | 200 ArtistCreate | — |
| GET | `/api/artists/following/` | — | — | 200 — | — |
| POST | `/api/artists2/` | — | ArtistCreate | 201 ArtistCreate | — |
| GET | `/api/artists2/{artistname}/` | path artistname | — | 200 ArtistUpdate | — |
| PUT | `/api/artists2/{artistname}/` | path artistname | ArtistUpdate | 200 ArtistUpdate | — |
| PATCH | `/api/artists2/{artistname}/` | path artistname | PatchedArtistUpdate | 200 ArtistUpdate | — |
| GET | `/api/artistslist/` | — | — | 200 array of Artist | — |
| GET | `/api/beats/` | query ordering, query search | — | 200 array of BeatList | — |
| POST | `/api/beats/{beat_id}/buy/` | path beat_id | — | 200 — | — |
| GET | `/api/beats/{id}/` | path id | — | 200 Beat | — |
| GET | `/api/big-card-artists/` | — | — | 200 — | — |
| GET | `/api/categories/` | — | — | 200 — | — |
| GET | `/api/dashboard/{artistname}/` | path artistname | — | 200 — | — |
| GET | `/api/dashboard/{artistname}/followers-chart/` | path artistname | — | 200 — | — |
| GET | `/api/fresh-tracks/` | — | — | 200 — | — |
| GET | `/api/genres/browse/` | — | — | 200 — | — |
| GET | `/api/genres/browse/{name}/` | path name | — | 200 — | — |
| POST | `/api/google/complete-profile/` | — | — | 200 — | — |
| POST | `/api/google/login/` | — | — | 200 — | — |
| POST | `/api/jwt/create/` | — | TokenObtainPair | 200 TokenObtainPair | — |
| POST | `/api/jwt/refresh/` | — | TokenRefresh | 200 TokenRefresh | — |
| POST | `/api/jwt/verify/` | — | TokenVerify | 200 TokenVerify | — |
| GET | `/api/liked-songs/` | — | — | 200 — | — |
| POST | `/api/logout/` | — | — | 200 — | — |
| GET | `/api/me/favorite-artists/` | — | — | 200 — | — |
| POST | `/api/me/favorite-artists/` | — | — | 200 — | — |
| DELETE | `/api/me/favorite-artists/` | — | — | 204 — | — |
| GET | `/api/my-albums/` | — | — | 200 — | — |
| GET | `/api/my/purchases/` | — | — | 200 array of BeatPurchase | — |
| POST | `/api/permissions/admin/login/` | — | — | 200 — | — |
| GET | `/api/permissions/admin/users/` | query page, query page_size | — | 200 PaginatedAdminUserList | — |
| GET | `/api/permissions/admin/users/{id}/` | path id | — | 200 AdminUser | — |
| DELETE | `/api/permissions/admin/users/{id}/delete/` | path id | — | 204 — | — |
| PATCH | `/api/permissions/admin/users/{id}/password/` | path id | — | 200 — | — |
| PATCH | `/api/permissions/admin/users/{id}/toggle-active/` | path id | — | 200 — | — |
| PUT | `/api/permissions/admin/users/{id}/update/` | path id | — | 200 — | — |
| POST | `/api/permissions/admin/users/create/` | — | — | 200 — | — |
| POST | `/api/permissions/change-password/` | — | ChangePassword | 200 ChangePassword | — |
| GET | `/api/permissions/notifications/` | — | — | 200 array of UserNotification | — |
| DELETE | `/api/permissions/notifications/{id}/` | path id | — | 204 — | — |
| PATCH | `/api/permissions/notifications/{id}/read/` | path id | — | 200 — | — |
| PATCH | `/api/permissions/notifications/read-all/` | — | — | 200 — | — |
| GET | `/api/permissions/profile/` | — | — | 200 UserProfile | — |
| PUT | `/api/permissions/profile/` | — | UserProfile | 200 UserProfile | — |
| PATCH | `/api/permissions/profile/` | — | PatchedUserProfile | 200 UserProfile | — |
| POST | `/api/permissions/push-subscriptions/` | — | PushSubscription | 201 PushSubscription | — |
| DELETE | `/api/permissions/push-subscriptions/{id}/` | path id | — | 204 — | — |
| POST | `/api/permissions/support/` | — | — | 200 — | — |
| GET | `/api/player/{unique_id}/` | path unique_id | — | 200 — | — |
| POST | `/api/player/{unique_id}/listen/` | path unique_id | — | 200 — | — |
| GET | `/api/playlists/` | — | — | 200 array of Playlist | — |
| POST | `/api/playlists/` | — | Playlist | 201 Playlist | — |
| GET | `/api/playlists/{unique_id}/` | path unique_id | — | 200 Playlist | — |
| PUT | `/api/playlists/{unique_id}/` | path unique_id | Playlist | 200 Playlist | — |
| PATCH | `/api/playlists/{unique_id}/` | path unique_id | PatchedPlaylist | 200 Playlist | — |
| DELETE | `/api/playlists/{unique_id}/` | path unique_id | — | 204 — | — |
| POST | `/api/playlists/{unique_id}/add-track/` | path unique_id | Playlist | 200 Playlist | — |
| POST | `/api/playlists/{unique_id}/remove-track/` | path unique_id | Playlist | 200 Playlist | — |
| GET | `/api/producers/` | query ordering, query search | — | 200 array of ProducerProfile | — |
| GET | `/api/producers/{uuid}/` | path uuid | — | 200 ProducerProfile | — |
| GET | `/api/producers/{uuid}/beats/` | query ordering, query search, path uuid | — | 200 array of BeatList | — |
| GET | `/api/purchases/{purchase_id}/download/` | path purchase_id | — | 200 — | — |
| GET | `/api/purchases/{purchase_id}/stream/` | path purchase_id | — | 200 — | — |
| GET | `/api/recently-played/` | — | — | 200 array of RecentlyPlayed | — |
| GET | `/api/recommendations/for-you/` | — | — | 200 — | — |
| GET | `/api/recommendations/fresh/` | — | — | 200 — | — |
| GET | `/api/recommendations/suggest/{song_uuid}/` | path song_uuid | — | 200 — | — |
| GET | `/api/search/` | — | — | 200 — | — |
| GET | `/api/seo/artist/{artistname}/` | path artistname | — | 200 — | — |
| GET | `/api/seo/sitemap/` | — | — | 200 — | — |
| GET | `/api/seo/song/{unique_id}/` | path unique_id | — | 200 — | — |
| DELETE | `/api/short-video-comments/{comment_id}/` | path comment_id | — | 204 — | — |
| POST | `/api/short-video-comments/{comment_id}/like/` | path comment_id | — | 200 — | — |
| GET | `/api/short-videos/{uuid}/comments/` | path uuid | — | 200 — | — |
| POST | `/api/short-videos/{uuid}/comments/` | path uuid | — | 200 — | — |
| POST | `/api/short-videos/{uuid}/like/` | path uuid | — | 200 — | — |
| POST | `/api/short-videos/{uuid}/share/` | path uuid | — | 200 — | — |
| GET | `/api/shorts/{uuid}/` | path uuid | — | 200 ShortVideoDetail | — |
| GET | `/api/shorts/explore/` | query cursor | — | 200 PaginatedShortVideoList | — |
| POST | `/api/songs/{song_id}/like/` | path song_id | — | 200 — | — |
| POST | `/api/songs/{unique_id}/skip/` | path unique_id | — | 200 — | — |
| GET | `/api/songs/liked/status/` | — | — | 200 — | — |
| GET | `/api/subscriptions/access/payments/` | query page, query page_size | — | 200 PaginatedAdminPaymentList | — |
| GET | `/api/subscriptions/access/revenue/` | — | — | 200 — | — |
| GET | `/api/subscriptions/access/revenue/chart/` | — | — | 200 — | — |
| GET | `/api/subscriptions/access/subscriptions/` | query page, query page_size | — | 200 PaginatedAdminSubscriptionList | — |
| GET | `/api/subscriptions/artists/{artistname}/subscription/` | path artistname | — | 200 — | — |
| POST | `/api/subscriptions/artists/{artistname}/subscription/` | path artistname | — | 200 — | — |
| POST | `/api/subscriptions/artists/{artistname}/subscription/purchase/` | path artistname | — | 200 — | — |
| POST | `/api/subscriptions/artists/subscription/tracks/{song_id}/` | path song_id | — | 200 — | — |
| POST | `/api/subscriptions/artists/subscription/tracks/{song_id}/approval/` | path song_id | — | 200 — | — |
| GET | `/api/subscriptions/artists/subscription/tracks/{song_id}/status/` | path song_id | — | 200 — | — |
| GET | `/api/subscriptions/me/` | — | — | 200 — | — |
| GET | `/api/subscriptions/me/artist-subscriptions/` | — | — | 200 — | — |
| GET | `/api/subscriptions/plans/` | — | — | 200 array of SubscriptionPlan | — |
| POST | `/api/subscriptions/purchase/` | — | — | 200 — | — |
| GET | `/api/subscriptions/songs/{song_id}/subscription/access/` | path song_id | — | 200 — | — |
| GET | `/api/tracks/{unique_id}/` | path unique_id | — | 200 SongPlayer | — |
| GET | `/api/trending/` | — | — | 200 — | — |
| GET | `/api/tt/recommendations/` | — | — | 200 — | — |
| GET | `/api/tt/recommendations/categories/` | — | — | 200 — | — |
| GET | `/api/users/` | — | — | 200 array of User | — |
| POST | `/api/users/` | — | CustomUserCreate | 201 CustomUserCreate | — |
| GET | `/api/users/{id}/` | path id | — | 200 User | — |
| PUT | `/api/users/{id}/` | path id | User | 200 User | — |
| PATCH | `/api/users/{id}/` | path id | PatchedUser | 200 User | — |
| DELETE | `/api/users/{id}/` | path id | — | 204 — | — |
| GET | `/api/users/me/` | — | — | 200 User | — |
| PUT | `/api/users/me/` | — | User | 200 User | — |
| PATCH | `/api/users/me/` | — | PatchedUser | 200 User | — |
| DELETE | `/api/users/me/` | — | — | 204 — | — |
| POST | `/api/users/reset_email/` | — | SendEmailReset | 200 SendEmailReset | — |
| POST | `/api/users/reset_email_confirm/` | — | UsernameResetConfirm | 200 UsernameResetConfirm | — |
| POST | `/api/users/reset_password/` | — | SendEmailReset | 200 SendEmailReset | — |
| POST | `/api/users/reset_password_confirm/` | — | PasswordResetConfirmRetype | 200 PasswordResetConfirmRetype | — |
| POST | `/api/users/set_email/` | — | SetUsername | 200 SetUsername | — |
| POST | `/api/users/set_password/` | — | SetPassword | 200 SetPassword | — |
| GET | `/api/view/` | — | — | 200 array of ViewSerlizers | — |
| POST | `/api/view/` | — | ViewSerlizers | 201 ViewSerlizers | — |
| DELETE | `/api/view/{id}/` | path id | — | 204 — | — |
| POST | `/users/jwt/create/` | — | TokenObtainPair | 200 TokenObtainPair | — |
| POST | `/users/jwt/refresh/` | — | TokenRefresh | 200 TokenRefresh | — |
| POST | `/users/jwt/verify/` | — | TokenVerify | 200 TokenVerify | — |
| GET | `/users/users/` | — | — | 200 array of User | — |
| POST | `/users/users/` | — | CustomUserCreate | 201 CustomUserCreate | — |
| GET | `/users/users/{id}/` | path id | — | 200 User | — |
| PUT | `/users/users/{id}/` | path id | User | 200 User | — |
| PATCH | `/users/users/{id}/` | path id | PatchedUser | 200 User | — |
| DELETE | `/users/users/{id}/` | path id | — | 204 — | — |
| GET | `/users/users/me/` | — | — | 200 User | — |
| PUT | `/users/users/me/` | — | User | 200 User | — |
| PATCH | `/users/users/me/` | — | PatchedUser | 200 User | — |
| DELETE | `/users/users/me/` | — | — | 204 — | — |
| POST | `/users/users/reset_email/` | — | SendEmailReset | 200 SendEmailReset | — |
| POST | `/users/users/reset_email_confirm/` | — | UsernameResetConfirm | 200 UsernameResetConfirm | — |
| POST | `/users/users/reset_password/` | — | SendEmailReset | 200 SendEmailReset | — |
| POST | `/users/users/reset_password_confirm/` | — | PasswordResetConfirmRetype | 200 PasswordResetConfirmRetype | — |
| POST | `/users/users/set_email/` | — | SetUsername | 200 SetUsername | — |
| POST | `/users/users/set_password/` | — | SetPassword | 200 SetPassword | — |

## موانع فریم‌های مرحلهٔ ادامه

قراردادهای فعلی اعلان‌ها، هنرمندان موردعلاقه، پروفایل، تغییر رمز، پلی‌لیست و متن زمان‌دار برای استفادهٔ فرانت موجود هستند. در این مرحله هیچ تغییر Backend لازم نبود. قراردادهای زیر باید پیش از تبدیل پیش‌نمایش‌های مربوطه به قابلیت واقعی مشخص شوند.

| فریم‌ها | قرارداد موردنیاز |
| --- | --- |
| Merch، محصول، سبد، Checkout و سفارش | کاتالوگ و موجودی و گونهٔ محصول، سبد کاربر، مبلغ محاسبه‌شده در سرور، آغاز و استعلام پرداخت، ثبت سفارش با تکرار امن و پیگیری ارسال |
| Live | برنامهٔ اجرا، دسترسی به جریان رسانه و وضعیت پخش |
| Mood Collections | فهرست و محتوای مجموعه‌های حال‌وهوا. ژانرهای Explore یک طبقه‌بندی جدا هستند. |
| Fanclub | عضویت و گفتگو برای هنرمند با مجوزهای لازم |
| OTP | ارسال، تأیید و ارسال مجدد با انقضا و محدودیت تلاش |
| رویداد امنیتی و دستگاه‌ها | فهرست رخدادهای حساب، نشست‌های فعال و ابطال نشست مشخص |
| کیفیت استریم | فهرست کیفیت‌های واقعاً در دسترس و ذخیرهٔ انتخاب کاربر |
| ترجیحات اعلان | خواندن و ذخیرهٔ تنظیمات بر اساس نوع و کانال. ثبت اشتراک Push یک عملیات جداست. |
| فاکتور | فهرست و دریافت امن فاکتورهای متعلق به کاربر. API پرداخت مدیریت برای این کاربرد استفاده نمی‌شود. |
| آنبوردینگ ژانر | خواندن و ذخیرهٔ ترجیحات ژانر. علاقه‌مندی به آرتیست از قرارداد مستقل موجود استفاده می‌کند. |

پیش‌نمایش‌های باقی‌مانده فقط در اجرای Development با `NEXT_PUBLIC_ENABLE_MOCKS=true` در دسترس‌اند. Checkout، سفارش‌ها و فاکتورها در این پیش‌نمایش هم پیام موفقیت ساختگی ندارند.
