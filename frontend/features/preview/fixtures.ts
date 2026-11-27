export const previewFeatures = {
  merch: { title: "فروشگاه مرچ", frame: "1310:17643", group: "فروشگاه" },
  product: { title: "جزئیات محصول", frame: "1310:31822", group: "فروشگاه" },
  cart: { title: "سبد خرید", frame: "1310:15874", group: "فروشگاه" },
  checkout: { title: "تسویه‌حساب", frame: "1310:15365", group: "فروشگاه" },
  orders: { title: "پیگیری سفارش‌ها", frame: "1310:34916", group: "فروشگاه" },
  live: { title: "استیج زنده", frame: "1310:16406", group: "موسیقی" },
  moods: { title: "مجموعه‌های حال‌وهوا", frame: "1310:25641", group: "موسیقی" },
  fanclub: { title: "باشگاه هواداران", frame: "1310:37250", group: "موسیقی" },
  otp: { title: "تأیید پیامکی", frame: "1310:15167", group: "حساب" },
  security: { title: "رویدادهای امنیتی", frame: "1310:21436", group: "حساب" },
  devices: { title: "دستگاه‌های متصل", frame: "1310:31450", group: "حساب" },
  quality: { title: "کیفیت استریم", frame: "1310:28509", group: "حساب" },
  preferences: { title: "ترجیحات اعلان", frame: "1310:36706", group: "حساب" },
  invoices: { title: "فاکتورها", frame: "1310:32516", group: "حساب" },
} as const;

export type PreviewFeature = keyof typeof previewFeatures;

export const previewEnabled = process.env.NEXT_PUBLIC_ENABLE_MOCKS === "true";

export const products = [
  { id: "merch-hoodie", name: "هودی مشکی اجرا", description: "پنبه‌ای، با طرح مینیمال میلیفای روی سینه", price: 1290000, variants: ["M", "L", "XL"], category: "پوشاک" },
  { id: "merch-cap", name: "کلاه استودیویی", description: "کلاه قابل تنظیم با نشان گلدوزی‌شده", price: 429000, variants: ["آزاد"], category: "پوشاک" },
  { id: "merch-print", name: "پوستر صدای شب", description: "چاپ مات از مجموعهٔ طراحی میلیفای", price: 245000, variants: ["A3", "A2"], category: "چاپ" },
];

export const liveSessions = [
  { id: "live-rooftop", title: "اجرای شب‌های تهران", artist: "گروه مدار", schedule: "پنج‌شنبه · ۲۰:۳۰" },
  { id: "live-studio", title: "آکوستیک در استودیو", artist: "رها مهر", schedule: "جمعه · ۱۹:۰۰" },
];

export const moods = [
  { id: "mood-midnight", name: "رانندگی در شب", genre: "الکترونیک", description: "قطعه‌های کم‌کلام برای خیابان‌های خالی", tracks: 18 },
  { id: "mood-focus", name: "تمرکز آرام", genre: "بی‌کلام", description: "همراه کار و مطالعه", tracks: 26 },
  { id: "mood-rooftop", name: "پشت‌بام جمعه", genre: "مستقل", description: "صداهای تازه از هنرمندان مستقل", tracks: 14 },
  { id: "mood-morning", name: "صبح روشن", genre: "پاپ", description: "شروع روز با ریتم‌های سبک", tracks: 21 },
];

export const devices = [
  { id: "device-current", name: "Chromium · لپ‌تاپ", lastSeen: "نشست فعلی", current: true },
  { id: "device-other", name: "Android · موبایل", lastSeen: "آخرین فعالیت دیروز", current: false },
];

export const securityEvents = [
  { id: "event-01", action: "ورود موفق", device: "Chromium", date: "۱۴۰۵/۰۹/۰۵" },
  { id: "event-02", action: "تمدید نشست", device: "Android", date: "۱۴۰۵/۰۹/۰۴" },
  { id: "event-03", action: "خروج از دستگاه", device: "Safari", date: "۱۴۰۵/۰۹/۰۱" },
];

export const invoices = [
  { id: "demo-invoice-01", title: "اشتراک ویژهٔ ماهانه", amount: 129000, date: "۱۴۰۵/۰۹/۰۵", status: "نمونهٔ پرداخت‌شده" },
  { id: "demo-invoice-02", title: "تمدید ماهانه", amount: 129000, date: "۱۴۰۵/۰۸/۰۵", status: "نمونهٔ لغوشده" },
];

export const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";
export const demoCode = "13579";
