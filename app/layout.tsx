import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { AmbientLayer } from "@/components/AmbientLayer";
import { Footer } from "@/components/Footer";
import { GitHubStatsProvider } from "@/components/GitHubStatsProvider";
import { Navbar } from "@/components/Navbar";
import { fetchGitHubProfileStats } from "@/lib/github";
import "./globals.css";
import "./themes.css";
import "./effects.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const ANTI_FOUC_SCRIPT = `
(function () {
  var allowedThemes = ['winter', 'summer', 'autumn', 'spring'];
  var allowedModes = ['light', 'dark'];
  var theme = 'winter';
  var mode = 'dark';
  try {
    var savedTheme = localStorage.getItem('portfolio-theme');
    if (allowedThemes.indexOf(savedTheme) !== -1) theme = savedTheme;
    var savedMode = localStorage.getItem('portfolio-mode');
    if (allowedModes.indexOf(savedMode) !== -1) mode = savedMode;
  } catch (_) {}
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.mode = mode;
})();
`;

export const metadata: Metadata = {
  title: {
    default: "Subhayu Sengupta — Backend, Systems & AI/ML",
    template: "%s | Subhayu Sengupta",
  },
  description:
    "Subhayu Sengupta — B.Tech CSE Business Systems student at VIT-AP University focused on backend and systems development, Python, C++17, and AI/ML integration.",
  openGraph: {
    type: "website",
    title: "Subhayu Sengupta — Backend, Systems & AI/ML",
    description:
      "B.Tech CSE Business Systems student at VIT-AP University focused on backend and systems development, Python, C++17, and AI/ML integration.",
  },
  twitter: {
    card: "summary",
    title: "Subhayu Sengupta — Backend, Systems & AI/ML",
    description:
      "B.Tech CSE Business Systems student at VIT-AP University focused on backend and systems development, Python, C++17, and AI/ML integration.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c121c",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const githubStats = await fetchGitHubProfileStats();

  return (
    <html
      lang="en"
      data-theme="winter"
      data-mode="dark"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTI_FOUC_SCRIPT }} />
      </head>
      <body id="top">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <AmbientLayer />
        <GitHubStatsProvider stats={githubStats}>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </GitHubStatsProvider>
        <Analytics />
      </body>
    </html>
  );
}
