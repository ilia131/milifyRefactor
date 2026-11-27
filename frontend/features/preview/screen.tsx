"use client";

import { Suspense } from "react";
import type { ReactNode } from "react";
import { PageHeading } from "@/features/catalog/ui/catalog";
import { type PreviewFeature, previewFeatures } from "./fixtures";
import { Cart, Merch, Orders, Product } from "./storefront";
import { Fanclub, Live, Moods } from "./music";
import { Devices, Invoices, Otp, Preferences, Quality, Security } from "./account";

const screens: Record<PreviewFeature, ReactNode> = {
  merch: <Merch />,
  product: <Suspense fallback={<p className="catalog-state" role="status">در حال آماده‌سازی پیش‌نمایش…</p>}><Product /></Suspense>,
  cart: <Cart />,
  checkout: <Cart checkout />,
  orders: <Orders />,
  live: <Live />,
  moods: <Moods />,
  fanclub: <Fanclub />,
  otp: <Otp />,
  security: <Security />,
  devices: <Devices />,
  quality: <Quality />,
  preferences: <Preferences />,
  invoices: <Invoices />,
};

export default function PreviewScreen({ feature }: { feature: PreviewFeature }) {
  return <main className="preview-flow">
    <PageHeading title={previewFeatures[feature].title} />
    {screens[feature]}
  </main>;
}
