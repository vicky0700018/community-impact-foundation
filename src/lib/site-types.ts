export type FocusArea = {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  visible: boolean;
};
export type Initiative = {
  id: string;
  title: string;
  description: string;
  details: string;
  image: string;
  icon: string;
  visible: boolean;
};
export type Stat = { id: string; label: string; value: number; suffix: string; visible: boolean; verified?: boolean };
export type ProgressItem = { id: string; label: string; percent: number; visible: boolean; verified?: boolean };
export type ImpactSection = {
  id: string;
  title: string;
  body: string;
  image: string;
  visible: boolean;
};
export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  featured: boolean;
  visible: boolean;
};
export type Director = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  visible: boolean;
};
export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  isDemo?: boolean;
  visible: boolean;
};
export type ValueItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
  visible: boolean;
};
export type ApproachStep = { id: string; title: string; description: string; visible: boolean };
export type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
  status: string;
};

export type HomeContent = {
  heroHeading: string;
  heroDescription: string;
  heroImage: string;
  heroPrimaryLabel: string;
  heroPrimaryLink?: string;
  heroSecondaryLabel: string;
  heroSecondaryLink?: string;
  introHeading: string;
  introBody: string;
  introImage: string;
  mission: string;
  vision: string;
  focusHeading: string;
  focusIntro: string;
  showImpact: boolean;
  showGallery: boolean;
  showTestimonials?: boolean;
  ctaHeading: string;
  ctaBody: string;
  ctaPrimaryLabel: string;
  ctaPrimaryLink?: string;
  ctaSecondaryLabel: string;
  ctaSecondaryLink?: string;
};
export type AboutContent = {
  overview: string;
  whoWeAre: string;
  purpose: string;
  approachIntro: string;
  image: string;
};
export type ImpactContent = { intro: string; statsNote: string; testimonialsNote: string };
export type ContactContent = {
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  formHeading: string;
  formIntro: string;
  mapQuery: string;
};
export type SeoEntry = { title: string; description: string };
export type PageKey = "home" | "about" | "initiatives" | "impact" | "gallery" | "contact";
export type SettingsContent = {
  siteName: string;
  tagline: string;
  footerDescription: string;
  showFloatingButtons: boolean;
  showDemoLabels: boolean;
};
export type ProfileContent = { name: string; role: string; email: string };

export type AdminActivity = {
  id: string;
  action: string;
  section: string;
  detail: string;
  timestamp: string;
};

export type SiteContent = {
  home: HomeContent;
  about: AboutContent;
  impact: ImpactContent;
  contact: ContactContent;
  settings: SettingsContent;
  profile: ProfileContent;
  seo: Record<PageKey, SeoEntry>;
  focusAreas: FocusArea[];
  approachSteps: ApproachStep[];
  values: ValueItem[];
  initiatives: Initiative[];
  stats: Stat[];
  progress: ProgressItem[];
  impactSections: ImpactSection[];
  gallery: GalleryItem[];
  directors: Director[];
  testimonials: Testimonial[];
  enquiries: Enquiry[];
  galleryCategories?: string[];
  activities?: AdminActivity[];
};
