import { TeamClient } from "@/components/public/TeamClient";
import { getPublicSiteData } from "@/lib/site-data";

export default function TeamPage() {
  const { settings, teamPage } = getPublicSiteData();
  return <TeamClient settings={settings} teamPage={teamPage} />;
}
