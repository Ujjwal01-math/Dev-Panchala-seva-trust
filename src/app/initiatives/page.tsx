import { InitiativesClient } from "@/components/public/InitiativesClient";
import { getPublicSiteData } from "@/lib/site-data";

export default function InitiativesPage() {
  const { settings, initiativesPage } = getPublicSiteData();
  return <InitiativesClient settings={settings} initiativesPage={initiativesPage} />;
}
