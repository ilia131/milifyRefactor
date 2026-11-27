"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  ["/browse", "برای شما"],
  ["/browse/music", "آهنگ‌ها"],
  ["/browse/albums", "آلبوم‌ها"],
  ["/browse/trackpacks", "اشتراک ویژه"],
];

export default function BrowseLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <>
    <nav className="catalog-tabs" aria-label="دسته‌های مرور">
      {tabs.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
    </nav>
    {children}
  </>;
}
