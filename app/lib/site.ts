import type { SchoolProfile, SiteNavigationItem } from "../types/site";

export const SCHOOL_PROFILE: SchoolProfile = {
  name: "Willow Creek School",
  tagline: "Learn · Grow · Belong",
  email: "hello@willowcreek.example",
  phone: "+1 (555) 010-2040",
  address: "123 Learning Lane, Greenfield, ST 00000",
};

export const SITE_NAVIGATION: SiteNavigationItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Enroll", href: "/enrollment" },
];
