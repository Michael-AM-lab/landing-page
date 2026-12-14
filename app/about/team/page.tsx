import Link from "next/link";

export default function MeetTheTeamPage() {
  return (
    <article className="about-topic-page">
      <p className="about-topic-eyebrow">THE PEOPLE BEHIND THE WORK</p>
      <h1>Meet the Team</h1>
      <p className="about-topic-intro">
        Conservation takes knowledge, commitment, and people working together.
      </p>
      <p>
        We&apos;re preparing this page with verified introductions to the
        Painted Dog Conservation team. In the meantime, visit the
        organization&apos;s official website for current information.
      </p>
      <Link
        className="about-topic-link"
        href="https://www.painteddog.org/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit Painted Dog Conservation <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}
