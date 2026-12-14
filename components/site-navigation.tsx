"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const aboutPages = [
  { href: "/about/who-we-are", label: "Who We Are" },
  { href: "/about/programs", label: "Our Programs" },
  { href: "/about/education-outreach", label: "Education & Outreach" },
  { href: "/about/team", label: "Meet the Team" },
];

type SiteNavigationProps = {
  home?: boolean;
};

export default function SiteNavigation({ home = false }: SiteNavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAboutHovered, setIsAboutHovered] = useState(false);
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);

  useEffect(() => {
    if (!home) return;

    const updateScrollState = () => setIsScrolled(window.scrollY > 40);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, [home]);

  return (
    <nav
      className={`navbar${home ? " navbar-home" : ""}${home && isScrolled ? " navbar-home-scrolled" : ""}`}
      aria-label="Main navigation"
    >
      <Link href="/" className="logo">
        <Image
          src="/pdglogo3.png"
          alt="Painted Dog Conservation home"
          width={120}
          height={50}
          priority
        />
      </Link>

      <div className="nav-links">
        <Link href="/">Home</Link>
        <details
          className="nav-about"
          open={isAboutHovered || isAboutExpanded}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setIsAboutHovered(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") {
              setIsAboutHovered(false);
              setIsAboutExpanded(false);
            }
          }}
          onToggle={(event) => setIsAboutExpanded(event.currentTarget.open)}
        >
          <summary>
            About <span aria-hidden="true">⌄</span>
          </summary>
          <div className="nav-about-menu">
            {aboutPages.map((page) => (
              <Link href={page.href} key={page.href}>
                {page.label}
              </Link>
            ))}
          </div>
        </details>
        <Link href="/#about the dogs">About the dogs</Link>
        <Link href="/#donate">Donations</Link>
      </div>

      <div className="nav-actions">
        <Link href="https://www.painteddog.org/donate" className="donate-button">
          Donate
        </Link>
      </div>
    </nav>
  );
}
