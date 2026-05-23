/**
 * Represents a single literacy/reading place on the map.
 */
export interface LiteracyPlace {
  id: number;
  slug: string;
  name: string;
  category: string;
  image: string;
  address: string;
  hours?: string;
  lat: number;
  lng: number;
  description: string;
}

/**
 * Navigation item used in the Navbar.
 */
export interface NavItem {
  label: string;
  href: string;
}

/**
 * Contact form field values.
 */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Validation error map for the contact form.
 */
export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

/**
 * A single feature card for the landing page features section.
 */
export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
}

/**
 * A team member for the About page.
 */
export interface TeamMember {
  name: string;
  role: string;
  initials: string;
}

/**
 * A stat item for the landing page.
 */
export interface StatItem {
  value: string;
  label: string;
}
