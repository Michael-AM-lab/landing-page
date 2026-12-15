import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-column footer-brand">
        <Link href="/" className="footer-logo">
          <Image
            src="/pdglogo3.png"
            alt="Painted Dog Conservation"
            width={130}
            height={55}
          />
        </Link>
        <p>Protecting painted dogs and the wild places they call home.</p>
      </div>

      <div className="footer-column footer-navigation">
        <h3>EXPLORE</h3>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/#about">About Us</Link>
          <Link href="/#video">Wildlife Videos</Link>
          <Link href="/#donate">Donations</Link>
        </div>
        <p className="footer-copyright">
          © 2026 Painted Dog Conservation. All rights reserved.
        </p>
      </div>

      <div className="footer-column footer-social">
        <h3>FOLLOW US</h3>
        <div className="social-icons">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            f
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            ◎
          </a>
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            ▶
          </a>
          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
          >
            ♪
          </a>
        </div>
      </div>
    </footer>
  );
}
