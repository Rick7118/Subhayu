import type { Metadata } from "next";
import { SocialHoverLink } from "@/components/SocialHoverLink";
import { SocialIcon } from "@/components/SocialIcon";
import { ABOUT_SOCIAL_ORDER, SOCIAL_PROFILES } from "@/data/socials";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Subhayu Sengupta, a CS undergrad at VIT-AP focused on backend infrastructure, databases, and LLM inference.",
};

export default function AboutPage() {
  return (
    <>
      <header className="page-header">
        <h1>About</h1>
        <div className="about-narrative">
          <p>
            I&apos;m Subhayu Sengupta, a CS undergrad at VIT-AP, originally from
            Kolkata. I got into coding because of video games, and somehow ended
            up as far from game dev as you can get.
          </p>
          <p>
            What I care about most now is backend infrastructure and databases:
            how data is stored, moved, and kept fast and reliable under the
            hood. I&apos;m also deep into LLMs and inference, so I like the
            stuff where those two meet, like what it actually takes to serve a
            model well.
          </p>
          <p>
            Away from the screen, I&apos;m happiest in the mountains or by the
            sea, anywhere that&apos;s not a loud city.
          </p>
        </div>

        <ul className="about-personal" aria-label="Outside of code">
          <li>
            <strong>Touching grass:</strong> I&apos;m a Barcelona fan first, and
            I&apos;ll watch a Premier League game when one&apos;s on.
            There&apos;s always music playing, probably more than is healthy.
            I&apos;m trying to work out and play football more regularly, with
            mixed results. And yes, I&apos;m very performative on Letterboxd.
          </li>
          <li>
            <strong>Hit me up if:</strong> you wanna collaborate on backend,
            infra, or LLM stuff, or just want to talk football, music, or
            movies.
          </li>
        </ul>
      </header>

      <section className="section about-social-section" aria-label="Social links">
        <p className="about-social-label">Everywhere you can find me:</p>
        <ul className="social-row">
          {ABOUT_SOCIAL_ORDER.map((id) => {
            const profile = SOCIAL_PROFILES[id];
            return (
              <li key={id}>
                <SocialHoverLink
                  id={id}
                  className="social-link"
                  ariaLabel={
                    profile.external
                      ? `${profile.label} (opens in a new tab)`
                      : `${profile.label} ${profile.handle}`
                  }
                  placement="top"
                  align="start"
                >
                  <SocialIcon id={id} size={17} />
                </SocialHoverLink>
              </li>
            );
          })}
        </ul>

        <p className="about-resume-line">
          If you&apos;re looking for the formal version, here&apos;s my{" "}
          <a href="/resume.pdf" download="Subhayu_Sengupta_Resume.pdf">
            resume
          </a>
          .
        </p>
      </section>
    </>
  );
}
