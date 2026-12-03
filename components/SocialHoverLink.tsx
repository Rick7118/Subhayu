"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SOCIAL_PROFILES, type SocialId } from "@/data/socials";
import { useGitHubStats } from "./GitHubStatsProvider";
import { SocialIcon } from "./SocialIcon";

interface SocialHoverLinkProps {
  id: SocialId;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  placement?: "top" | "bottom";
  align?: "start" | "center" | "end";
  inline?: boolean;
}

/**
 * Wraps a social link with a theme-aware profile preview card on hover and keyboard focus.
 */
export function SocialHoverLink({
  id,
  children,
  className,
  ariaLabel,
  placement = "top",
  align = "start",
  inline = false,
}: SocialHoverLinkProps) {
  const profile = SOCIAL_PROFILES[id];
  const githubStats = useGitHubStats();
  const cardRef = useRef<HTMLSpanElement | null>(null);
  const [avatarError, setAvatarError] = useState(false);
  const [offsetX, setOffsetX] = useState(0);

  const footerText =
    id === "github" && githubStats
      ? `${githubStats.publicRepos} Repositories · ${githubStats.followers} Followers`
      : profile.footer;

  const adjustPosition = () => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return;

    const margin = 12;
    const naturalLeft = rect.left - offsetX;
    const naturalRight = rect.right - offsetX;

    let nextOffset = 0;
    if (naturalLeft < margin) {
      nextOffset = Math.round(margin - naturalLeft);
    } else if (naturalRight > window.innerWidth - margin) {
      nextOffset = Math.round(window.innerWidth - margin - naturalRight);
    }

    if (nextOffset !== offsetX) {
      setOffsetX(nextOffset);
    }
  };

  return (
    <span
      className={`social-hover-wrap social-hover-wrap--${
        inline ? "inline" : "block"
      } social-hover-wrap--${placement} social-hover-wrap--align-${align}`}
      style={{ "--card-offset": `${offsetX}px` } as CSSProperties}
      onMouseEnter={adjustPosition}
      onFocus={adjustPosition}
    >
      <a
        href={profile.href}
        className={className}
        aria-label={
          ariaLabel ??
          (profile.external
            ? `${profile.label} (opens in a new tab)`
            : `${profile.label} ${profile.handle}`)
        }
        {...(profile.external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>

      <span ref={cardRef} className="social-card" aria-hidden="true">
        <span className="social-card-banner" />
        <span className="social-card-body">
          <span className="social-card-avatar-wrap">
            <span className="social-card-avatar">
              {!avatarError ? (
                <Image
                  src={profile.avatarUrl}
                  alt=""
                  width={46}
                  height={46}
                  unoptimized
                  className="social-card-avatar-img"
                  onError={() => setAvatarError(true)}
                />
              ) : (
                <span className="social-card-monogram">S</span>
              )}
            </span>
            <span className="social-card-platform-badge">
              <SocialIcon id={profile.id} size={11} />
            </span>
          </span>

          <span className="social-card-identity">
            <span className="social-card-name">{profile.name}</span>
            <span className="social-card-handle">{profile.handle}</span>
          </span>

          <span className="social-card-bio">{profile.bio}</span>

          <span className="social-card-location">
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 14s4.25-4.1 4.25-7.4a4.25 4.25 0 1 0-8.5 0C3.75 9.9 8 14 8 14Z" />
              <circle cx="8" cy="6.6" r="1.4" />
            </svg>
            <span>{profile.location}</span>
          </span>

          <span className="social-card-footer">{footerText}</span>
        </span>
      </span>
    </span>
  );
}
