// Shared types used across the landing page sections.
// Keeping these centralised means each component just imports
// the shape it needs instead of re-declaring inline types everywhere.

export interface FeatureItem {
  id: string;
  icon: string; // emoji used as a lightweight stand-in for an icon image
  title: string;
  description: string;
}

export interface StatItem {
  id: string;
  value: string;
  description: string;
}
