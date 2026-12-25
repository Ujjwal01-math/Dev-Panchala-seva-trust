import siteSettingsJson from "@/data/site-settings.json";
import type {
  PublicBlog,
  PublicMedia,
  PublicProgram,
  PublicSettings,
  PublicStat,
} from "@/components/public/PublicHomeClient";

export function getPublicSiteData(): {
  settings: PublicSettings;
  programs: PublicProgram[];
  stats: PublicStat[];
  media: (PublicMedia & { createdAt: string })[];
  blogs: PublicBlog[];
} {
  const data = siteSettingsJson;

  const settings: PublicSettings = {
    ngoName: data.ngo_name,
    regionalName: data.regional_name,
    tagline: data.tagline,
    registrationInfo: data.registration_info,
    logoUrl: data.logo_url,
    primaryColor: data.theme.primary_color,
    secondaryColor: data.theme.secondary_color,
    accentColor: data.theme.accent_color,
    surfaceColor: data.theme.surface_color,
    textColor: data.theme.text_color,
    fontStyle: data.theme.font_style,
    heroBadge: data.hero_badge,
    heroTitle: data.hero_title,
    heroSubtitle: data.description,
    heroImageUrl: data.hero_image,
    heroPrimaryCta: data.hero_primary_cta,
    heroSecondaryCta: data.hero_secondary_cta,
    aboutTitle: data.about_title,
    aboutDescription: data.about_description,
    founderName: data.founder_name,
    founderRole: data.founder_role,
    founderQuote: data.founder_quote,
    founderImageUrl: data.founder_image,
    contactEmail: data.contact_email,
    contactPhone: data.contact_phone,
    whatsappNumber: data.whatsapp_number,
    address: data.address,
    footerCopyright: data.footer_copyright,
    facebookUrl: data.facebook_url || "",
    instagramUrl: data.instagram_url || "",
    youtubeUrl: data.youtube_url || "",
    linkedinUrl: data.linkedin_url || "",
  };

  const programs: PublicProgram[] = (data.programs || [])
    .filter((p) => p.is_active !== false)
    .map((p, idx) => ({
      id: idx + 1,
      slug: p.slug,
      title: p.title,
      hindiTitle: p.hindi_title || "",
      category: p.category,
      shortDesc: p.short_desc,
      fullDesc: p.full_desc,
      imageUrl: p.image,
      iconName: p.icon_name || "HeartHandshake",
    }));

  const stats: PublicStat[] = (data.impact_stats || []).map((s, idx) => ({
    id: idx + 1,
    label: s.label,
    value: s.value,
    suffix: s.suffix || "",
    iconName: s.icon_name || "Users",
  }));

  const media: (PublicMedia & { createdAt: string })[] = (data.gallery_images || []).map(
    (m, idx) => ({
      id: idx + 1,
      title: m.title,
      category: m.category || "general",
      imageUrl: m.image,
      altText: m.alt_text || m.title,
      createdAt: m.date || "2026-12-01T10:00:00.000Z",
    })
  );

  const blogs: PublicBlog[] = (data.stories || [])
    .filter((b) => b.is_published !== false)
    .map((b, idx) => ({
      id: idx + 1,
      slug: b.slug,
      title: b.title,
      category: b.category,
      excerpt: b.excerpt,
      content: b.content,
      coverImage: b.cover_image,
      authorName: b.author_name || "Editorial Team",
      publishedAt: b.published_at || "2026-12-01T10:00:00.000Z",
    }));

  return { settings, programs, stats, media, blogs };
}
