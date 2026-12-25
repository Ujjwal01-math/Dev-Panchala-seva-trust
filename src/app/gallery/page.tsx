import { GalleryPageClient } from "@/components/public/GalleryPageClient";
import { getPublicSiteData } from "@/lib/site-data";

export default function GalleryPage() {
  const { settings, galleryCategories } = getPublicSiteData();

  return <GalleryPageClient settings={settings} categories={galleryCategories} />;
}
