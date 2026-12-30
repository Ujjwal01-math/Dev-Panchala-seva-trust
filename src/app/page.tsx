import { PublicHomeClient } from "@/components/public/PublicHomeClient";
import { getPublicSiteData } from "@/lib/site-data";

export default function HomePage() {
  const { settings, programs, stats, media, trustees, supporters, blogs } =
    getPublicSiteData();

  return (
    <PublicHomeClient
      settings={settings}
      programs={programs}
      stats={stats}
      media={media}
      trustees={trustees}
      supporters={supporters}
      blogs={blogs}
    />
  );
}
