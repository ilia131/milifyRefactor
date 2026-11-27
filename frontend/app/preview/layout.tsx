import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { previewEnabled, previewFeatures } from "@/features/preview/fixtures";
import { PreviewSessionProvider } from "@/features/preview/session";

export const metadata: Metadata = { title: "پیش‌نمایش میلیفای", robots: { index: false, follow: false } };

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  if (!previewEnabled) notFound();
  const groups = ["فروشگاه", "موسیقی", "حساب"];
  return <PreviewSessionProvider>
    <div className="catalog-page preview-layout">
      <aside className="catalog-state preview-banner">
        {process.env.NODE_ENV === "development" && <strong dir="ltr">MOCK DATA</strong>}
        <p>محیط آزمایشی میلیفای. تعامل‌ها فقط روی داده‌های نمونه انجام می‌شوند. پرداخت، پیامک و پخش زندهٔ واقعی در این محیط انجام نمی‌شود.</p>
      </aside>
      <nav className="preview-nav" aria-label="صفحه‌های آزمایشی">
        <Link className="catalog-secondary" href="/preview">همهٔ پیش‌نمایش‌ها</Link>
        {groups.map(group => <div key={group}>
          <strong>{group}</strong>
          {Object.entries(previewFeatures).filter(([, feature]) => feature.group === group)
            .map(([key, feature]) => <Link key={key} href={`/preview/${key}`}>{feature.title}</Link>)}
        </div>)}
      </nav>
      {children}
    </div>
  </PreviewSessionProvider>;
}
