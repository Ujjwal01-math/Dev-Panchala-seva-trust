import siteSettingsJson from "@/data/site-settings.json";
import type {
  PublicBlog,
  PublicMedia,
  PublicProgram,
  PublicSettings,
  PublicStat,
  PublicSupporter,
  PublicTrustee,
} from "@/components/public/PublicHomeClient";

export interface PublicGalleryCategory {
  id: string;
  name: string;
  description: string;
  photos: (PublicMedia & { createdAt: string })[];
}

export interface AboutPageData {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  storyHeading: string;
  storyBody: string;
  storyImage: string;
  vision: string;
  mission: string;
  coreValues: { title: string; description: string }[];
}

export interface FounderPageData {
  heroTitle: string;
  heroSubtitle: string;
  bioHeading: string;
  bioBody: string;
  visionNote: string;
  achievements: string[];
}

export interface InitiativeItem {
  id: number;
  category: "Education" | "Environment" | "Social Welfare";
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  highlight: string;
}

export interface InitiativesPageData {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  items: InitiativeItem[];
}

export interface TeamMemberItem {
  id: number;
  name: string;
  role: string;
  group: string;
  photo: string;
  bio: string;
}

export interface TeamPageData {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  members: TeamMemberItem[];
}

export interface MarathonPageData {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  eventDate: string;
  location: string;
  description: string;
  stats: { label: string; value: string }[];
  highlights: { title: string; description: string }[];
  gallery: { title: string; image: string }[];
}

export interface YouthEngagementPageData {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  description: string;
  stats: { label: string; value: string }[];
  programs: { title: string; description: string; image: string }[];
  gallery: { title: string; image: string }[];
}

export interface BankDetailsData {
  accountName: string;
  accountNumber: string;
  upiId: string;
  bankName: string;
  ifscCode: string;
  branch: string;
  qrCodeImage: string;
}

export interface DonatePageData {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  appealImage: string;
  appealTitle: string;
  appealDescription: string;
  note: string;
  impactTiers: { amount: string; title: string; description: string }[];
}

interface RawSiteSettings {
  ngo_name: string;
  regional_name: string;
  tagline: string;
  registration_info: string;
  logo_url: string;
  theme: {
    preset?: string;
    primary_color: string;
    secondary_color: string;
    accent_color: string;
    surface_color: string;
    text_color: string;
    font_style: string;
  };
  hero_badge: string;
  hero_title: string;
  description: string;
  hero_image: string;
  hero_primary_cta: string;
  hero_secondary_cta: string;
  about_title: string;
  about_description: string;
  founder_name: string;
  founder_role: string;
  founder_quote: string;
  founder_image: string;
  trustee_section_badge?: string;
  trustee_section_title?: string;
  contact_email: string;
  contact_phone: string;
  whatsapp_number: string;
  address: string;
  footer_copyright: string;
  facebook_url?: string;
  instagram_url?: string;
  youtube_url?: string;
  linkedin_url?: string;
  impact_stats?: { label: string; value: string; suffix?: string; icon_name?: string }[];
  programs?: {
    slug: string;
    title: string;
    hindi_title?: string;
    category: string;
    short_desc: string;
    full_desc: string;
    image: string;
    icon_name?: string;
    is_active?: boolean;
  }[];
  gallery_categories?: {
    name: string;
    description?: string;
    photos?: { title: string; image: string; alt_text?: string; date?: string }[];
  }[];
  trustees?: { name: string; role: string; photo: string; message: string }[];
  supporters?: { name: string; category?: string; logo?: string; website?: string }[];
  stories?: {
    slug: string;
    title: string;
    category: string;
    excerpt: string;
    content: string;
    cover_image: string;
    author_name?: string;
    published_at?: string;
    is_published?: boolean;
  }[];
  about_page?: {
    hero_title?: string;
    hero_subtitle?: string;
    hero_image?: string;
    story_heading?: string;
    story_body?: string;
    story_image?: string;
    vision?: string;
    mission?: string;
    core_values?: { title: string; description: string }[];
  };
  founder_page?: {
    hero_title?: string;
    hero_subtitle?: string;
    bio_heading?: string;
    bio_body?: string;
    vision_note?: string;
    achievements?: { text: string }[];
  };
  initiatives_page?: {
    hero_title?: string;
    hero_subtitle?: string;
    hero_image?: string;
    items?: {
      category?: string;
      title: string;
      short_desc: string;
      full_desc?: string;
      image: string;
      highlight?: string;
    }[];
  };
  team_page?: {
    hero_title?: string;
    hero_subtitle?: string;
    hero_image?: string;
    members?: {
      name: string;
      role: string;
      group?: string;
      photo: string;
      bio: string;
    }[];
  };
  marathon_page?: {
    hero_title?: string;
    hero_subtitle?: string;
    hero_image?: string;
    event_date?: string;
    location?: string;
    description?: string;
    stats?: { label: string; value: string }[];
    highlights?: { title: string; description: string }[];
    gallery?: { title: string; image: string }[];
  };
  youth_engagement_page?: {
    hero_title?: string;
    hero_subtitle?: string;
    hero_image?: string;
    description?: string;
    stats?: { label: string; value: string }[];
    programs?: { title: string; description: string; image: string }[];
    gallery?: { title: string; image: string }[];
  };
  bank_details?: {
    account_name?: string;
    account_number?: string;
    upi_id?: string;
    bank_name?: string;
    ifsc_code?: string;
    branch?: string;
    qr_code_image?: string;
  };
  donate_page?: {
    hero_title?: string;
    hero_subtitle?: string;
    hero_image?: string;
    appeal_image?: string;
    appeal_title?: string;
    appeal_description?: string;
    upi_id?: string;
    qr_code_image?: string;
    bank_name?: string;
    account_name?: string;
    account_number?: string;
    ifsc_code?: string;
    note?: string;
    impact_tiers?: { amount: string; title: string; description: string }[];
  };
}

