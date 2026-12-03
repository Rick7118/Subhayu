"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "./ModeToggle";
import { SocialHoverLink } from "./SocialHoverLink";
import { SocialIcon } from "./SocialIcon";
import { ThemeSwitcher } from "./ThemeSwitcher";

const NAV_ROUTES = [
  { href: "/about", label: "about" },
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "blog" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary">
        <Link href="/" className="nav-mark" aria-label="Home">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Trunk & symmetrical Yggdrasil roots */}
            <path d="M10 17.5V7.5" />
            <path d="M10 15.5c-1.8.4-3.3 1.1-4.5 2" />
            <path d="M10 15.5c1.8.4 3.3 1.1 4.5 2" />
            {/* Main canopy branches */}
            <path d="M10 7.5V3.5" />
            <path d="M10 10.5c-2.2-.8-4.1-2.2-5.4-4" />
            <path d="M10 10.5c2.2-.8 4.1-2.2 5.4-4" />
            <path d="M10 7.8c-1.4-1.2-2.4-2.5-3-3.8" />
            <path d="M10 7.8c1.4-1.2 2.4-2.5 3-3.8" />
            {/* Tiny dot nodes at branch tips */}
            <circle cx="10" cy="2.75" r="0.85" fill="currentColor" stroke="none" />
            <circle cx="4.3" cy="6.1" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="15.7" cy="6.1" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="6.8" cy="3.6" r="0.75" fill="currentColor" stroke="none" />
            <circle cx="13.2" cy="3.6" r="0.75" fill="currentColor" stroke="none" />
          </svg>
        </Link>

        <div className="nav-right">
          <ul className="nav-links">
            {NAV_ROUTES.map((route) => {
              const active = pathname === route.href;
              return (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    aria-current={active ? "page" : undefined}
                  >
                    {route.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="nav-icons">
            <SocialHoverLink
              id="github"
              className="nav-icon-link"
              ariaLabel="GitHub (opens in a new tab)"
              placement="bottom"
              align="end"
            >
              <SocialIcon id="github" size={16} />
            </SocialHoverLink>

            <SocialHoverLink
              id="linkedin"
              className="nav-icon-link"
              ariaLabel="LinkedIn (opens in a new tab)"
              placement="bottom"
              align="end"
            >
              <SocialIcon id="linkedin" size={16} />
            </SocialHoverLink>

            <a
              href="/resume.pdf"
              download="Subhayu_Sengupta_Resume.pdf"
              className="nav-icon-link"
              aria-label="Download Resume (PDF)"
              title="Download Resume"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4.25 2.25h5l3 3v8.5a.75.75 0 0 1-.75.75h-7.25a.75.75 0 0 1-.75-.75V3a.75.75 0 0 1 .75-.75Z" />
                <path d="M9.25 2.25v3h3" />
                <path d="M8 7.5v4M6.5 10l1.5 1.5L9.5 10" />
              </svg>
            </a>
          </div>

          <div className="nav-theme-controls">
            <ThemeSwitcher />
            <ModeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
