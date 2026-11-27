import { notFound } from "next/navigation";
import { previewFeatures, type PreviewFeature } from "@/features/preview/fixtures";
import PreviewScreen from "@/features/preview/screen";

export function generateStaticParams() {
  return Object.keys(previewFeatures).map(feature => ({ feature }));
}

export default async function PreviewFeaturePage({ params }: { params: Promise<{ feature: string }> }) {
  const { feature } = await params;
  if (!Object.hasOwn(previewFeatures, feature)) notFound();
  return <PreviewScreen key={feature} feature={feature as PreviewFeature} />;
}
