import { GitHubHeatmap } from "@/components/GitHubHeatmap";
import { SocialHoverLink } from "@/components/SocialHoverLink";

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <section className="hero-header" aria-labelledby="hero-heading">
        <h1 id="hero-heading">
          Hey, I&apos;m <span className="hero-name">Subhayu</span>.
        </h1>
        <p className="hero-status">
          <span className="hero-status-dot" aria-hidden="true">
            •
          </span>{" "}
          Backend, Systems &amp; AI · VIT-AP &apos;27
        </p>
      </section>

      <section className="home-prose" aria-label="Introduction">
        <p>
          I&apos;m a final-year CSE student at VIT-AP, and I like working close
          to the machine. Most of what I build lives on the backend, and lately
          I&apos;ve been getting into wiring ML models into software that has
          to actually hold up.
        </p>
        <p>
          What keeps me interested is following an idea all the way down, from
          raw data or low-level system behavior to something clean and
          dependable enough to trust.
        </p>
      </section>

      <GitHubHeatmap />

      <aside className="contact-callout" aria-label="Contact">
        <p>
          If you&apos;d like to talk about backend, systems, or AI/ML work—or
          just say hello—reach out via{" "}
          <SocialHoverLink
            id="email"
            ariaLabel="Email subhayusg.2004@gmail.com"
            placement="top"
            align="center"
            inline
          >
            email
          </SocialHoverLink>
          ,{" "}
          <SocialHoverLink
            id="github"
            ariaLabel="GitHub (opens in a new tab)"
            placement="top"
            align="center"
            inline
          >
            GitHub<span className="visually-hidden"> (opens in a new tab)</span>
          </SocialHoverLink>
          , or{" "}
          <SocialHoverLink
            id="linkedin"
            ariaLabel="LinkedIn (opens in a new tab)"
            placement="top"
            align="center"
            inline
          >
            LinkedIn
            <span className="visually-hidden"> (opens in a new tab)</span>
          </SocialHoverLink>
          , or grab my{" "}
          <a href="/resume.pdf" download="Subhayu_Sengupta_Resume.pdf">
            résumé
          </a>
          .
        </p>
      </aside>
    </>
  );
}
