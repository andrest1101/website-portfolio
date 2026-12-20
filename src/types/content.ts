export const PROJECT_CATEGORIES = [
  "Mobile",
  "AI",
  "Health",
  "Education",
  "Assistive Technology",
  "IoT",
  "Web",
  "Finance",
  "Accessibility",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectStage = "planned" | "in-development" | "completed";

export type ProjectStatus = {
  label: string;
  stage: ProjectStage;
};

export type ProjectImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type ProjectExtraLink = {
  label: string;
  href: string;
};

export type ProjectLinks = {
  repository?: string;
  live?: string;
  demo?: string;
  /** Additional verified destinations, such as a separate device repository. */
  extra?: ProjectExtraLink[];
};

export type ProjectChallenge = {
  challenge: string;
  solution: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  overview?: string;
  status?: ProjectStatus;
  categories: ProjectCategory[];
  featured: boolean;
  role?: string;
  period?: string;
  problem?: string;
  motivation?: string;
  solution?: string;
  /** Features verified as implemented. */
  features?: string[];
  /** Potential or planned features that are not yet verified as implemented. */
  plannedFeatures?: string[];
  contributions?: string[];
  stack: string[];
  architecture?: string;
  challenges?: ProjectChallenge[];
  developmentProcess?: string[];
  results?: string[];
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  links: ProjectLinks;
};

export type ProfileImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type CvConfig = {
  fileName: string;
  label: string;
};

export type Profile = {
  fullName: string;
  displayName: string;
  professionalTitle: string;
  tagline: string;
  location: string;
  institution: string;
  program: string;
  availability?: string;
  email?: string;
  photo?: ProfileImage;
  /** Decorative second layer revealed by the hero portrait lens. */
  photoOverlay?: ProfileImage;
  /** Alternate portrait used in the About card. */
  photoAbout?: ProfileImage;
  bio: string[];
  extendedBio?: string[];
  currentFocus: string[];
  interests: string[];
  personalFacts?: string[];
  cv: CvConfig;
};

export type ExperienceType =
  | "academic"
  | "organization"
  | "internship"
  | "competition"
  | "research"
  | "freelance"
  | "collaborative-project"
  | "other";

export type Experience = {
  title: string;
  organization?: string;
  role?: string;
  period?: string;
  type: ExperienceType;
  description: string;
  contributions?: string[];
  technologies?: string[];
};

export type Education = {
  institution: string;
  program: string;
  location?: string;
  startYear?: string;
  endYear?: string;
  period?: string;
  gpa?: string;
  coursework?: string[];
};

export type SkillGroup = {
  /** Stable identifier, independent of the displayed (localized) category. */
  id: string;
  category: string;
  description?: string;
  items: string[];
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  credentialId?: string;
  category: string;
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
};

export type SocialPlatform = "github" | "linkedin" | "email" | "instagram" | "x" | "website";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
  handle?: string;
};

/** A track available to the hero vinyl player. */
export type AudioTrack = {
  src: string;
  title: string;
  artist?: string;
  /** Linear volume multiplier applied to the master volume (default 1). */
  gain?: number;
};

/** Everything that changes when the visitor switches language. */
export type SiteContent = {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  skills: SkillGroup[];
  certificates: Certificate[];
  education: Education[];
  socials: SocialLink[];
};
