import { GalleryPageClient } from "@/components/public/GalleryPageClient";
import { getPublicSiteData } from "@/lib/site-data";

export default function GalleryPage() {
  const { settings, media } = getPublicSiteData();

  return <GalleryPageClient settings={settings} media={media} />;
}
