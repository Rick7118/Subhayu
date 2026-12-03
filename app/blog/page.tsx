import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on backend systems, C++17, and applied ML — coming soon.",
};

export default function BlogPage() {
  return (
    <section className="blog-placeholder" aria-labelledby="blog-heading">
      <h1 id="blog-heading">Coming soon.</h1>
      <p className="blog-sub">
        no thoughts to share :p
      </p>
      <p className="blog-back">
        <Link href="/projects">
          Explore projects <span aria-hidden="true">→</span>
        </Link>
      </p>
    </section>
  );
}
