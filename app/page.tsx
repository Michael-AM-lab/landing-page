
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="hero">
      <nav className="navbar">
        <Link href="/" className="logo">
          <Image
            src="/pdglogo3.png"
            alt="Paintedog logo"
            width={120}
            height={50}
            priority
          />
          
        </Link>

        <div className="nav-links">
          <Link href="#about">Home</Link>
          <Link href="#blog">About</Link>
          <Link href="#location">Location</Link>
        </div>

        <div className="nav-actions">
          

          <Link href="/signup" className="donate-button">
            Sign Up
          </Link>
        </div>
      </nav>

      <section className="hero-content">
        <p className="eyebrow">PROTECTING THE </p>

        <h1>
          PAINTED
          <span className="outlined-text">DOG</span>
        </h1>

        <p className="hero-description">
         Painted dogs are one of the most endangered species in the whole of Africa. 
        </p>

        <Link href="#about" className="read-more">
          Read More <span>→</span>
        </Link>
      </section>

     
    </main>
  );
}
