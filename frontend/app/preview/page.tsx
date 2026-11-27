import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { PageHeading } from "@/features/catalog/ui/catalog";
import { previewFeatures } from "@/features/preview/fixtures";

export default function PreviewPage() {
  return <main className="preview-flow">
    <PageHeading title="پیش‌نمایش قابلیت‌ها" description="بخش‌هایی که هنوز قرارداد API ندارند را به صورت تعاملی بررسی کن." />
    <div className="preview-grid">{Object.entries(previewFeatures).map(([key, feature]) =>
      <Link className="catalog-card preview-index-card" key={key} href={`/preview/${key}`}>
        <div><span>{feature.group}</span><strong>{feature.title}</strong></div>
        <ArrowUpLeft size={19} aria-hidden="true" />
      </Link>
    )}</div>
  </main>;
}
