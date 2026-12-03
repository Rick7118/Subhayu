import type { SocialId } from "@/data/socials";

interface SocialIconProps {
  id: SocialId;
  size?: number;
}

/**
 * Shared hairline SVG glyphs for social platforms across Navbar, About, and preview cards.
 */
export function SocialIcon({ id, size = 16 }: SocialIconProps) {
  switch (id) {
    case "github":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6.2 13.5v-1.9c0-.5.2-.9.5-1.2-1.7-.2-3.4-.8-3.4-3.7 0-.8.3-1.5.8-2-.1-.2-.3-1 .1-2.1 0 0 .6-.2 2.1.8a7.2 7.2 0 0 1 3.8 0c1.5-1 2.1-.8 2.1-.8.4 1.1.2 1.9.1 2.1.5.5.8 1.2.8 2 0 2.9-1.7 3.5-3.4 3.7.3.3.5.7.5 1.3v1.8" />
          <path d="M6.2 12.1c-2.2.7-2.6-1-3.2-1.2" />
        </svg>
      );
    case "x":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M2.5 2.5h2.6l8.4 11h-2.6L2.5 2.5Z" />
          <path d="M12.7 2.5 8.85 6.95M7.15 9.05 3.3 13.5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2" />
          <path d="M5.25 7.25v4" />
          <circle cx="5.25" cy="5.1" r="0.4" fill="currentColor" />
          <path d="M7.75 11.25v-4M7.75 8.8c0-1 .75-1.55 1.65-1.55s1.45.55 1.45 1.6v2.4" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="3" />
          <circle cx="8" cy="8" r="2.6" />
          <circle cx="11.35" cy="4.65" r="0.55" fill="currentColor" stroke="none" />
        </svg>
      );
    case "letterboxd":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <circle cx="3.5" cy="8" r="2" />
          <circle cx="8" cy="8" r="2" />
          <circle cx="12.5" cy="8" r="2" />
        </svg>
      );
    case "email":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
          <path d="m2.4 4 5.6 4.5L13.6 4" />
        </svg>
      );
  }
}