function toCategorySlug(name: string, index: number): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || `category-${index + 1}`;
}

export function getPublicSiteData() {
  const data = siteSettingsJson as RawSiteSettings;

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
    trusteeSectionBadge: data.trustee_section_badge || "Leadership & Governance",
    trusteeSectionTitle: data.trustee_section_title || "Message From Our Trustee",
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

  let photoCounter = 1;
  const galleryCategories: PublicGalleryCategory[] = (data.gallery_categories || []).map(
    (cat, catIdx) => {
      const id = toCategorySlug(cat.name, catIdx);
      const photos = (cat.photos || []).map((photo) => ({
        id: photoCounter++,
        title: photo.title,
        category: cat.name,
        imageUrl: photo.image,
        altText: photo.alt_text || photo.title,
        createdAt: photo.date || "2026-12-01T10:00:00.000Z",
      }));
      return { id, name: cat.name, description: cat.description || "", photos };
    }
  );

  const media: (PublicMedia & { createdAt: string })[] = galleryCategories.flatMap(
    (cat) => cat.photos
  );

  const trustees: PublicTrustee[] = (data.trustees || []).map((t, idx) => ({
    id: idx + 1,
    name: t.name,
    role: t.role,
    photo: t.photo || data.founder_image,
    message: t.message,
  }));

  const supporters: PublicSupporter[] = (data.supporters || []).map((s, idx) => ({
    id: idx + 1,
    name: s.name,
    category: s.category || "Supporting Partner",
    logo: s.logo || "",
    website: s.website || "",
  }));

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

  const aboutPage: AboutPageData = {
    heroTitle: data.about_page?.hero_title || `About ${data.ngo_name}`,
    heroSubtitle: data.about_page?.hero_subtitle || data.tagline,
    heroImage: data.about_page?.hero_image || data.hero_image,
    storyHeading: data.about_page?.story_heading || data.about_title,
    storyBody: data.about_page?.story_body || data.about_description,
    storyImage: data.about_page?.story_image || "/images/indian-shiksha.jpg",
    vision:
      data.about_page?.vision ||
      "An empowered, educated, and green Jammu & Kashmir where every family thrives with dignity.",
    mission:
      data.about_page?.mission ||
      "Deliver measurable grassroots change across Education, Environment, and Social Welfare.",
    coreValues: data.about_page?.core_values || [],
  };

  const founderPage: FounderPageData = {
    heroTitle: data.founder_page?.hero_title || "Our Founder",
    heroSubtitle:
      data.founder_page?.hero_subtitle ||
      "Driven by the belief that lasting social change begins at the grassroots.",
    bioHeading: data.founder_page?.bio_heading || "A Journey of Service",
    bioBody: data.founder_page?.bio_body || data.about_description,
    visionNote: data.founder_page?.vision_note || data.founder_quote,
    achievements: (data.founder_page?.achievements || []).map((a) => a.text),
  };

  const initiativesPage: InitiativesPageData = {
    heroTitle: data.initiatives_page?.hero_title || "Our Initiatives",
    heroSubtitle:
      data.initiatives_page?.hero_subtitle ||
      "Programs focused on Education, Environment, and Social Welfare.",
    heroImage: data.initiatives_page?.hero_image || "/images/indian-paryavaran.jpg",
    items: (data.initiatives_page?.items || []).map((item, idx) => ({
      id: idx + 1,
      category:
        item.category === "Environment" || item.category === "Social Welfare"
          ? item.category
          : "Education",
      title: item.title,
      shortDesc: item.short_desc,
      fullDesc: item.full_desc || item.short_desc,
      image: item.image,
      highlight: item.highlight || "",
    })),
  };

  const teamPage: TeamPageData = {
    heroTitle: data.team_page?.hero_title || "Our Team",
    heroSubtitle:
      data.team_page?.hero_subtitle ||
      "Meet the dedicated people behind Dev Panchala Sewa Trust.",
    heroImage: data.team_page?.hero_image || data.hero_image,
    members: (data.team_page?.members || []).map((m, idx) => ({
      id: idx + 1,
      name: m.name,
      role: m.role,
      group: m.group || "Core Team",
      photo: m.photo,
      bio: m.bio,
    })),
  };

  const marathonPage: MarathonPageData = {
    heroTitle: data.marathon_page?.hero_title || "Community Marathon",
    heroSubtitle:
      data.marathon_page?.hero_subtitle ||
      "Running together for Education, Green Hills, and Youth Wellness.",
    heroImage: data.marathon_page?.hero_image || data.hero_image,
    eventDate: data.marathon_page?.event_date || "Annual Edition",
    location: data.marathon_page?.location || "Jammu & Kashmir, India",
    description: data.marathon_page?.description || "",
    stats: data.marathon_page?.stats || [],
    highlights: data.marathon_page?.highlights || [],
    gallery: data.marathon_page?.gallery || [],
  };

  const youthEngagementPage: YouthEngagementPageData = {
    heroTitle: data.youth_engagement_page?.hero_title || "Youth Engagement",
    heroSubtitle:
      data.youth_engagement_page?.hero_subtitle ||
      "Empowering young changemakers across Jammu & Kashmir.",
    heroImage: data.youth_engagement_page?.hero_image || "/images/indian-paryavaran.jpg",
    description: data.youth_engagement_page?.description || "",
    stats: data.youth_engagement_page?.stats || [],
    programs: data.youth_engagement_page?.programs || [],
    gallery: data.youth_engagement_page?.gallery || [],
  };

  const bankDetails: BankDetailsData = {
    accountName:
      data.bank_details?.account_name ||
      data.donate_page?.account_name ||
      data.ngo_name,
    accountNumber:
      data.bank_details?.account_number ||
      data.donate_page?.account_number ||
      "",
    upiId: data.bank_details?.upi_id || data.donate_page?.upi_id || "",
    bankName:
      data.bank_details?.bank_name || data.donate_page?.bank_name || "",
    ifscCode:
      data.bank_details?.ifsc_code || data.donate_page?.ifsc_code || "",
    branch: data.bank_details?.branch || "",
    qrCodeImage:
      data.bank_details?.qr_code_image || data.donate_page?.qr_code_image || "",
  };

  const donatePage: DonatePageData = {
    heroTitle: data.donate_page?.hero_title || "Support Our Mission",
    heroSubtitle:
      data.donate_page?.hero_subtitle ||
      "Contribute to Education, Environment, and Social Welfare across Jammu & Kashmir.",
    heroImage: data.donate_page?.hero_image || "/images/indian-shiksha.jpg",
    appealImage: data.donate_page?.appeal_image || "",
    appealTitle: data.donate_page?.appeal_title || "Why Your Support Matters",
    appealDescription: data.donate_page?.appeal_description || "",
    note:
      data.donate_page?.note ||
      "Every pledge receives an instant reference code. Our team will share verified receipt details.",
    impactTiers: data.donate_page?.impact_tiers || [],
  };

  return {
    settings,
    programs,
    stats,
    galleryCategories,
    media,
    trustees,
    supporters,
    blogs,
    aboutPage,
    founderPage,
    initiativesPage,
    teamPage,
    marathonPage,
    youthEngagementPage,
    bankDetails,
    donatePage,
  };
}
