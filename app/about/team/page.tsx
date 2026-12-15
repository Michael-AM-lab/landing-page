import Link from "next/link";

const teamMembers = [
  {
    name: "Team Member One",
    role: "Conservation Manager",
    image: "/image-asset.jpeg",
    description:
      "Dedicated to protecting African painted dogs and supporting conservation initiatives.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "Team Member Two",
    role: "Wildlife Researcher",
    image: "/image-asset%202.jpeg",
    description:
      "Working to understand painted dog behaviour, habitats and wildlife conservation.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "Team Member Three",
    role: "Community Coordinator",
    image: "/image-asset%20(1).jpeg",
    description:
      "Building relationships with local communities through education and conservation.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "Team Member Four",
    role: "Conservation Officer",
    image: "/image-asset.jpeg",
    description:
      "Supporting field operations and efforts to protect endangered painted dogs.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "Team Member Five",
    role: "Conservation Team Member",
    image: "/image-asset%202.jpeg",
    description:
      "Supporting conservation work to protect painted dogs and their habitat.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "Team Member Six",
    role: "Conservation Team Member",
    image: "/image-asset%20(1).jpeg",
    description:
      "Supporting conservation work to protect painted dogs and their habitat.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "Team Member Seven",
    role: "Conservation Team Member",
    image: "/image-asset.jpeg",
    description:
      "Supporting conservation work to protect painted dogs and their habitat.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "Team Member Eight",
    role: "Conservation Team Member",
    image: "/image-asset%202.jpeg",
    description:
      "Supporting conservation work to protect painted dogs and their habitat.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "Team Member Nine",
    role: "Conservation Team Member",
    image: "/image-asset%20(1).jpeg",
    description:
      "Supporting conservation work to protect painted dogs and their habitat.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "Team Member Ten",
    role: "Conservation Team Member",
    image: "/image-asset.jpeg",
    description:
      "Supporting conservation work to protect painted dogs and their habitat.",
    facebook: "#",
    linkedin: "#",
    instagram: "#",
  },
];

function TeamSocials({ member }: { member: (typeof teamMembers)[number] }) {
  return (
    <div className="team-socials">
      <a href={member.facebook} aria-label="Facebook">
        f
      </a>
      <a href={member.linkedin} aria-label="LinkedIn">
        in
      </a>
      <a href={member.instagram} aria-label="Instagram">
        ◎
      </a>
    </div>
  );
}

export default function MeetTheTeamPage() {
  return (
    <>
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
          href="https://www.painteddog.org/meet-the-team-1"
          target="_blank"
          rel="noopener noreferrer"
        >
          Meet the team <span aria-hidden="true">↗</span>
        </Link>
      </article>

      <section className="team-section" id="team">
        <div className="team-grid">
          {teamMembers.map((member) => (
            <article className="team-card" key={member.name}>
              <div className="team-photo">
                <img src={member.image} alt={member.name} />
              </div>

              <div className="team-info">
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p>{member.description}</p>
                <TeamSocials member={member} />
              </div>
            </article>
          ))}
        </div>
        <div className="team-rest-actions">
          <Link
            className="story-button"
            href="https://www.painteddog.org/meet-the-team-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Meet the rest <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
