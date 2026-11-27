# وضعیت تکمیل ۴۷ فریم Milify

متادیتای ۴۷ فریم در Inventory قبلی موجود است. درخواست تازهٔ Design Context با پیام «You've reached the Figma MCP tool call limit on the Starter plan» رد شد. وضعیت Partial برای جریان‌های موجود یا بهبودیافته است که تأیید نهایی طراحی ندارند. این مرحله هیچ فریم تازه‌ای را Done اعلام نمی‌کند.

[Inventory اولیه](FIGMA_PAGE_INVENTORY.md) · [وضعیت اتصال API](API_INTEGRATION_STATUS.md)

| فریم | وضعیت | شواهد و مانع |
| --- | --- | --- |
| `1310:12349` شورتز موزیک \| Milify | Partial | شورتز مستقل در `/explore/shorts` |
| `1310:12915` ثبت‌نام در میلی‌فای \| Milify Register | Partial | فرم پیشین با برند و پوسته در `/auth/register` |
| `1310:13144` برترین‌های Milify \| Top Charts | Partial | گرید ترند در `/trending` |
| `1310:14077` کتابخانه من \| Milify | Partial | کتابخانه و حالات داده در `/library` |
| `1310:14589` آنبوردینگ انتخاب علایق موسیقی \| Milify Onboarding | Partial | انتخاب و حذف هنرمند از علاقه‌مندی‌های واقعی در `/auth/favorite-artist`. ذخیرهٔ ترجیحات ژانر باز است. |
| `1310:14951` ورود به حساب کاربری \| Milify Login | Partial | فرم ایمیل و پوسته در `/auth/login` |
| `1310:15167` تأیید کد پیامکی (OTP) \| Milify | Mock | `/preview/otp` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:15365` صفحه پرداخت و درگاه بانکی \| Milify Checkout | Blocked | `/preview/checkout` فقط Development. قرارداد مالی در دسترس نیست. |
| `1310:15874` سبد خرید و تسویه‌حساب \| Milify | Mock | `/preview/cart` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:16406` استیج پخش زنده کنسرت \| Milify | Mock | `/preview/live` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:16996` مدیریت اشتراک و صورت‌حساب \| Milify Subscription | Partial | پلن و وضعیت فعلی در `/browse/trackpacks` |
| `1310:17643` فروشگاه رسمی مرچ و اکسسوری \| Milify | Mock | `/preview/merch` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:18302` پلیر تمام‌صفحه شورتز \| Milify Shorts Player | Partial | Viewer موجود روی مسیر مستقل در `/explore/shorts` |
| `1310:18812` پروفایل شروین حاجی‌پور \| Milify | Partial | پروفایل API موجود با Loading و خطا و Retry. |
| `1310:19583` فهرست کامل آهنگ‌های شروین حاجی‌پور \| Milify Artist All Tracks | Partial | Discography واقعی با صفحه‌بندی Cursor، RTL، خطا و Retry. |
| `1310:20291` پاپ‌اور سریع اعلان‌ها در هدر \| Milify Header Notifications | Partial | پنجرهٔ هدر با پنج اعلان اخیر، خواندن تکی و گروهی و پیوند مرکز. |
| `1310:20649` کاوش موسیقی \| Milify | Partial | چیدمان مرجع با بخش‌های متصل در `/explore` |
| `1310:21436` تاریخچه رویدادهای امنیتی و نشست‌ها \| Milify Security Logs | Mock | `/preview/security` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:22117` پخش زنده و متن همگام ترانه \| Milify Now Playing | Partial | Lyrics زمان‌دار موجود است. طراحی این فریم باز است. |
| `1310:22720` پروفایل آرتیست — تب شورتز \| Milify | Partial | تب Shorts از فهرست واقعی پروفایل و Viewer موجود استفاده می‌کند. وضعیت خالی اضافه شد. |
| `1310:23698` پخش‌شده‌های اخیر \| Milify Recently Played | Partial | صفحهٔ تاریخچه و بخش خانه در `/library/history` |
| `1310:24233` دسته‌بندی و ژانرهای موسیقی \| Milify Categories | Partial | ژانرهای API در کاوش و جست‌وجو در `/explore و /search` |
| `1310:25086` دسته‌بندی و ژانرهای موسیقی \| Milify Categories | Partial | ژانرهای API در چیدمان مشترک در `/explore و /search` |
| `1310:25641` مجموعه‌های حال‌وهوا \| Milify Mood Collections | Mock | `/preview/moods` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:26421` مرکز اعلان‌ها و هشدارها \| Milify Notifications | Partial | مرکز اعلان‌ها با خواندن تکی، گروهی، حذف و Retry. |
| `1310:26988` پروفایل کاربری و تنظیمات حساب \| Milify User Profile & Settings | Partial | پروفایل و تنظیمات قبلی از API جاری استفاده می‌کنند. |
| `1310:27613` تنظیمات امنیت و رمز عبور \| Milify Security & Password Settings | Partial | مسیر تغییر رمز موجود است و لینک تنظیمات اصلاح شد. |
| `1310:28102` منوی کشویی حساب کاربری در هدر \| Milify User Profile Dropdown | Partial | منوی حساب قبلی در هدر موجود است. |
| `1310:28509` تنظیمات کیفیت استریم (Hi-Res Audio) \| Milify | Mock | `/preview/quality` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:29133` ترندهای داغ موسیقی \| Milify Hot Trends | Partial | فهرست ترند در `/trending` |
| `1310:29986` پلن‌های اشتراک ویژه \| Milify Premium | Partial | گرید پلن و تأیید خرید در `/browse/trackpacks` |
| `1310:30597` هنرمندان محبوب \| Milify Popular Artists | Partial | فهرست و بخش هنرمندان در `/artists` و `/browse` |
| `1310:31450` مدیریت دستگاه‌های متصل \| Milify | Mock | `/preview/devices` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:31822` جزئیات هودی بلک‌ادیشن شروین \| Milify Store | Mock | `/preview/product` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:32516` تاریخچه تراکنش‌ها و فاکتورهای مالی \| Invoices & Billing History | Blocked | `/preview/invoices` فقط Development. قرارداد مالی در دسترس نیست. |
| `1310:33251` خانه \| Milify | Partial | خانه با بخش‌های اصلی API در `/ و /browse` |
| `1310:34234` جزئیات آلبوم «عبور از مه» \| Milify Album Details | Partial | Hero، فیلتر ترک و صف آلبوم در `/album/[artistname]/[album_name]` |
| `1310:34916` سفارش‌ها و پیگیری مرسولات \| Milify Orders & Tracking | Blocked | `/preview/orders` فقط Development. قرارداد مالی در دسترس نیست. |
| `1310:35407` درباره و بیوگرافی شروین حاجی‌پور \| Milify Artist About | Partial | بیوگرافی در `/artist/[artistname]/about` |
| `1310:36006` جزئیات پلی‌لیست «رانندگی در شب» \| Milify Playlist Details | Partial | مسیر پویای پلی‌لیست موجود است. |
| `1310:36706` تنظیمات اعلان‌ها و اطلاع‌رسانی \| Milify Notifications Settings | Mock | `/preview/preferences` فقط Development. مسیر سرور تأیید نشده است. |
| `1310:37250` فن‌کلاب و نظرات هواداران شروین حاجی‌پور \| Milify | Mock | `/preview/fanclub` فقط Development. مسیر سرور تأیید نشده است. |
| `1313:37848` پلیر تمام‌صفحه و متن همگام موبایل \| Milify Now Playing | Partial | پلیر تمام‌صفحه و Lyrics موجود هستند. طراحی این فریم باز است. |
| `1313:38019` کاوش موسیقی موبایل \| Milify Explore | Partial | کاوش با گرید موبایل در `/explore` |
| `1313:38472` خانه موبایل \| Milify Mobile Home | Partial | Hero و بخش‌های کاتالوگ موبایل در `/ و /browse` |
| `1313:38939` پلیر تمام‌صفحه و متن همگام موبایل \| Milify Now Playing | Partial | پلیر تمام‌صفحه و Lyrics موجود هستند. طراحی این فریم باز است. |
| `1313:39117` شورتز موزیک موبایل \| Milify Shorts | Partial | شورتز مستقل و Viewer موجود در `/explore/shorts` |
